# 🥑 VeriFruit

[![CI](https://github.com/YoavRaiby/verifruit/actions/workflows/ci.yml/badge.svg)](https://github.com/YoavRaiby/verifruit/actions/workflows/ci.yml)

**Scan it. Trust it. Eat it.**

VeriFruit is a web app that estimates how fresh and ripe a fruit or vegetable is from a single photo. It was built as part of our Practical Engineer final project in Communication Systems at Kinneret College (2025) and presented at a project showcase.

## 🎬 Promo video

[![VeriFruit promo video](https://img.youtube.com/vi/wEk3H7irQew/hqdefault.jpg)](https://youtu.be/wEk3H7irQew)

▶️ [Watch on YouTube](https://youtu.be/wEk3H7irQew) · 📸 [VeriFruit on Instagram](https://www.instagram.com/verifruit_/)

## ✨ Features

- **Photo scan:** upload or take a picture and get a ripeness verdict, a freshness estimate and tips
- **In-browser AI for avocados:** MobileNet image classification (TensorFlow.js) combined with color-hue analysis and background removal (Transformers.js segmentation), all running on the client
- **Produce guides:** pages for 8 fruits and 4 vegetables on how to pick, store and judge ripeness
- **User accounts:** sign up, log in and password reset with Firebase Authentication, plus a profile page
- **Responsive UI:** built with Tailwind CSS and shadcn/ui

> Real image analysis currently covers avocados. The other produce types use demo results while their models are in progress.

## 🧰 Tech stack

React · TypeScript · Vite · Tailwind CSS · shadcn/ui · React Router · TanStack Query · TensorFlow.js · MobileNet · Transformers.js · Firebase Auth

## 🚀 Run locally

```sh
git clone https://github.com/YoavRaiby/verifruit.git
cd verifruit
npm install
npm run dev
```

## 🗂️ Project structure

```
src/
├── components/   # layout, auth and UI components
├── contexts/     # AuthContext
├── lib/          # Firebase setup, produce catalog
├── pages/        # Home, Scan, Produce guides, fruits/, vegetables/, auth pages
├── services/     # ProduceQualityService, AvocadoAnalysisService
└── utils/        # image processing (background removal)
ml/               # Python training code for the avocado ripeness model
```

## 🧠 Model training

The [`ml/`](./ml) folder holds the training pipeline for the avocado ripeness classifier: transfer learning on **EfficientNetB3** with a two-phase schedule (frozen backbone, then fine-tuning), focal loss for class imbalance and heavy augmentation. See [`ml/README.md`](./ml/README.md).

## 👥 Team

- **Yoav Raiby** – Co-founder
- **Einav Alex** – Co-founder
- **Orel Yosef** – Product

---

Part of the VeriFruit final project. The same company also got a full multi-site network design: [enterprise-network-project](https://github.com/YoavRaiby/enterprise-network-project).
