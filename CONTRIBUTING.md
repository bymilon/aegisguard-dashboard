# Contributing to AegisGuard

Thank you for your interest in contributing to AegisGuard! As an open-source project, we welcome improvements, bug fixes, features, and security enhancements from the community.

Please take a moment to review this guide to ensure a smooth contribution process.

## 🛠️ Development Setup

AegisGuard uses **Bun** as its package manager and runtime. Make sure you have [Bun installed](https://bun.sh/) on your system before continuing.

1. **Fork and Clone the Repository**
   ```bash
   git clone git@github.com:bymilon/aegisguard-dashboard.git
   cd aegisguard-dashboard
   ```

2. **Configure Environment Variables**
   Copy the example environment file and add your Google AI Studio Gemini API Key:
   ```bash
   cp .env.example .env
   ```
   Open `.env` and fill in `GEMINI_API_KEY`. You can get an API key from [Google AI Studio](https://aistudio.google.com/).

3. **Install Dependencies**
   ```bash
   bun install
   ```

4. **Run the Development Server**
   ```bash
   bun run dev
   ```
   The local development server launches Express with Vite middleware, serving the application at `http://localhost:3000`.

---

## 📂 Repository Structure

- `src/`: Core React frontend application
  - `components/`: UI Screen components (Sidebar, DashboardOverview, AgentGuard, TeamsView, etc.)
  - `data/`: Mock data providers and static models
  - `types.ts`: Shared TypeScript interface definitions
  - `App.tsx`: Navigation router and core UI layout shell
  - `main.tsx`: React DOM mount entry point
  - `index.css`: Tailwind utility styling imports and design system tokens
- `server.ts`: Full-stack Express backend serving static Vite build assets and acting as an evaluation proxy for `@google/genai` (Gemini API)
- `vite.config.ts`: Vite compilation and bundling setup
- `tsconfig.json`: TypeScript compiler options

---

## 🚦 Pull Request Process

To maintain a clean and reliable codebase, please adhere to the following workflow for all contributions:

1. **Create a Feature Branch**
   Use descriptive branch names (e.g. `feat/add-vector-filters` or `fix/gauge-render-flicker`).
2. **Implement Your Changes**
   Follow institutional-grade code standards, maintaining type safety and layout alignment.
3. **Run Pre-Release Checks**
   Before committing, verify that the project is completely type-safe and builds successfully:
   ```bash
   bun run lint
   bun run build
   ```
4. **Submit Your Pull Request**
   Write a clear and concrete PR description explaining what was changed and why. Include screenshots or terminal logs for visual/behavioral verification where appropriate.

---

## 📜 Code of Conduct

All contributors are expected to uphold our [Code of Conduct](CODE_OF_CONDUCT.md) to foster a welcoming and safe environment.
