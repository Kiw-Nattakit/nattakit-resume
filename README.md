# Resume Landing Page — Theme 03: Cyberpunk / Creative Dev

Single-Page Resume Landing Page สำหรับ **Nattakit Chotiwilaiwan** สร้างด้วย **React + Vite + TypeScript + Ant Design (v6)** โดยใช้ข้อมูลแบบ Static (Git as Source of Truth) ไม่มี Backend / Database / Frontend Admin

## ✨ Features

- **Git-Driven Static Data** — ข้อมูลทั้งหมดอยู่ใน `src/data/resumeData.ts` แก้ไขไฟล์เดียวแล้ว `git push` เพื่อ Auto-Deploy
- **Dynamic Rendering** — เพิ่ม/ลบรายการใน Array ของ Experience, Projects, Skills, Education, Certificates แล้ว UI อัปเดตอัตโนมัติ
- **Cyberpunk Design Token System** — ใช้ AntD `ConfigProvider` + `theme.useToken()` 100% (ไม่มี Hardcode สีใน Component/CSS) พร้อม `theme.darkAlgorithm`
- **Responsive** — Sticky Header + Smooth Scroll + Scroll Spy, Mobile Hamburger + Drawer, Grid ปรับตาม Breakpoint
- **Read-only Certificates** — ไม่มีปุ่มเพิ่มข้อมูลบนหน้าเว็บ; Array ว่างจะแสดง Empty State Card อัตโนมัติ
- **SEO & Social Preview** — Open Graph / Twitter Card + JSON-LD `Person` schema + OG image (`public/og-image.png`)
- **Print-ready CV** — `@media print` (A4, พื้นขาว-ดำ, ซ่อน Header/ปุ่ม) กด `Ctrl+P` → Save as PDF ได้จากข้อมูลชุดเดียวกับเว็บ

### สร้าง OG Image ใหม่

```bash
node scripts/generate-og-image.mjs   # → public/og-image.png (1200x630)
```

## 🧱 Project Structure

```text
.
├── public/
│   ├── Nattakit_Chotiwilaiwan_Resume.pdf   # ไฟล์ Resume สำหรับปุ่ม Download (แทนที่ด้วยไฟล์จริง)
│   ├── _redirects                          # SPA fallback สำหรับ Cloudflare Pages
│   └── favicon.svg
├── src/
│   ├── main.tsx                            # Entry: ConfigProvider (cyberTheme) + AntD App
│   ├── index.tsx                           # App Router (รวม Route Path ทั้งหมด)
│   ├── data/
│   │   └── resumeData.ts                   # ⭐ Single Source of Truth ของข้อมูล Resume
│   ├── layout/
│   │   ├── Header/Header.tsx               # Sticky Header + Nav + Mobile Drawer
│   │   └── MainLayout/MainLayout.tsx       # Layout (Header + Content) + Token → CSS Variables
│   ├── styles/
│   │   ├── theme.ts                        # Cyberpunk AntD ThemeConfig & Palette
│   │   ├── styleUtils.ts                   # withAlpha() helper (แปลง Token เป็น rgba)
│   │   └── global.css                      # Reset / Animation / Hover Effect (ใช้ CSS Variables จาก Token)
│   └── components/
│       └── Resume/
│           ├── Resume.tsx                  # ประกอบทุก Section
│           ├── Hero/Hero.tsx               # 01 / ABOUT ME
│           ├── Experience/Experience.tsx   # 02 / PROFESSIONAL EXPERIENCE
│           ├── Projects/Projects.tsx       # 03 / KEY PROJECTS
│           ├── Skills/Skills.tsx           # 03 / TECH STACK
│           ├── Education/Education.tsx     # 04 / EDUCATION
│           ├── Certificates/Certificates.tsx # 04 / CERTIFICATES (Read-only)
│           ├── Footer/Footer.tsx           # Contact + Copyright (ใน Content)
│           └── shared/                     # SectionHeading, BrandIcons
```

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

เวอร์ชันที่ล็อกไว้ให้เสถียร: **Vite 7.3.x + @vitejs/plugin-react 5.2.x + TypeScript 5.9.x** (ต้องใช้ Node.js >= 20.19)

ถ้ามี Vite global ติดตั้งอยู่ ให้ลบออกหรือเลี่ยงการเรียกใช้:

```bash
npm uninstall -g vite
```

## ✏️ การอัปเดตข้อมูล Resume

แก้ไขเฉพาะไฟล์ `src/data/resumeData.ts` แล้ว commit + push:

```bash
git add .
git commit -m "chore: update resume data"
git push origin main
```

### เพิ่ม Certificate ใหม่

เติม Object ตาม Schema นี้ใน `resumeData.certificates` แล้ว UI จะเปลี่ยนจาก Empty State เป็น Grid อัตโนมัติ:

```ts
{
  id: 'cert-aws-ccp',
  title: 'AWS Certified Cloud Practitioner',
  issuer: 'Amazon Web Services',
  issueDate: '2025',
  credentialUrl: 'https://example.com/credential',
  skills: ['AWS', 'Cloud'],
}
```

### แทนที่ไฟล์ Resume PDF

วางไฟล์ PDF จริงทับที่ `public/Nattakit_Chotiwilaiwan_Resume.pdf`
(ไฟล์ปัจจุบันเป็น Placeholder เพื่อให้ปุ่ม Download ทำงานได้)

## ☁️ Deploy ขึ้น Cloudflare Pages

1. Push โค้ดขึ้น GitHub Repository (Private ได้)
2. ไปที่ **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**
3. เลือก Repository และตั้งค่า:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. กด **Save and Deploy**

ทุกครั้งที่ push ขึ้น branch `main` Cloudflare Pages จะ build และ deploy อัตโนมัติพร้อม Free SSL และ Global CDN
