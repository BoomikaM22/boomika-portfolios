# Boomika M — Dual Portfolio Workspace

Two separate, Vercel-ready React + Tailwind + Framer Motion portfolios modeled on the dark obsidian editorial layout, typography (`Syne` + `Inter`), multi-page navigation, and case-study architecture of [sujaynayek.vercel.app](https://sujaynayek.vercel.app/), personalized for **Boomika M**.

## 1. `software-ai-portfolio/` — Software, AI & Full-Stack Edition
- **Focus:** Python, Machine Learning, Generative AI (RAG & LLM APIs), and Full-Stack Web Development (`React.js`, `Node.js`, `Express.js`, `Spring Boot`, `MySQL`, `MongoDB`).
- **Accent Theme:** Obsidian (`#0a0a0f`) + Indigo (`#6366f1`) & Ice Cyan (`#a5f3fc`).
- **Experience:** Web Development Intern @ Codebind Technologies (June 2024), Python Intern @ CodSoft (November 2023).
- **Projects:**
  1. Road Visibility & Travel Risk Prediction Using Machine Learning
  2. RAG-Based Document Intelligence and Research Assistant
  3. AI-Powered Job Application and Resume Tracking System

## 2. `data-analytics-portfolio/` — Data Analytics & BI Edition
- **Focus:** Data Analytics, Business Intelligence (`Power BI`, `Tableau`, `Microsoft Excel`), EDA, Statistical Analysis, `Python`, `SQL`, and Machine Learning.
- **Accent Theme:** Obsidian (`#0a0a0f`) + Cyan-Teal (`#06b6d4`) & Emerald (`#6ee7b7`).
- **Experience:** Data Analyst Intern @ Zidio Development (August 2026 – October 2026), Web Development Intern @ Codebind Technologies (06/2024).
- **Projects:**
  1. AI Demand and Inventory Intelligence
  2. Road Visibility & Travel Risk Prediction Using Machine Learning
  3. RAG-Based Document Intelligence and Research Assistant

## Running Locally
Run either portfolio independently:

```bash
# Portfolio 1: Software & AI
cd software-ai-portfolio
npm install
npm run dev
```

```bash
# Portfolio 2: Data Analytics & BI
cd data-analytics-portfolio
npm install
npm run dev
```

## Optional Profile Photo
Both portfolios ship with custom-designed vector/UI hero and profile visuals out of the box. To display your own portrait photo instead, place a square/portrait image named `profile.jpg` inside `public/` of either project (`software-ai-portfolio/public/profile.jpg` or `data-analytics-portfolio/public/profile.jpg`).

## Deploying to Vercel
Each folder includes a `vercel.json` with SPA routing rewrites. You can deploy each folder as its own separate Vercel project by setting the Root Directory in Vercel to `software-ai-portfolio` for Portfolio 1 and `data-analytics-portfolio` for Portfolio 2.
