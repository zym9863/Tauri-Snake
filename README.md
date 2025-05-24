# 🐍 贪吃蛇游戏 (Snake Game)

[English](./README_EN.md) | 中文

一个使用 React + TypeScript + Tauri 开发的现代化贪吃蛇游戏。

## ✨ 特性

- 🎮 经典贪吃蛇游戏玩法
- 🎨 现代化的界面设计与动画效果
- ⚡ 基于 Tauri 的跨平台桌面应用
- 🚀 使用 React 18 + TypeScript 开发
- 🎯 流畅的游戏体验和响应式控制

## 🎯 游戏说明

- 使用方向键 (↑↓←→) 控制蛇的移动方向
- 吃到食物可以获得 10 分，蛇身会增长
- 避免撞到边界或蛇身自己
- 游戏结束后可以重新开始

## 🛠️ 技术栈

- **前端框架**: React 18
- **开发语言**: TypeScript
- **桌面框架**: Tauri 2.0
- **构建工具**: Vite
- **样式**: CSS3 (渐变、动画、阴影效果)

## 🚀 运行项目

### 开发环境要求

- Node.js (推荐 16+)
- Rust (用于 Tauri)
- 推荐使用 VS Code + Tauri 扩展

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

### 构建应用

```bash
npm run build
```

### 运行 Tauri 应用

```bash
npm run tauri dev
```

### 打包桌面应用

```bash
npm run tauri build
```

## 📁 项目结构

```
src/
├── App.tsx          # 主应用组件，包含游戏逻辑
├── App.css          # 样式文件
├── main.tsx         # React 入口文件
└── vite-env.d.ts    # TypeScript 声明文件
```

## 🎮 游戏逻辑

- **网格系统**: 20x20 像素的网格，游戏区域 400x400 像素
- **蛇的移动**: 每 150ms 移动一次
- **碰撞检测**: 边界碰撞和自身碰撞检测
- **食物生成**: 随机位置生成食物
- **得分系统**: 每吃一个食物得 10 分

## 🎨 视觉效果

- 渐变色背景和按钮
- 蛇身发光效果
- 食物闪烁动画
- 游戏结束脉冲效果
- 悬停按钮动画

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！
