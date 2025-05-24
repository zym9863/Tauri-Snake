# 🐍 Snake Game

English | [中文](./README.md)

A modern Snake game developed with React + TypeScript + Tauri.

## ✨ Features

- 🎮 Classic Snake game mechanics
- 🎨 Modern UI design with animations
- ⚡ Cross-platform desktop app powered by Tauri
- 🚀 Built with React 18 + TypeScript
- 🎯 Smooth gameplay and responsive controls

## 🎯 Game Instructions

- Use arrow keys (↑↓←→) to control the snake's movement
- Eat food to score 10 points and grow the snake
- Avoid hitting walls or the snake's own body
- Restart the game when it's over

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Programming Language**: TypeScript
- **Desktop Framework**: Tauri 2.0
- **Build Tool**: Vite
- **Styling**: CSS3 (gradients, animations, shadow effects)

## 🚀 Getting Started

### Prerequisites

- Node.js (16+ recommended)
- Rust (for Tauri)
- VS Code + Tauri extension (recommended)

### Install Dependencies

```bash
npm install
```

### Development Mode

```bash
npm run dev
```

### Build Application

```bash
npm run build
```

### Run Tauri App

```bash
npm run tauri dev
```

### Package Desktop App

```bash
npm run tauri build
```

## 📁 Project Structure

```
src/
├── App.tsx          # Main app component with game logic
├── App.css          # Styling file
├── main.tsx         # React entry point
└── vite-env.d.ts    # TypeScript declarations
```

## 🎮 Game Logic

- **Grid System**: 20x20 pixel grid, 400x400 pixel game area
- **Snake Movement**: Moves every 150ms
- **Collision Detection**: Wall collision and self-collision detection
- **Food Generation**: Randomly positioned food
- **Scoring System**: 10 points per food item

## 🎨 Visual Effects

- Gradient backgrounds and buttons
- Snake body glow effects
- Food blinking animation
- Game over pulse effect
- Button hover animations

## 📄 License

MIT License

## 🤝 Contributing

Issues and Pull Requests are welcome!
