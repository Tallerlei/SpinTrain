# 🐾 SpinTrain

**SpinTrain** is a mobile-first dog training companion with a slot-machine-style
exercise picker. It contains 19 German-language exercises and progressive
training stages for concentration, recall, impulse control, relaxation,
coordination, and leash handling.

## 🎯 Purpose

Deciding what to train can be just as hard as the training itself. SpinTrain removes the guesswork by randomly picking an exercise from your chosen category. It also tracks your progress through each exercise's training stages, so you always know where you left off.

## ✨ Features

- **Random exercise picker** – Spin the reel to choose a task without manually
  searching the list.
- **Fair round-based pool** – A selected exercise is removed from the active
  round. When every exercise in the category has appeared, the pool resets.
- **Category filter** – Train across all 19 exercises or select Konzentration,
  Rückruf, Impulskontrolle, Entspannung, Gymtricks, or Leinenführigkeit.
- **Progressive stages** – Each exercise includes written setup, execution,
  and progression steps. Mark a stage complete or move back a stage when a
  simpler level is needed.
- **Persistent progress** – Exercise stages, used-pool state, and theme choice
  are stored in browser `localStorage`; no account is required.
- **Focused interface** – The main screen centers on the spinning control,
  with separate exercise and settings screens.
- **Dark / light mode** – Switch themes from the settings screen.

## 🌐 Live App

Try SpinTrain directly in your browser:
👉 **[https://tallerlei.github.io/SpinTrain/](https://tallerlei.github.io/SpinTrain/)**

## 🛠️ Tech Stack

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) for development and bundling
- Deployed via [GitHub Pages](https://pages.github.com/)

## 🚀 Development

```bash
# Install dependencies
npm ci

# Start the dev server
npm run dev

# Build for production
npm run build
```

The production output is written to `dist/`.

## 📂 Repository

[https://github.com/Tallerlei/SpinTrain](https://github.com/Tallerlei/SpinTrain)
