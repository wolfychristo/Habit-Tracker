# 🐺 Wolfy — AI Desktop Companion

> An animated, interactive AI desktop companion built with Electron, React 19, TypeScript, and Framer Motion.

[![Electron](https://img.shields.io/badge/Electron-35.0-47848F?style=for-the-badge&logo=electron&logoColor=white)](https://www.electronjs.org/)
[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

---

## ✨ Features

- 🤖 **Interactive Desktop Character**: A sleek, animated robot companion that sits right on your desktop with smooth vector animations powered by **Framer Motion**.
- 🎭 **Rich Emotion Engine**: Supports **11 expressive states**:
  - `Idle`, `Happy`, `Excited`, `Listening`, `Thinking`, `Talking`, `Sleeping`, `Curious`, `Sad`, `Angry`, `Celebrating`
- 👀 **Mouse Tracking & Idle Behaviors**: Smoothly tracks mouse movements across the screen, blinks, tilts its head, yawns, and reacts dynamically to user interactions.
- 🗣️ **Voice & Speech System**: Integrated text-to-speech and voice listening capabilities to converse naturally.
- 💬 **Floating Chat Bubbles**: Responsive floating speech bubbles above Wolfy for messages, notifications, and interaction.
- 🪟 **Frameless & Transparent Window**: Frameless, transparent overlay window with click-through toggle, dragging support, and system tray integration.
- ⚙️ **Customizable Settings**: Adjust window opacity, state triggers, voice options, and save settings persistently via `electron-store`.

---

## 🛠️ Tech Stack

- **Framework**: [Electron 35](https://www.electronjs.org/) & [electron-vite](https://electron-vite.org/)
- **Frontend**: [React 19](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [PostCSS](https://postcss.org/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Storage**: [electron-store](https://github.com/sindresorhus/electron-store)
- **Bundler & Packaging**: Vite & [electron-builder](https://www.electron.build/)

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) (v9 or higher)

### Installation

1. **Clone the repository:**
   ```bash
   git clone git@github.com:wolfychristo/Habit-Tracker.git
   cd Habit-Tracker
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

---

## 📦 Building for Production

Packaged installers can be generated using `electron-builder`:

```bash
# Build for Windows (.exe / NSIS)
npm run build:win

# Build for macOS (.dmg)
npm run build:mac

# Build for Linux
npm run build:linux
```

---

## 📁 Project Structure

```text
.
├── resources/           # App resources and icons
├── src/
│   ├── main/            # Electron main process (window, tray, IPC handlers)
│   │   ├── ipc/         # Inter-process communication logic
│   │   ├── index.ts     # App bootstrap
│   │   ├── tray.ts      # System tray configuration
│   │   └── window.ts    # Transparent window setup
│   ├── preload/         # Electron preload scripts & IPC bridge
│   └── renderer/        # React frontend application
│       ├── components/  # Robot visuals, chat bubble, context menu, settings
│       ├── engine/      # Animation engine, emotion state manager, idle scheduler
│       ├── hooks/       # Mouse tracking, drag handling, click-through, voice hooks
│       ├── store/       # Zustand state stores (chat, emotions, settings, voice)
│       ├── styles/      # Global Tailwind CSS styles
│       └── types/       # TypeScript type definitions
├── electron.vite.config.ts  # Vite configuration for Electron
└── tailwind.config.ts   # Tailwind CSS configuration
```

---

## 📜 Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Launch the desktop app in development mode with live reload |
| `npm run build` | Build the main, preload, and renderer packages |
| `npm run preview` | Preview the built Electron application |
| `npm run typecheck` | Run TypeScript type checks across Node & Web contexts |
| `npm run build:win` | Package the application for Windows |
| `npm run build:mac` | Package the application for macOS |
| `npm run build:linux` | Package the application for Linux |

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
