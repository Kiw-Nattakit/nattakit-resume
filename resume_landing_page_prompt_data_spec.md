# Resume Landing Page Specification & AI Prompt (Theme 03: Cyberpunk / Creative Dev)

เอกสารนี้รวบรวมข้อมูลจาก Resume ที่ถูกจัดหมวดหมู่ให้อยู่ในรูปแบบโครงสร้างข้อมูลที่รองรับการขยายตัวในอนาคต (Scalable Static Architecture) ออกแบบตาม **Theme 03: Cyberpunk / Creative Dev** พร้อมชุดคำสั่ง (Prompt) สำหรับนำไปใช้สั่งงาน AI เพื่อสร้างโปรเจกต์ด้วย React, TypeScript, Ant Design (AntD) และ Deploy ขึ้น Cloudflare Pages ผ่าน GitHub

---

## ส่วนที่ 1: Prompt สำหรับนำไปใช้สร้างโปรเจกต์ (Copy & Paste)

> **คำแนะนำ:** คัดลอกข้อความในกรอบด้านล่างนี้ พร้อมแนบข้อมูลใน **ส่วนที่ 2** ส่งให้กับ AI (เช่น Cursor, Windsurf, ChatGPT, Claude) เพื่อสร้างโค้ด Landing Page ได้ทันที

```
สร้าง Single-Page Resume Landing Page ด้วย React, TypeScript (Vite) และ Ant Design (v5+) โดยปฏิบัติตามข้อกำหนดทางสถาปัตยกรรมและการออกแบบดังนี้:

1. **Architecture & Git-Driven Static Data (No Backend / No Frontend Admin):**
   - ไม่ใช้ Backend, Database หรือระบบเพิ่ม/แก้ไขข้อมูลผ่านหน้าเว็บ (Read-only สำหรับผู้เข้าชม)
   - ข้อมูลทั้งหมดต้องแยกออกมาเก็บไว้ในไฟล์ `src/data/resumeData.ts` ในรูปแบบ Strongly-Typed TypeScript Object เพื่อให้เจ้าของโปรเจกต์แก้ไขข้อมูลและ `git push` ขึ้น GitHub เพื่อ Auto-Deploy ขึ้น Cloudflare Pages ได้ทันที
   - ออกแบบ UI Component ให้ Render ตามข้อมูลใน `resumeData.ts` แบบ Dynamic (เช่น เมื่อเพิ่ม Object ใน Array ของ Experience, Project หรือ Certificate หน้าเว็บจะแสดงผลเพิ่มให้อัตโนมัติโดยไม่ต้องแก้โค้ด UI)

2. **Visual Theme (Theme 03: Cyberpunk / Creative Dev) & AntD Token System:**
   - **บังคับใช้ AntD Design Token (`ConfigProvider` และ `theme.useToken()`) 100%** ในการคุมสี ระยะห่าง ขอบมน และ Typography ห้ามเขียน Hardcode CSS Colors
   - กำหนด `ConfigProvider` ให้ใช้ `theme.darkAlgorithm` เป็นค่าเริ่มต้น พร้อมปรับแต่ง Token ให้ได้ Mood & Tone แบบ Cyberpunk / Creative Dev:
     - พื้นหลังหลัก (`colorBgLayout`): สีดำอมน้ำเงินเข้ม Deep Void (`#0b0c10` หรือ `#0d0e15`)
     - พื้นหลังการ์ด (`colorBgContainer`): สีเทาเข้มอมม่วง (`#141622`) พร้อมเส้นขอบบางๆ (`colorBorder`: `#26293d`) และ Hover Effect เรืองแสงสีม่วง
     - สีหลัก (`colorPrimary`): สีม่วงนีออน Vibrant Purple (`#8b5cf6` หรือ `#a855f7`)
     - Font: ใช้ Sans-serif สมัยใหม่คู่กับ Monospace (`JetBrains Mono` หรือ `Fira Code`) สำหรับ Tag, Badge, เลขหัวข้อ (`01 /`, `02 /`) และโลโก้ `> NATTAKIT.DEV`
   - ใช้ `Layout` ของ AntD เฉพาะ `{ Header, Content }` เท่านั้น (รวมส่วน Contact และ Copyright ไว้ที่ด้านล่างสุดของ `Content`)

3. **Page Sections & UI Components:**
   - **Sticky Header:**
     - ด้านซ้ายแสดงโลโก้สไตล์ Terminal: `> NATTAKIT.DEV`
     - ด้านขวาแสดง Navigation Menu (`About`, `Experience`, `Projects`, `Skills`, `Certificates`) ที่กดแล้ว Smooth Scroll ไปยัง Section ต่างๆ (บนมือถือให้ยุบเป็น Hamburger Menu + `Drawer`)
   - **Section 01: Hero & About Me:**
     - แสดงชื่อ `NATTAKIT CHOTIWILAIWAN` ตัวหนาขนาดใหญ่ พร้อมตำแหน่ง `FULL-STACK DEVELOPER // SPECIALIZING IN SCALABLE WEB & RUST DDD`
     - แสดงแถบข้อมูลติดต่อ (Location, Phone, Email พร้อมปุ่ม Copy และลิงก์ GitHub/LinkedIn)
     - แบ่ง 2 คอลัมน์ด้วย AntD `Row` / `Col`: ฝั่งซ้ายเป็น Card แสดง Professional Summary + Core Tech Tags + ปุ่ม `Download Resume (PDF)` ฝั่งขวาเป็น Highlight Cards 3 ใบ (`3+ Years Exp`, `Full-Stack & Rust DDD`, `3 Enterprise Systems`)
   - **Section 02: Professional Experience (`02 / PROFESSIONAL EXPERIENCE`):**
     - แสดงประสบการณ์ทำงานด้วย AntD `Timeline` ภายใน Card ขอบเรืองแสง แสดงชื่อตำแหน่ง บริษัท ระยะเวลา และรายการความรับผิดชอบพร้อม `Tag` เทคโนโลยีในแต่ละข้อ
   - **Section 03: Key Projects & Tech Stack (`03 / KEY PROJECTS & TECH STACK`):**
     - แสดง Key Projects ด้วย AntD `Row` / `Col` (3 คอลัมน์บน Desktop) พร้อมป้ายกำกับ `Confidential / Enterprise` อย่างมืออาชีพ
     - ด้านล่างแสดงกลุ่ม Technical Skills แยกตามหมวดหมู่ (Frontend, Backend, Databases, DevOps & Tools) ด้วย AntD `Tag`
   - **Section 04: Education & Credentials (`04 / EDUCATION & CREDENTIALS`):**
     - แสดงประวัติการศึกษา (Education) เป็น Card คู่กัน
     - แสดงส่วน Certificates แบบ Read-only: **ห้ามมีปุ่ม `+ Add Certificate`** หาก Array ของ `certificates` ยังว่างอยู่ ให้แสดง Empty State Card แบบเรียบหรู (เช่น *"More certifications & credentials coming soon"*) และเมื่อมีข้อมูลใน Array ให้ Render เป็น Grid ของ Certificate Cards ทันที

4. **Deployment Readiness (Cloudflare Pages):**
   - ตรวจสอบให้โครงสร้างโปรเจกต์พร้อมสำหรับคำสั่ง `npm run build` (Vite) โดยไม่มี TypeScript Error หรือ Unused Variables เพื่อให้ Build ผ่านบน Cloudflare Pages ได้อย่างราบรื่น

กรุณาสร้างไฟล์ `src/data/resumeData.ts` และ `src/App.tsx` (รวมถึง Component ย่อยที่จำเป็น) โดยใช้ข้อมูล Resume ด้านล่างนี้:
[นำข้อมูลจาก ส่วนที่ 2 มาวางต่อท้ายตรงนี้]
```

---

## ส่วนที่ 2: ข้อมูล Resume ที่จัดหมวดหมู่แล้ว (Structured Data Spec)

ข้อมูลด้านล่างนี้ถูกจัดระเบียบใหม่ให้ตรงกับ Section ของ Theme 03 และออกแบบ Schema ให้รองรับการเพิ่มรายการใหม่ในอนาคตผ่านไฟล์ `src/data/resumeData.ts`

### 1. Section: `About Me` (ข้อมูลส่วนตัว, บทสรุป, จุดเด่น, ทักษะ)
* **Personal Info:**
  * **Brand Logo Text:** `> NATTAKIT.DEV`
  * **Full Name:** Nattakit Chotiwilaiwan
  * **Role / Title:** Full-Stack Developer
  * **Tagline:** Specializing in Scalable Web & Rust DDD
  * **Location:** Nong Khai / Bangkok, Thailand
  * **Phone:** 095-669-5752
  * **Email:** ppzzaaqqzzaa@gmail.com
  * **Resume PDF Path:** `/Nattakit_Chotiwilaiwan_Resume.pdf` (วางไฟล์ไว้ในโฟลเดอร์ `public/`)
* **Highlight Metrics (สำหรับกล่อง 3 ใบด้านขวาของ Hero Section):**
  1. `3+ Years Exp` — Full-Stack Web & Enterprise Delivery
  2. `Full-Stack & DDD` — React, TypeScript, Node.js, PHP & Rust
  3. `3 Enterprise Systems` — CRM, Satellite Platform & ERP Modules
* **Professional Summary:**
  * Results-driven Full-Stack Developer with over 3 years of professional experience specializing in scalable web applications, business analysis, and end-to-end software delivery. Proven track record in developing enterprise solutions including CRM platforms, satellite internet management systems, and comprehensive ERP modules (Inventory, Job Order, and HRM). Strong command of React, TypeScript, Node.js, PHP (CodeIgniter 4), and Rust (RESTful APIs & DDD architecture), combined with solid database design, containerization, and cross-functional workflow optimization.
* **Technical Skills (จัดกลุ่มตามหมวดหมู่):**
  * **Frontend:** `JavaScript (ES6+)`, `TypeScript`, `React`, `HTML5`, `CSS3`
  * **Backend:** `Node.js`, `Express`, `PHP (CodeIgniter 4)`, `Rust (RESTful APIs & DDD)`
  * **Databases:** `PostgreSQL`, `MySQL`
  * **DevOps & Tools:** `Docker`, `Git`, `GitHub`, `Postman`, `Railway`, `AWS (Basic)`
  * **Familiarity / Exploring:** `Python`, `Go`

### 2. Section: `Experience & Projects` (ประสบการณ์ทำงาน และโปรเจกต์สำคัญ)
* **Work Experience:**
  * **Position:** Junior Full-Stack Developer
  * **Company:** INNOSTELLAR COMPANY LIMITED
  * **Location:** Bangkok, Thailand
  * **Period:** August 2023 - Present (3+ years)
  * **Responsibilities & Achievements:**
    * Designed, developed, and deployed robust business web features using React, TypeScript, and Node.js, backed by PostgreSQL.
    * Architected and developed high-performance RESTful APIs using Rust adhering to Domain-Driven Design (DDD) principles to ensure modular, maintainable, and scalable enterprise backend logic.
    * Bridged business requirements and technical execution by translating stakeholder needs into streamlined application workflows.
    * Developed and maintained backend administration panels and APIs using PHP (CodeIgniter 4) to support internal data management.
    * Streamlined local development and production deployments using Docker and Git version control for environment consistency.

* **Key Projects (Array of Objects):**
  1. **Enterprise CRM System**
     * *Description:* Spearheaded business requirements analysis and frontend implementation while collaborating on backend service integration.
     * *Tags:* `React`, `TypeScript`, `System Analysis`, `Enterprise`
     * *IsConfidential:* `true`
  2. **HiCrew - Satellite Internet Service Platform**
     * *Description:* Contributed to a specialized platform delivering satellite internet connectivity to corporate clients and mass-market users at sea, implementing backend RESTful APIs with Domain-Driven Design (DDD).
     * *Tags:* `Rust`, `DDD`, `RESTful API`, `Maritime Tech`
     * *IsConfidential:* `true`
  3. **Enterprise ERP System (Inventory, Job Order & HRM Modules)**
     * *Description:* Delivered full-stack features across core modules: Inventory Tracking, Job Order management, and Human Resource Management (HRM).
     * *Tags:* `Full-Stack`, `ERP`, `PostgreSQL`, `PHP / Node.js`
     * *IsConfidential:* `true`

### 3. Section: `Education & Certificates` (การศึกษา และใบรับรอง)
* **Education:**
  1. **Bachelor of Engineering in Computer and Communication Engineering**
     * *Institution:* Rajabhat University, Udon Thani
     * *Graduated:* January 2022
     * *GPA:* 3.02 / 4.00
  2. **High School - Science-Mathematics Program**
     * *Institution:* Pathumthep Witthayakarn School, Nong Khai
     * *Graduated:* January 2018
     * *GPA:* 3.06 / 4.00

* **Certificates (Array ว่าง `[]` ในปัจจุบัน — พร้อมแสดงผลทันทีเมื่อเพิ่มข้อมูลในโค้ด):**
  * *Schema:* `{ id: string, title: string, issuer: string, issueDate: string, credentialUrl?: string, skills?: string[] }`
  * *UI Behavior:* แสดงเป็น Read-only เสมอ หาก `certificates.length === 0` ให้แสดงการ์ด Empty State แบบเรียบหรู (ไม่มีปุ่มเพิ่มข้อมูลบนหน้าเว็บ)

---

## ส่วนที่ 3: แนวทางการ Deploy และอัปเดตข้อมูล (GitHub + Cloudflare Pages)

1. **Workflow การจัดการข้อมูล (Git as Source of Truth):**
   * เก็บโค้ดไว้บน **GitHub Repository** (สามารถตั้งเป็น Private Repository ได้ฟรีบน Cloudflare Pages)
   * เมื่อต้องการเพิ่มประวัติการทำงาน โปรเจกต์ หรือ Certificate ใหม่ ให้แก้ไขเฉพาะไฟล์ `src/data/resumeData.ts` ในเครื่อง แล้วรันคำสั่ง:
     ```bash
     git add .
     git commit -m "chore: update resume data"
     git push origin main
     ```
2. **การตั้งค่าบน Cloudflare Pages:**
   * เชื่อมต่อบัญชี GitHub เข้ากับ **Cloudflare Workers & Pages**
   * เลือก Framework preset เป็น **Vite** (`Build command: npm run build`, `Output directory: dist`)
   * ทุกครั้งที่มีการ Push โค้ดขึ้น Branch `main` ตัว Cloudflare Pages จะทำการ Build และอัปเดตหน้าเว็บจริงให้อัตโนมัติพร้อม Free SSL และ Global CDN

---

## ส่วนที่ 4: As-Built Specification & Change Log (สรุปสิ่งที่สร้าง/แก้ไขจริง)

> **หมายเหตุ:** ส่วนที่ 1–3 ด้านบนคือ requirement ตั้งต้น (คงไว้เป็น reference) — ส่วนนี้บันทึกสิ่งที่ implement จริงใน repo, สิ่งที่เปลี่ยนแปลงจากสเปกเดิม, และประวัติการแก้ไขทั้งหมด
> อัปเดตล่าสุด: ธันวาคม 2026

### 4.1 Tech Stack & Versions (ล็อกแล้ว)

| รายการ | เวอร์ชัน / ค่า | หมายเหตุ |
| :--- | :--- | :--- |
| React / React DOM | `^19.3.1` | |
| Vite | `^7.3.8` | เปลี่ยนจาก Vite 8/rolldown → Vite 7 (Rollup + esbuild) เพื่อความเสถียร |
| `@vitejs/plugin-react` | `^5.2.0` | |
| TypeScript | `~5.9.3` | strict mode |
| Ant Design | `^6.7.4` | สเปกเดิมเขียน v5+ — ติดตั้งเป็น v6 |
| `lucide-react` | `^1.92.0` | ไม่มี brand icons (GitHub/LinkedIn ใช้ inline SVG) |
| `react-router-dom` | `^7.18.7` | เพิ่มเข้ามาสำหรับ `/portfolio` |
| Lint | `oxlint` | `pnpm lint` |
| Package manager | pnpm 12 / `pnpm-lock.yaml` (lockfile v9) | `pnpm-workspace.yaml` มี `allowBuilds.esbuild: true`, `minimumReleaseAgeExclude: [lucide-react@1.92.0]` |
| Node.js | `>=20.19.0` (`engines`) | CI ใช้ Node 20 |

**Scripts (`package.json`):** `dev` (vite) · `build` (`tsc -b && vite build`) · `lint` (oxlint) · `preview` (vite preview)
**Vite config:** `base: '/nattakit-resume/'`, `build.chunkSizeWarningLimit: 1200`

### 4.2 โครงสร้างโปรเจกต์ปัจจุบัน (As-Built)

```text
.
├── index.html                         # SEO / OG / Twitter / JSON-LD + Google Fonts (Inter, JetBrains Mono)
├── vite.config.ts                     # base '/nattakit-resume/'
├── pnpm-lock.yaml / pnpm-workspace.yaml
├── .github/workflows/deploy.yml       # GitHub Pages deploy (pnpm)
├── public/
│   ├── Nattakit_Chotiwilaiwan_Resume.pdf   # ไฟล์ Resume จริง (เจ้าของวางทับแล้ว ~131 KB)
│   ├── My-Picture.jpg                 # รูปโปรไฟล์ที่เจ้าของเพิ่ม (ยังไม่ถูกนำไปใช้ใน UI)
│   ├── og-image.png                   # OG image 1200×630 (generate จาก script)
│   ├── favicon.svg                    # ไอคอนธีม Cyberpunk (terminal prompt)
│   └── _redirects                     # SPA fallback (สำหรับ Cloudflare Pages ถ้าใช้)
├── scripts/generate-og-image.mjs      # สคริปต์สร้าง og-image.png (Node ล้วน + custom 5×7 bitmap font)
├── rust-ddd-demo/                     # ตัวอย่าง Rust DDD repo (gitignore ไว้ ไม่ปนกับ resume repo)
├── src/
│   ├── main.tsx                       # ConfigProvider(cyberpunkThemeConfig) + AntD App + AppRouter
│   ├── index.tsx                      # Router: /, /resume, /portfolio, * → /
│   ├── data/
│   │   ├── resumeData.ts              # ⭐ ข้อมูล Resume ทั้งหมด (typed)
│   │   └── portfolioData.ts           # ⭐ ข้อมูล Portfolio (profile / caseStudies / openSource / navItems)
│   ├── layout/
│   │   ├── Header/Header.tsx           # Sticky Header + Scroll Spy + Mobile Drawer + Page Switch
│   │   └── MainLayout/MainLayout.tsx   # Layout {Header, Content} + Token → CSS Variables + scroll-to-top on route change
│   ├── styles/
│   │   ├── theme.ts                   # cyberpunkThemeConfig (AntD tokens ตาม theme_03_antd_token_config_spec.md)
│   │   ├── styleUtils.ts              # withAlpha() helper (token → rgba)
│   │   └── global.css                 # Reset / Animations / Hover glow / Page switch / Print CSS (ใช้ CSS vars จาก Token)
│   └── components/
│       ├── Resume/
│       │   ├── Resume.tsx
│       │   ├── Hero/Hero.tsx
│       │   ├── Experience/Experience.tsx
│       │   ├── Projects/Projects.tsx
│       │   ├── Skills/Skills.tsx
│       │   ├── Education/Education.tsx
│       │   ├── Certificates/Certificates.tsx
│       │   ├── Footer/Footer.tsx
│       │   └── shared/SectionHeading/ , shared/BrandIcons/
│       └── Portfolio/
│           ├── Portfolio.tsx
│           ├── Hero/Hero.tsx
│           ├── FeaturedWork/FeaturedWork.tsx
│           ├── FeaturedWork/ProjectCaseStudy.tsx
│           └── OpenSource/OpenSource.tsx
```

### 4.3 Routing (เพิ่มใหม่จากสเปกเดิม)

| Route | Component | คำอธิบาย |
| :--- | :--- | :--- |
| `/` | `MainLayout > Resume` | Resume Landing Page (ค่าเริ่มต้น) |
| `/resume` | `MainLayout > Resume` | alias ของหน้า Resume (ใช้จากปุ่มใน Portfolio) |
| `/portfolio` | `MainLayout > Portfolio` | Portfolio Page (Case Studies + Open Source + Contact) |
| `*` | `<Navigate to="/" replace />` | fallback |

- Router ใช้ `createBrowserRouter(..., { basename: import.meta.env.BASE_URL })` รองรับทั้ง root (`/`) และ subpath (`/nattakit-resume/`)
- เปลี่ยน route แล้ว `MainLayout` `window.scrollTo(0, 0)` และ Header ถูก remount (`key={currentPage}`) เพื่อ reset scroll spy
- `Portfolio` เปลี่ยน `document.title` เป็น `Portfolio | Nattakit Chotiwilaiwan — Full-Stack Developer` และคืนค่าเดิมเมื่อออก

### 4.4 Design Token — As-Built (`src/styles/theme.ts` → `cyberpunkThemeConfig`)

ค่าทั้งหมดตรงตาม `theme_03_antd_token_config_spec.md` (Exact Values):

- **Global tokens:** `colorPrimary #8b5cf6`, `colorPrimaryHover #a78bfa`, `colorPrimaryActive #7c3aed`, `colorBgLayout #0b0c10`, `colorBgContainer #141622`, `colorBgElevated #1c1f30`, `colorBgSpotlight #1c1f30`, `colorBorder #26293d`, `colorBorderSecondary #1e2130`, `colorText #f3f4f6`, `colorTextSecondary #9ca3af`, `colorTextTertiary #6b7280`, `colorSuccess #10b981`, `colorInfo #38bdf8`, `colorWarning #f59e0b`, `borderRadius 8`, `borderRadiusLG 12`, `fontFamily` Inter, `fontFamilyCode` JetBrains Mono, `fontSize 15`, `wireframe false`, `algorithm: theme.darkAlgorithm`
- **Component tokens:** `Layout` (headerBg rgba(11,12,16,0.85), headerHeight 64, headerPadding '0 24px'), `Menu` (darkItemBg transparent, darkItemSelectedBg rgba(139,92,246,0.15), darkItemSelectedColor #a78bfa, darkItemHoverColor #c4b5fd), `Card.bodyPadding 24` (ใช้ `colorBgContainer` จาก global token), `Tag` (defaultBg rgba(139,92,246,0.12), defaultColor #c4b5fd), `Button.primaryShadow '0 0 16px rgba(139,92,246,0.4)'`, `Timeline` (tailColor #26293d, dotBg #0b0c10)
- **CSS Variables:** `MainLayout` inject `--cyber-color-*` ลง `:root` จาก `theme.useToken()` (bg layout/container, border, text, primary/hover/info/warning, primary soft/ambient/border/glow, menu-selected-bg) — `global.css` ใช้ var เหล่านี้ ไม่มี hardcode สีใน component (ยกเว้น `@media print` ที่ตั้งค่าขาว-ดำสำหรับพิมพ์โดยเฉพาะ)
- **Effects:** Hero ambient glow `radial-gradient(circle at 70% 20%, rgba(139,92,246,0.15) 0%, transparent 60%)`; Card hover border `#8b5cf6` + `0 0 20px rgba(139,92,246,0.18)` transition all 0.3s; Featured card border `rgba(139,92,246,0.5)` + `0 0 24px rgba(139,92,246,0.12)`; `.cyber-card--static` ปิด hover glow; `prefers-reduced-motion` ปิด animation/transition

### 4.5 Header / Navigation / Scroll Behavior — As-Built

**Header sticky (AntD `Layout.Header`):**
- ซ้าย: โลโก้ `> NATTAKIT.DEV` (mono, primary + neon text-shadow) — คลิกกลับSectionแรกของหน้าปัจจุบัน
- กลาง (desktop ≥ `lg` = 992px): nav links ของหน้าปัจจุบัน + ปุ่มสลับหน้า **`Resume | Portfolio`** (`.cyber-page-switch`, สูง **30px**, pill, active = primaryHover + menu-selected-bg, มี `aria-current="page"`)
- จอ < 992px: Hamburger (`Menu` icon) → AntD `Drawer` (ขวา, กว้าง 280) มี nav links และปุ่มสลับ Resume/Portfolio ด้านล่าง
- กันล้น: Header `boxSizing: border-box`, `maxWidth: 100%`, `overflowX: clip`; logo `flexShrink: 0`; กลุ่มขวา `minWidth: 0 / flexShrink: 1`; page switch `flex-shrink: 0`
- คลิกโลโก้/เมนูแล้ว `window.history.replaceState(null, '', href)` (ไม่งั้น URL จะมี hash ค้าง)

**Nav items (แก้จากสเปกเดิม):**
- **Resume:** `About (#about)`, `Experience (#experience)`, `Projects (#projects)`, `Certificates (#education)`
  - ❌ **ลบ `Skills` ออกจาก Header** (ส่วน Technical Skills ยังแสดงใต้ Projects ในหน้าเว็บ)
  - 🔁 **`Certificates` ชี้ออกไปที่ `#education`** (หัวข้อ `04 / EDUCATION & CREDENTIALS` ซึ่งรวม Education + Certificates) แทน `#certificates` เดิม
- **Portfolio:** `Overview (#overview)`, `Case Studies (#work)`, `Open Source (#open-source)`, `Contact (#contact)`

**Scroll Behavior (แก้บั๊กแล้ว):**
- ลบ `html { scroll-padding-top }` ออก — เดิมซ้อนกับ `.cyber-section { scroll-margin-top }` ทำให้ offset 2 เท่า (176px) และ Scroll ไปไม่ถึง Section
- ใช้ offset เดียว: `.cyber-section { scroll-margin-top: 84px }` (= Header 64px + ระยะหายใจ 20px)
- Scroll Spy: tolerance 12px (`Math.ceil(top) <= 84 + 12`), ตรวจ `isAtBottom` → active เมนูสุดท้าย (แก้ปัญหา Section ท้ายเลื่อนไม่ถึง 84px), ล็อก `pendingKeyRef` ระหว่าง smooth scroll, คำนวณซ้ำหลัง settle 900ms, ฟัง `resize`, initial sync ผ่าน `requestAnimationFrame`
- ปุ่ม `View Portfolio` (Hero Resume) / `View Resume` (Hero Portfolio) ใช้ `useNavigate()` แทนการ nest `<Button>` ใน `<Link>`

### 4.6 Resume Page — สรุปการเปลี่ยนแปลงจากสเปกเดิม

| หัวข้อ | สเปกเดิม | As-Built |
| :--- | :--- | :--- |
| ข้อมูลติดต่อ | GitHub/LinkedIn | `githubUrl: https://github.com/Kiw-Nattakit`, **ลบ LinkedIn** (`linkedinUrl?: string` — ถ้าใส่ค่าจะแสดงเองอัตโนมัติ) |
| PDF | ระบุ path placeholder | ใช้ไฟล์จริง `public/Nattakit_Chotiwilaiwan_Resume.pdf` (เจ้าของวางทับแล้ว) — URL ต่อจาก `import.meta.env.BASE_URL` รองรับ subpath |
| Hero CTA | `Download Resume (PDF)` | เพิ่มปุ่ม `View Portfolio` (navigate ไป `/portfolio`) |
| Skills | Frontend, Backend, Databases, DevOps & Tools, Familiarity/Exploring | เพิ่มหมวด `Architecture` (DDD, Clean Architecture, Microservices), `API & Security` (REST API Design, GraphQL, Authentication JWT/OAuth), `Testing` (Unit Testing, Jest/Vitest, Rust cargo test), `Process & Collaboration` (Agile, Git Flow, Code Review, System Analysis, Requirement Gathering); `Databases` เพิ่ม Database Design, Indexing, Query Optimization |
| Experience | responsibilities เป็น string | `responsibilities: { text: string; tags: string[] }[]` — แสดง AntD Tag ต่อ bullet |
| Projects | 3 การ์ด + Confidential | เพิ่ม `teamSize` (CRM = `Team of 2`, HiCrew = `Team of 2`, ERP = `Solo Developer`) แสดง Tag คู่กับ Confidential |
| Certificates | Read-only + Empty State | คงเดิม + แสดง Tag จำนวน Credentials (`0 Credentials`); `certificates: []` (รอเจ้าของเพิ่ม) — Schema เดิม `{ id, title, issuer, issueDate, credentialUrl?, skills? }` |
| Languages | — | ยังไม่เพิ่ม (รอข้อมูลระดับภาษาอังกฤษจากเจ้าของ) |
| Highlight Metrics | 3 การ์ด | คงเดิม (`3+ Years Exp`, `Full-Stack & DDD`, `3 Enterprise Systems`) |

**ประเภทข้อมูลใน `src/data/resumeData.ts`:** `PersonalInfo`, `HighlightMetric`, `SkillCategory` (`isExploring?`), `ExperienceResponsibility`, `ExperienceItem`, `ProjectItem` (`teamSize?`), `EducationItem`, `CertificateItem`, `NavItem`, `ResumeData`

### 4.7 Portfolio Page (`/portfolio`) — ฟีเจอร์ใหม่ (นอกสเปกเดิม)

**ไฟล์ข้อมูล `src/data/portfolioData.ts`:**
- Types: `PortfolioProfile`, `CaseStudyChallenge`, `ArchitectureLayer`, `CaseStudy` (มี `status?: 'completed' | 'in-progress'`, `repoUrl?`, `confidential`, `challenges`, `architecture`, `architectureLayers`, `results`), `OpenSourceProject`, `PortfolioData`, `navItems`
- `profile`: eyebrow `PORTFOLIO // SELECTED WORK`, headline `I build scalable web systems with clean architecture.`, intro, focusAreas (`Enterprise Systems`, `Rust DDD APIs`, `Full-Stack Delivery`)

**Case Studies (4 รายการ):**
1. **HiCrew — Satellite Internet Service Platform** (Backend Rust DDD, Team of 2, 2023–Present, Confidential) — Problem / Approach / Challenges & Decisions / Architecture layers (Presentation→Application→Domain→Infrastructure) / Tech Stack / Results
2. **ERP Central API — Rust DDD Backend** (**In Progress**, Public, Repo: `https://github.com/Kiw-Nattakit/erp-be`, Solo, 2026–Present) — rewrite ERP modules เดิม (PHP CodeIgniter) เป็น Rust workspace 10 domain modules + common crate, Axum, SeaORM, PostgreSQL 30+ migrations, JWT + PBKDF2, OpenAPI, Docker, GitHub Actions CI; ใช้หัวข้อ **Current Progress** แทน Results
3. **Enterprise ERP System** (PHP CodeIgniter 4 / Node.js, Solo, Confidential — ตามข้อมูล Resume เดิม) — คงไว้แยกจาก `erp-be`
4. **Enterprise CRM System** (React + TypeScript + System Analysis, Team of 2, Confidential)

**Open Source (`openSource` array):** การ์ด `erp-be — Enterprise ERP Backend` (repo `https://github.com/Kiw-Nattakit/erp-be`) — highlights 6 ข้อ (workspace 10 modules, 4-layer DDD, Axum+SeaORM+PostgreSQL 30+ migrations, JWT/PBKDF2/role-based, OpenAPI+Docker, GitHub Actions CI) + tech stack + ปุ่ม View Repository / More on GitHub
> เดิมใช้ repo `Kiw-Nattakit/rust-ddd-demo` — ถูกแทนที่ด้วย `erp-be` แล้ว

**Components & UI:**
- `Hero/Hero.tsx` — Section `01 / OVERVIEW`: eyebrow, headline, intro, focus area tags, ปุ่ม `View Resume` (`/resume`) / `Email Me` / `GitHub`, quick-facts 3 การ์ดจาก `resumeData.metrics` + hero ambient glow
- `FeaturedWork/FeaturedWork.tsx` — Section `02 / FEATURED CASE STUDIES`: grid `xs=24 md=12` (2×2), การ์ดแสดง Confidential/In Progress/Team badges, subtitle, summary, tech tags, ปุ่ม `Read Case Study` + `View Repository` (ถ้ามี `repoUrl`)
- `FeaturedWork/ProjectCaseStudy.tsx` — AntD `Drawer` (width `min(720px, 100vw)`): badges, title/subtitle, meta (Role/Team/Period), ปุ่ม repo, sections: Problem / Approach / **Challenges & Decisions** (challenge → solution cards) / Architecture (visual layer diagram + bullet) / Tech Stack / Results หรือ **Current Progress** (ถ้า `status === 'in-progress'`)
- `OpenSource/OpenSource.tsx` — Section `03 / OPEN SOURCE & LABS`: การ์ด featured 2 คอลัมน์ (description + tech stack + ปุ่ม / highlights box)
- Contact ใช้ `Resume/Footer/Footer.tsx` ร่วมกัน (`id="contact"`)
- `Portfolio/Portfolio.tsx` — ประกอบทุก section + จัดการ `document.title`

### 4.8 SEO / Open Graph / JSON-LD / OG Image

- **`index.html`:** title, meta description, author, robots, theme-color `#0b0c10`, canonical `https://kiw-nattakit.github.io/nattakit-resume/`
- **Open Graph:** `og:type=profile`, `og:site_name=NATTAKIT.DEV`, `og:locale=en_US`, `og:url`, `og:title`, `og:description`, `og:image` (`https://kiw-nattakit.github.io/nattakit-resume/og-image.png`, 1200×630, type/width/height/alt)
- **Twitter Card:** `summary_large_image` + title/description/image
- **JSON-LD `Person`:** name, jobTitle, description, url, image, email (`mailto:`), telephone `+66-95-669-5752`, address (Nong Khai / Bangkok, TH), `sameAs` GitHub, `worksFor` INNOSTELLAR COMPANY LIMITED, `alumniOf` Rajabhat University Udon Thani, `knowsAbout` [React, TypeScript, Node.js, Rust, PHP, PostgreSQL, Docker, Domain-Driven Design, REST API Design]
- **OG Image:** `public/og-image.png` ขนาด 1200×630 สร้างด้วย `node scripts/generate-og-image.mjs` (Node ล้วน ใช้ `zlib` + CRC32 + custom 5×7 bitmap font; palette ตรงกับ AntD token: bg `#0b0c10`, primary `#8b5cf6`/`#a78bfa`, info `#38bdf8`, text `#f3f4f6`) — layout: `> NATTAKIT.DEV`, ชื่อ `NATTAKIT / CHOTIWILAIWAN`, role + tagline, tech chips (REACT, TYPESCRIPT, NODE.JS, RUST, POSTGRESQL, DOCKER), URL `KIW-NATTAKIT.GITHUB.IO/NATTAKIT-RESUME`, มุมกรอบ accent, radial purple glow + cyan glow + subtle grid

### 4.9 Print-ready CV (`@media print` ใน `src/styles/global.css`)

- `@page { size: A4; margin: 14mm; }`
- บังคับพื้นหลัง/ตัวอักษรขาว-ดำ (`#ffffff` / `#111827`) — เป็นข้อยกเว้นเดียวที่ใช้สีตรงใน CSS (สำหรับงานพิมพ์)
- ซ่อน `.ant-layout-header`, `.cyber-hero-glow`, `button`, `.ant-btn` (รวม Download/Copy/Back to top)
- ปิด animation/transform/opacity ของ `.cyber-reveal`; การ์ดพื้นขาว เส้นขอบ `#d1d5db` ไม่มีเงา + `break-inside: avoid`; Tag/Timeline/SVG ปรับเป็นโทนพิมพ์
- ลด gap ระหว่าง section (`gap: 20px`) และ `scroll-margin-top: 0`
- ไม่มีปุ่ม Print บนหน้าเว็บ — ใช้ `Ctrl+P` → Save as PDF

### 4.10 Deployment, GitHub Actions & Build

- **ปลายทาง deploy ปัจจุบัน: GitHub Pages** (เปลี่ยนจาก Cloudflare Pages ในสเปกเดิม) — URL: `https://kiw-nattakit.github.io/nattakit-resume/`
- **`.github/workflows/deploy.yml`:**
  - Trigger: push `main`, `workflow_dispatch`; permissions: `contents: read`, `pages: write`, `id-token: write`; concurrency group `pages`
  - Steps: `actions/checkout@v4` → `pnpm/action-setup@v4` (`version: 12`) → `actions/setup-node@v4` (`node-version: 20`, `cache: pnpm`, `cache-dependency-path: pnpm-lock.yaml`) → `pnpm install --frozen-lockfile` → `pnpm build` → `cp dist/index.html dist/404.html` (SPA fallback สำหรับ GitHub Pages) → `actions/configure-pages@v5` → `actions/upload-pages-artifact@v3` (`path: ./dist`) → job deploy: `actions/deploy-pages@v4`
- **SPA fallback อื่น:** `public/_redirects` (`/* /index.html 200`) เก็บไว้รองรับ Cloudflare Pages ถ้าต้องการย้ายไป
- **Cloudflare Pages (ถ้าใช้เพิ่ม):** Build command `pnpm build` (หรือ `npm run build`), Output `dist`
- `dist/` ประกอบด้วย `index.html`, `assets/*`, `Nattakit_Chotiwilaiwan_Resume.pdf`, `og-image.png`, `favicon.svg`, `_redirects`

### 4.11 Companion Projects / External Repos

**`rust-ddd-demo/` (ในเครื่อง, ถูก ignore ใน `.gitignore` ของ resume repo):**
- ตัวอย่าง Rust REST API 4-layer DDD (Axum 0.8, SeaORM 1, PostgreSQL, migration crate, Docker Compose, GitHub Actions CI, MIT, README)
- Domain `User/Account`: `Email` value object, `NewUser`, `UserDomainError`, `UserRepository` trait; use cases Create/Get/List/Delete; `PostgresUserRepository`; Axum handlers + `ApiError` → HTTP mapping; in-memory repo unit tests
- ตรวจแล้ว: `cargo test --all` 11 passed, `cargo clippy --all-targets --all-features -- -D warnings` ผ่าน, `cargo fmt --all -- --check` ผ่าน
- **สถานะ:** ไม่ได้ใช้ใน Portfolio แล้ว (แทนด้วย `erp-be`) และไม่ต้อง deploy — เก็บเป็น sample/learning project

**`Kiw-Nattakit/erp-be` (public repo, ใช้เป็น Open Source + Case Study):**
- Rust Cargo workspace 12 members + common; 268 ไฟล์; Axum 0.7, SeaORM 0.12, PostgreSQL 16, tokio, tower-http, JWT (`jsonwebtoken`), PBKDF2-HMAC-SHA256 (`ring`), Dockerfile + docker-compose, `openapi.yaml`, 33 SeaORM migrations, docs ภาษาไทย/อังกฤษ
- Modules: Inventory, Warehouse, SKU, Supplier, Purchase, Transfer, Service Job, Data Center, HRM, Users (4-layer DDD ต่อ module)
- ผลตรวจ ณ วันที่ตรวจ:
  - ✅ ไม่พบ secrets จริงใน repo (`.env.example` เว้น `JWT_SECRET`; docker-compose บังคับ env; demo creds `admin/admin123` เป็นของ demo ตาม README)
  - ⚠️ GitHub Actions CI fail บน `main`: (1) `clippy` fail จาก `clippy::doc_lazy_continuation` ที่ `migration/src/m20240111_000001_inventory_location_writeoff.rs:6` (Rust 1.92; แก้โดย indent บรรทัด `//!      → ...`) (2) job migrations boot API fail — workflow รัน `./target/debug/central-api` จาก `working-directory: src` แต่ workspace target อยู่ที่ repo root (`../target/debug/central-api`) (3) `.pi-subagents/` (16 ไฟล์ ~2.4 MB, AI transcripts/local paths) ควรลบออกจาก public repo (4) ไม่มี LICENSE/description/topics (5) docs อ้างถึง repo frontend `central-api-frontend` ที่ยังไม่ public
  - **การตัดสินใจของเจ้าของ:** ยังไม่แก้/ไม่ deploy ตอนนี้ (โปรเจกต์ยังทำไม่เสร็จ) — บันทึกเป็น backlog

### 4.12 Bug Fixes & Troubleshooting Log

1. **`Missing field moduleType` / `vite-react-refresh-wrapper` (Windows: `C:/Programing/Resume`)**
   - สาเหตุ: รัน Vite global (`AppData/Roaming/npm/node_modules/vite`) ปนกับ `rolldown` ของโปรเจกต์ (Vite 8/plugin-react 6)
   - แก้: ล็อก Vite `^7.3.8` + `@vitejs/plugin-react ^5.2.0` + TypeScript `~5.9.3` + `@types/node ^22` (เลิกลง Vite 8/TS 7), regenerate `pnpm-lock.yaml`, เพิ่ม `allowBuilds.esbuild: true` ใน `pnpm-workspace.yaml` (แก้ `ERR_PNPM_IGNORED_BUILDS`), แนะนำ `npm uninstall -g vite` และรันด้วย `pnpm dev` เท่านั้น
2. **Action `actions/setup-node@v4` error `Dependencies lock file is not found`**
   - สาเหตุ: workflow เดิมใช้ `cache: npm` + `npm ci` แต่ repo มีแค่ `pnpm-lock.yaml`
   - แก้: เปลี่ยน workflow เป็น `pnpm/action-setup@v4` + `cache: pnpm` + `cache-dependency-path: pnpm-lock.yaml` + `pnpm install --frozen-lockfile` + `pnpm build`; เพิ่ม `cp dist/index.html dist/404.html`; ตั้ง `basename: import.meta.env.BASE_URL` ใน router; ปุ่ม PDF ใช้ base URL
3. **Theme เฉดสีพื้นหลังไม่ตรง Spec**
   - สาเหตุ: มี `.cyber-ambient` (multi radial + grid) ครอบทั้งหน้า, การ์ดใช้ background โปร่งแสง (`withAlpha(colorBgContainer, 0.85–0.92)`) และค่า token หลายตัวต่างจาก `theme_03_antd_token_config_spec.md`
   - แก้: ลบ ambient ทั้งหน้า เหลือเฉพาะ Hero glow ตาม spec; การ์ดใช้พื้น Solid `#141622`; แก้ token ทั้งหมดให้ตรง exact values (primary `#8b5cf6`, info `#38bdf8`, warning `#f59e0b`, success `#10b981`, elevated `#1c1f30`, borderSecondary `#1e2130`, text `#f3f4f6`/`#9ca3af`/`#6b7280`, radius 8/12, fonts exact); Tag ใช้ token defaultBg/defaultColor; hover glow ตาม spec
4. **Header ไฮไลต์เมนูค้างเป็นหัวข้อก่อนหน้า / Scroll สั้นไปนิด**
   - สาเหตุ: (a) `scroll-padding-top: 88px` + `scroll-margin-top: 88px` ซ้อนกันเป็น 176px → Scroll ไปไม่ถึง; (b) ต่อมา condition `top <= 84` เป๊ะกับ smooth scroll ที่จบที่ `84.xx` px ทำให้ไม่ผ่าน; (c) Section ท้าย (`Certificates`→`#education`) เลื่อนไม่ถึง 84px
   - แก้: ใช้ `.cyber-section { scroll-margin-top: 84px }` เดียว (ลบ `scroll-padding-top`); Scroll Spy เพิ่ม tolerance 12px + `isAtBottom` → active เมนูสุดท้าย + pending lock ระหว่าง smooth scroll + recompute หลัง 900ms + `resize` listener + initial sync ผ่าน rAF
5. **`Certificates` nav ชี้ผิดหัวข้อ / `Skills` ในเมนู**
   - แก้: `Certificates` href เปลี่ยนเป็น `#education` (หัวข้อ `04 / EDUCATION & CREDENTIALS`); ลบ `Skills` ออกจาก navItems (ส่วน Technical Skills ยังอยู่ในหน้า)
6. **ปุ่มสลับ Resume/Portfolio ล้น/ทะลุ Header + `Link > Button`**
   - สาเหตุ: breakpoint `md` (768px) ทำให้ tablet ยังแสดง nav + switch เกินความกว้าง; และ `<Link><Button/></Link>` เป็นการ nest interactive element
   - แก้: ใช้ breakpoint `lg` (992px) — ต่ำกว่านั้นเป็น Hamburger/Drawer; เพิ่ม `minWidth: 0`, `flexShrink`, `overflowX: clip`, `maxWidth: 100%`; `aria-current="page"`; เปลี่ยนปุ่ม View Resume/Portfolio เป็น `useNavigate()`; ลดความสูง `.cyber-page-switch` เหลือ **30px** (`height: 30px`, padding 2px, links `height: 100%` padding `0 10px` line-height 1) ให้พอดี Header 64px
7. **Portfolio link/ repo 404 (`erp_be` → `erp-be`)**
   - แก้: ตรวจพบ repo จริงคือ `Kiw-Nattakit/erp-be` (มีขีด); อัปเดต `portfolioData.ts` Open Source + Case Study link เป็น `https://github.com/Kiw-Nattakit/erp-be` และปรับ openSource จาก `rust-ddd-demo` → `erp-be`

### 4.13 Git History (resume repo)

```text
2b3d135 resume v1
89b0769 resume v2          # workflow pnpm, router basename, Hero PDF base, nav items (Certificates→#education, ลบ Skills)
207ad7b feat: real GitHub link, expanded skills, project team sizes, SEO/OG image and print styles
6491ecd feat: add portfolio page with case studies and open-source ERP backend, improve header scroll spy
d31e952 feat(portfolio): add in-progress ERP Central API Rust DDD case study with repo link
f330b19 resume v3          # header overflow fixes (lg breakpoint, overflow guards) + Hero CTA ใช้ useNavigate
961b58b resume v3          # page switch height 30px
```

**ไฟล์ที่ยัง untracked ณ ขณะอัปเดตเอกสาร:** `public/My-Picture.jpg`, `messageImage_1797837636854.jpg`

### 4.14 Known Gaps / Backlog

- [ ] **Certificates:** `resumeData.certificates` ยังว่าง — รอเจ้าของหาใบรับรอง; UI แสดง Empty State + `0 Credentials`
- [ ] **Languages:** ยังไม่เพิ่ม (Thai = Native; ยังไม่ทราบระดับภาษาอังกฤษ — ต้องขอข้อมูลจากเจ้าของ)
- [ ] **Portfolio Case Study ตัวเลขผลลัพธ์:** ยังไม่มี metrics จริง (เช่น % เร็วขึ้น, จำนวนผู้ใช้/records) — ต้องขอข้อมูลจริงก่อนเติม
- [ ] **`public/My-Picture.jpg`:** ยังไม่ถูกนำไปแสดงใน Resume/Portfolio (เจ้าของเพิ่มไฟล์ไว้)
- [ ] **`erp-be` repo:** CI ยัง fail (clippy indent + CI binary path), `.pi-subagents/` artifacts ยังอยู่ใน public repo, ไม่มี LICENSE/description/topics, docs อ้าง frontend repo ที่ยังไม่ public — เจ้าของยังไม่ต้องการแก้/ไม่ deploy
- [ ] **`rust-ddd-demo/`:** เก็บ local ไว้ ไม่ได้ใช้ใน Portfolio และไม่ deploy
- [ ] **OG image / print:** ยังไม่มีปุ่ม Print บนหน้าเว็บ (ใช้ `Ctrl+P`); OG image ต้องรัน `node scripts/generate-og-image.mjs` ใหม่ถ้าแก้ข้อความ/แบรนด์
- [ ] **Screenshot / architecture images ใน Case Study:** ปัจจุบันใช้ข้อความ + layer diagram จาก CSS ไม่มีรูปภาพ (สามารถเพิ่ม field `image` ใน `CaseStudy` ภายหลังได้)

### 4.15 คำสั่งตรวจสอบ (Verification)

```bash
pnpm install --frozen-lockfile
pnpm lint                 # oxlint
pnpm build                # tsc -b && vite build
node scripts/generate-og-image.mjs   # สร้าง public/og-image.png ใหม่

# rust-ddd-demo (ถ้าทดสอบ)
cd rust-ddd-demo
cargo fmt --all -- --check
cargo clippy --all-targets --all-features -- -D warnings
cargo test --all
```
