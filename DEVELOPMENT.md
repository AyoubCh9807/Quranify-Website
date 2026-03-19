# 💻 Development Guide

This guide will help you get started with developing **Quranify** locally.

## 🛠️ Prerequisites

- **Node.js**: Version 18.x or later.
- **npm**: Usually comes with Node.js.
- **Git**: For version control.
- **Gemini API Key**: Obtain one from [Google AI Studio](https://aistudio.google.com/).

## 🚀 Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/AyoubCh9807/Quranify.git
   cd Quranify
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Setup:**
   Copy the example environment file and add your API key:
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local`:
   ```env
   NEXT_PUBLIC_GEMINI_API_KEY=your_actual_api_key_here
   ```

4. **Run Development Server:**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`.

## 📜 Available Scripts

- `npm run dev`: Starts the development server with hot-reload.
- `npm run build`: Compiles the application for production.
- `npm run start`: Starts the production server (after build).
- `npm run lint`: Runs ESLint to check for code quality issues.
- `npm run clean`: Cleans the `.next` build cache.

## 🧪 Testing & Linting

Before submitting a Pull Request, please ensure your code passes the linter:
```bash
npm run lint
```

## 🛠️ Troubleshooting

- **Next.js Build Errors**: Try `npm run clean` and then `npm install`.
- **API Key Issues**: Ensure your API key is correctly set in `.env.local` and has permissions for the Gemini models.
- **Tailwind CSS**: Tailwind 4 might require specific Node versions. Ensure you are on Node 18+.

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Gemini API Documentation](https://ai.google.dev/docs)
