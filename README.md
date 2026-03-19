<div align="center">
<img width="1200" height="475" alt="Quranify Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />

# 🌟 Quranify

### Master the Quran through Play & AI

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Gemini AI](https://img.shields.io/badge/Google_Gemini-AI-blue?style=for-the-badge&logo=google-gemini)](https://ai.google.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

[**Explore the App**](https://ai.studio/apps/c9fc6cd7-dcd1-48ca-8646-819ef9e337bc) • [**Architecture**](ARCHITECTURE.md) • [**Contributing**](CONTRIBUTING.md) • [**Roadmap**](ROADMAP.md)

</div>

---

## 📖 Overview

**Quranify** is a modern, interactive web application and mobile experience designed to make Quran learning and reflection an engaging experience. 

This repository contains the **Next.js website** that serves as the landing page and showcase for the **Quranify Flutter App**. The mobile app merges gamified learning with state-of-the-art generative art, allowing users to master the Quran through interactive challenges.

## ✨ Key Features

### 🎮 Gamified Learning (Mobile App)
- **Guess the Verse**: A fast-paced memory challenge where you must complete the ayah accurately.
- **Finish the Surah**: Deep-dive into surahs by typing missing verses, mastering the flow of the Quran.
- **Interactive Challenges**: Test your knowledge with "Guess the Surah" games.

### 🎨 AI Spiritual Art
- **Prompt to Art**: Use the integrated **Gemini 1.5 Pro** model to generate stunning, high-definition Islamic art inspired by your favorite verses or personal reflections.
- **Download & Share**: Save your generated masterpieces for wallpapers or share them with your community.

### 📱 Premium Experience
- **Mobile First**: A vibrant yellow and red color palette optimized for all devices.
- **Cross-Platform**: The Flutter app provides a native experience on Android and iOS.

---

## 🛠️ Tech Stack

### 💻 Website (This Repo)
- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://motion.dev/)
- **AI Engine**: [Google Generative AI SDK](https://ai.google.dev/) (Gemini 1.5 Pro)

### 📱 Mobile App (Standalone)
- **Framework**: [Flutter](https://flutter.dev/)
- **Game Engine**: [Flame](https://flame-engine.org/)

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- A Google Gemini API Key

### Local Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/AyoubCh9807/Quranify.git
   cd Quranify
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env.local` file in the root directory and add your API key:
   ```env
   NEXT_PUBLIC_GEMINI_API_KEY=your_api_key_here
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## 🗺️ Roadmap

- [ ] **Local Persistence**: Integrated Hive database for offline progress tracking.
- [ ] **Audio Support**: Immersive recitations for every verse and game mode.
- [ ] **Multiplayer Mode**: Challenge friends in real-time Quran quizzes.
- [ ] **Expanded AI Library**: More spiritual art styles and model optimizations.

See the full [Roadmap](ROADMAP.md) for more details.

---

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guidelines](CONTRIBUTING.md) to get started.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<p align="center">Made with ❤️ for the Ummah</p>
