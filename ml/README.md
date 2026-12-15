# Avocado ripeness model

Training code for the image classifier behind VeriFruit's avocado scan.

| | |
|---|---|
| **Task** | Classify a Hass avocado photo into ripeness stages |
| **Data** | Hass Avocado Ripening Photographic Dataset (~15,000 labelled photos, not included here) |
| **Model** | EfficientNetB3 pretrained on ImageNet + a new head (GAP → Dense 512 → BatchNorm → Dropout 0.5 → Softmax) |
| **Training** | Phase 1: head only, backbone frozen. Phase 2: fine-tune the last 30 backbone layers at a 10x lower learning rate |
| **Loss** | Categorical focal loss, to handle imbalance between ripeness stages |
| **Regularization** | Heavy augmentation (rotation, shifts, shear, zoom, flips, brightness), dropout, early stopping, LR reduction on plateau |

## Run

```bash
pip install -r requirements.txt
python train_avocado_ripeness.py \
  --excel "data/Avocado Ripening Dataset.xlsx" \
  --images "data/Avocado Ripening Dataset" \
  --out models/
```

All paths and hyperparameters are command-line flags (`python train_avocado_ripeness.py --help`). The best checkpoint and the final model are saved as `.keras` files in `--out`.
