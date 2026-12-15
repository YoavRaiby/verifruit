"""Train the avocado ripeness classifier used by VeriFruit.

Transfer learning on EfficientNetB3 (ImageNet weights) in two phases:
  1. train a new classification head on top of the frozen backbone
  2. fine-tune the last N backbone layers with a lower learning rate

Dataset: Hass Avocado Ripening Photographic Dataset (an Excel sheet with
labels plus a folder of images). Download it separately; it is not part
of this repository.

Example:
    python train_avocado_ripeness.py \
        --excel "data/Avocado Ripening Dataset.xlsx" \
        --images "data/Avocado Ripening Dataset" \
        --out models/
"""

import argparse
import os

import numpy as np
import pandas as pd
import tensorflow as tf
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from tensorflow.keras.applications import EfficientNetB3
from tensorflow.keras.callbacks import EarlyStopping, ModelCheckpoint, ReduceLROnPlateau
from tensorflow.keras.layers import BatchNormalization, Dense, Dropout, GlobalAveragePooling2D
from tensorflow.keras.models import Model
from tensorflow.keras.optimizers import Adam
from tensorflow.keras.preprocessing.image import ImageDataGenerator, img_to_array, load_img
from tensorflow.keras.utils import to_categorical

LABEL_COLUMN = "Ripening Index Classification"
FILE_COLUMN = "File Name"
IMAGE_EXTENSIONS = (".jpg", ".png", ".jpeg")


def parse_args():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--excel", required=True, help="Path to the dataset Excel file")
    p.add_argument("--sheet", default="DATABASE", help="Sheet name with the labels")
    p.add_argument("--images", required=True, help="Folder with the avocado images")
    p.add_argument("--out", default="models", help="Output folder for the trained models")
    p.add_argument("--image-size", type=int, default=224)
    p.add_argument("--batch-size", type=int, default=64)
    p.add_argument("--epochs", type=int, default=40, help="Epochs for the frozen-backbone phase")
    p.add_argument("--fine-tune-epochs", type=int, default=20)
    p.add_argument("--fine-tune-layers", type=int, default=30, help="Backbone layers to unfreeze")
    p.add_argument("--lr", type=float, default=1e-4)
    p.add_argument("--fine-tune-lr", type=float, default=1e-5)
    p.add_argument("--seed", type=int, default=42)
    return p.parse_args()


def load_dataset(args):
    data = pd.read_excel(args.excel, sheet_name=args.sheet)
    data.columns = data.columns.str.strip()
    if LABEL_COLUMN not in data.columns:
        raise KeyError(f"Column '{LABEL_COLUMN}' not found in {args.excel}")

    data[LABEL_COLUMN] = pd.to_numeric(data[LABEL_COLUMN], errors="coerce")
    data = data.dropna(subset=[LABEL_COLUMN])

    encoder = LabelEncoder()
    data[LABEL_COLUMN] = encoder.fit_transform(data[LABEL_COLUMN])

    size = (args.image_size, args.image_size)

    def load_image(file_name):
        for ext in IMAGE_EXTENSIONS:
            path = os.path.join(args.images, f"{file_name}{ext}")
            if os.path.exists(path):
                try:
                    return img_to_array(load_img(path, target_size=size)) / 255.0
                except Exception as exc:  # corrupt image: skip it
                    print(f"[warn] could not load {path}: {exc}")
                    return None
        print(f"[warn] missing image: {file_name}")
        return None

    print("Loading images...")
    data["Image"] = data[FILE_COLUMN].apply(load_image)
    data = data.dropna(subset=["Image"])
    print(f"Loaded {len(data)} labelled images, {len(encoder.classes_)} ripeness classes")

    X = np.array(data["Image"].tolist())
    y = to_categorical(data[LABEL_COLUMN])
    return X, y


def build_model(num_classes, image_size, lr):
    base = EfficientNetB3(weights="imagenet", include_top=False, input_shape=(image_size, image_size, 3))
    base.trainable = False

    x = GlobalAveragePooling2D()(base.output)
    x = Dense(512, activation="relu")(x)
    x = BatchNormalization()(x)
    x = Dropout(0.5)(x)
    output = Dense(num_classes, activation="softmax")(x)

    model = Model(inputs=base.input, outputs=output)
    model.compile(optimizer=Adam(learning_rate=lr), loss=focal_loss(), metrics=["accuracy"])
    return model, base


def focal_loss():
    # Focal loss down-weights easy examples, which helps with the class
    # imbalance between ripeness stages. Built into Keras since TF 2.13.
    return tf.keras.losses.CategoricalFocalCrossentropy()


def main():
    args = parse_args()
    os.makedirs(args.out, exist_ok=True)
    tf.keras.utils.set_random_seed(args.seed)

    X, y = load_dataset(args)
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=args.seed, stratify=y
    )

    # Strong augmentation: real photos come from phones in very different light and angles.
    augment = ImageDataGenerator(
        rotation_range=50,
        width_shift_range=0.4,
        height_shift_range=0.4,
        shear_range=0.4,
        zoom_range=0.4,
        horizontal_flip=True,
        vertical_flip=True,
        brightness_range=[0.6, 1.4],
        fill_mode="nearest",
    )

    model, base = build_model(y.shape[1], args.image_size, args.lr)
    best_path = os.path.join(args.out, "best_model.keras")
    callbacks = [
        EarlyStopping(monitor="val_loss", patience=5, restore_best_weights=True),
        ReduceLROnPlateau(monitor="val_loss", factor=0.5, patience=3, min_lr=1e-6),
        ModelCheckpoint(best_path, monitor="val_accuracy", save_best_only=True, mode="max"),
    ]
    steps = max(1, len(X_train) // args.batch_size)

    print("\nPhase 1: training the classification head (backbone frozen)")
    model.fit(
        augment.flow(X_train, y_train, batch_size=args.batch_size),
        epochs=args.epochs,
        steps_per_epoch=steps,
        validation_data=(X_test, y_test),
        callbacks=callbacks,
    )

    print(f"\nPhase 2: fine-tuning the last {args.fine_tune_layers} backbone layers")
    for layer in base.layers[-args.fine_tune_layers:]:
        # BatchNorm layers stay frozen so their statistics are not destroyed by small batches.
        if not isinstance(layer, BatchNormalization):
            layer.trainable = True
    model.compile(optimizer=Adam(learning_rate=args.fine_tune_lr), loss=focal_loss(), metrics=["accuracy"])
    model.fit(
        augment.flow(X_train, y_train, batch_size=args.batch_size),
        epochs=args.fine_tune_epochs,
        steps_per_epoch=steps,
        validation_data=(X_test, y_test),
        callbacks=callbacks,
    )

    loss, acc = model.evaluate(X_test, y_test, verbose=0)
    print(f"\nTest accuracy: {acc:.3f}  (loss {loss:.4f})")

    final_path = os.path.join(args.out, "final_model.keras")
    model.save(final_path)
    print(f"Saved {final_path}")


if __name__ == "__main__":
    main()
