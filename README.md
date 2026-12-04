<div align="center">

# Rasel Sheikh

### Software QA Engineer & Frontend Developer

**Building clean interfaces · Testing with purpose · Learning in public**

[![Live Portfolio](https://img.shields.io/badge/🌐_Live_Portfolio-Visit_Site-4f6f52?style=for-the-badge)](YOUR_LIVE_URL)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](YOUR_LINKEDIN_URL)
[![Email](https://img.shields.io/badge/Email-Say_Hello-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:sheikhrasel1157@gmail.com)

</div>

---

## 👋 About This Project

This repository holds my **personal portfolio website** — a living showcase of my work, research, and skills. It's more than a resume; it's a space where I document what I build, what I test, and what I learn.

Built with modern tools, designed with a minimal editorial aesthetic, and powered by a fully self-serve CMS so I can update content without touching code.

---

## ✨ What Makes It Different

Most portfolios are static pages. This one is a **small content system**:

- 🎨 **Editorial Design System** — Custom typography (Bricolage Grotesque + JetBrains Mono) with a deliberate ivory / olive / lime palette. No generic templates.
- 🎞️ **Micro-interactions Everywhere** — Spring-based reveals, magnetic navigation pills, scroll progress, and tactile hover states.
- 🛠️ **Full Admin CMS at `/admin`** — Supabase-backed with authentication. Create, edit, publish, or draft **projects, research papers, publications, skills, certificates, timelines, and social links** — all from a protected dashboard.
- 📤 **Media Uploads** — Attach images and files directly from the dashboard to Supabase Storage.
- 🔒 **Safe by Default** — Falls back to local demo mode if Supabase isn't configured, so anyone can explore the CMS without credentials.
- 📱 **Fully Responsive** — From mobile to widescreen, with scroll-aware navigation.

---

## 📸 Preview

> _Add a screenshot or short GIF here — recruiters and visitors decide in 5 seconds._

<!-- 
![Portfolio Preview](./public/rasel_sheikh.png)
-->

---

## 🧰 Tech Stack

| Layer | Tools |
|-------|-------|
| **Framework** | React 19, TypeScript, Vite |
| **Styling** | Tailwind CSS v4, custom design tokens |
| **Motion** | Framer Motion |
| **Icons** | Lucide React |
| **Backend / Auth** | Supabase (Postgres, Auth, Storage) |
| **Routing** | React Router v7 |
| **AI Integration** | Google Gemini API |

---

## 🚀 Run Locally

```bash
# 1. Clone the repo
git clone https://github.com/sheikhrasel1157/Rasel-Sheikh-Protfolio.git
cd Rasel-Sheikh-Protfolio

# 2. Install dependencies
bun install     # or: npm install

# 3. Configure environment
cp .env.example .env
# → add your VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY, and GEMINI_API_KEY

# 4. Start dev server
bun run dev     # or: npm run dev
