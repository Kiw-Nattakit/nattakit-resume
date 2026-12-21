# Resume & Portfolio — Theme 03: Cyberpunk / Creative Dev

เว็บ Resume + Portfolio ส่วนตัวของ **Nattakit Chotiwilaiwan** สร้างด้วย **React + Vite + TypeScript + Ant Design (v6)** โดยใช้ข้อมูลแบบ Static (Git as Source of Truth) ไม่มี Backend / Database / Frontend Admin

- **Resume:** https://kiw-nattakit.github.io/nattakit-resume/
- **Portfolio:** https://kiw-nattakit.github.io/nattakit-resume/portfolio

## ✨ Features

- **Git-Driven Static Data** — ข้อมูล Resume อยู่ที่ `src/data/resumeData.ts`, ข้อมูล Portfolio อยู่ที่ `src/data/portfolioData.ts` แก้ไขแล้ว commit + push เพื่อ Auto-Deploy
- **Dynamic Rendering** — เพิ่ม/ลบรายการใน Array ของ Experience, Projects, Skills, Education, Certificates, Case Studies, Open Source แล้ว UI อัปเดตอัตโนมัติ
- **Cyberpunk Design Token System** — ใช้ AntD `ConfigProvider` + `theme.useToken()` 100% (ไม่มี Hardcode สีใน Component/CSS บนหน้าจอ) พร้อม `theme.darkAlgorithm` ตาม `theme_03_antd_token_config_spec.md`
- **2 Pages** — `/` (Resume) · `/resume` (alias) · `/portfolio` (Case Studies + Open Source) พร้อมปุ่มสลับหน้าใน Header
- **Responsive** — Sticky Header + Smooth Scroll + Scroll Spy, Mobile Hamburger + Drawer (breakpoint `lg` 992px), Grid ปรับตาม Breakpoint
- **Read-only Certificates** — ไม่มีปุ่มเพิ่มข้อมูลบนหน้าเว็บ; Array ว่างจะแสดง Empty State Card อัตโนมัติ
- **Portfolio Case Studies** — Drawer แสดง Problem → Approach → Challenges & Decisions → Architecture (layer diagram) → Tech Stack → Results / Current Progress; รองรับ `In Progress` badge และ `repoUrl`
- **SEO & Social Preview** — Open Graph / Twitter Card + JSON-LD `Person` schema + OG image (`public/og-image.png`)
- **Print-ready CV** — `@media print` (A4, พื้นขาว-ดำ, ซ่อน Header/ปุ่ม) กด `Ctrl+P` → Save as PDF ได้จากข้อมูลชุดเดียวกับเว็บ

## 🧱 Project Structure

```text
.
├── index.html                           # SEO / OG / Twitter / JSON-LD + Google Fonts
├── public/
│   ├── Nattakit_Chotiwilaiwan_Resume.pdf  # ไฟล์ Resume จริง (ปุ่ม Download)
│   ├── og-image.png                      # OG image 1200×630
│   ├── favicon.svg
│   ├── _redirects                        # SPA fallback (Cloudflare Pages)
│   └── My-Picture.jpg                    # รูปโปรไฟล์ (ยังไม่ถูกใช้ใน UI)
├── scripts/
│   └── generate-og-image.mjs             # สร้าง og-image.png (Node ล้วน)
├── src/
│   ├── main.tsx                          # ConfigProvider (cyberpunkThemeConfig) + AntD App
│   ├── index.tsx                         # Router: /, /resume, /portfolio, *
│   ├── data/
│   │   ├── resumeData.ts                 # ⭐ ข้อมูล Resume
│   │   └── portfolioData.ts              # ⭐ ข้อมูล Portfolio (caseStudies / openSource / navItems)
│   ├── layout/
│   │   ├── Header/Header.tsx             # Sticky Header + Nav + Page Switch + Mobile Drawer + Scroll Spy
│   │   └── MainLayout/MainLayout.tsx     # Layout (Header + Content) + Token → CSS Variables
│   ├── styles/
│   │   ├── theme.ts                      # Cyberpunk AntD ThemeConfig & Palette
│   │   ├── styleUtils.ts                 # withAlpha() helper
│   │   └── global.css                    # Reset / Animations / Hover glow / Page switch / Print CSS
│   └── components/
│       ├── Resume/
│       │   ├── Resume.tsx
│       │   ├── Hero/Hero.tsx             # 01 / ABOUT ME
│       │   ├── Experience/Experience.tsx # 02 / PROFESSIONAL EXPERIENCE
│       │   ├── Projects/Projects.tsx     # 03 / KEY PROJECTS
│       │   ├── Skills/Skills.tsx         # 03 / TECH STACK
│       │   ├── Education/Education.tsx   # 04 / EDUCATION
│       │   ├── Certificates/Certificates.tsx # 04 / CERTIFICATES (Read-only)
│       │   ├── Footer/Footer.tsx         # Contact + Copyright (ใน Content)
│       │   └── shared/                   # SectionHeading, BrandIcons
│       └── Portfolio/
│           ├── Portfolio.tsx             # หน้าหลัก Portfolio
│           ├── Hero/Hero.tsx             # 01 / OVERVIEW
│           ├── FeaturedWork/             # 02 / FEATURED CASE STUDIES + Case Study Drawer
│           └── OpenSource/OpenSource.tsx # 03 / OPEN SOURCE & LABS (erp-be)
└── .github/workflows/deploy.yml          # GitHub Pages deploy (pnpm)
```

> เอกสารสเปกฉบับเต็ม + Change Log อยู่ใน [`resume_landing_page_prompt_data_spec.md`](./resume_landing_page_prompt_data_spec.md) (ส่วนที่ 4)

## 🚀 Development

> ⚠️ ต้องรัน Vite จาก dependencies ของโปรเจกต์เท่านั้น (เช่น `pnpm dev` / `npm run dev`)
> ห้ามรันคำสั่ง `vite` แบบ Global (`npm i -g vite`) เพราะจะทำให้ Vite global ปนกับ dependencies ของโปรเจกต์
> และเกิด error `Missing field moduleType` / `vite-react-refresh-wrapper`

```bash
pnpm install      # หรือ npm install (แนะนำ pnpm)
pnpm dev          # http://localhost:5173
pnpm build        # TypeScript check + Vite production build -> dist/
pnpm preview      # Preview production build
pnpm lint         # oxlint
```

เวอร์ชันที่ล็อกไว้ให้เสถียร: **Vite 7.3.x + @vitejs/plugin-react 5.2.x + TypeScript 5.9.x + Ant Design 6.x** (ต้องใช้ Node.js >= 20.19)

### สร้าง OG Image ใหม่

```bash
node scripts/generate-og-image.mjs   # → public/og-image.png (1200x630)
```

## ✏️ การอัปเดตข้อมูล

### Resume
แก้ไข `src/data/resumeData.ts` แล้ว commit + push:
- เพิ่ม/แก้ Experience, Projects, Skills, Education
- เพิ่ม Certificate: เติม Object ใน `resumeData.certificates` ตาม Schema `{ id, title, issuer, issueDate, credentialUrl?, skills? }` แล้ว UI จะเปลี่ยนจาก Empty State เป็น Grid อัตโนมัติ
- LinkedIn: ใส่ `linkedinUrl` ได้ถ้ามี (ถ้าไม่ใส่จะซ่อนไอคอน/ลิงก์อัตโนมัติ)

### Portfolio
แก้ไข `src/data/portfolioData.ts`:
- `profile` — headline / intro / focusAreas
- `caseStudies` — เพิ่ม/แก้ Case Study (รองรับ `status: 'in-progress'`, `repoUrl`, `challenges`, `architectureLayers`)
- `openSource` — โปรเจกต์ public บน GitHub (ปัจจุบันคือ `Kiw-Nattakit/erp-be`)

```bash
git add .
git commit -m "chore: update resume data"
git push origin main
```

## ☁️ Deploy (GitHub Pages — อัตโนมัติ)

Workflow: `.github/workflows/deploy.yml` (ทำงานเมื่อ push เข้า `main`)

1. Push โค้ดขึ้น GitHub Repository (repo: `Kiw-Nattakit/nattakit-resume`)
2. ไปที่ **Settings → Pages → Build and deployment → Source: GitHub Actions**
3. ทุกครั้งที่ push ขึ้น `main`: workflow จะรัน `pnpm install --frozen-lockfile` → `pnpm build` → คัดลอก `dist/index.html` เป็น `dist/404.html` (SPA fallback) → deploy ขึ้น GitHub Pages

> `vite.config.ts` ตั้ง `base: '/nattakit-resume/'` และ router ใช้ `basename: import.meta.env.BASE_URL` จึงรองรับ GitHub Pages project site
> ถ้าต้องการย้ายไป Cloudflare Pages: Build command `pnpm build`, Output directory `dist` (มี `public/_redirects` เตรียมไว้แล้ว) — อย่าลืมปรับ `base` เป็น `/` หาก deploy ที่ root
