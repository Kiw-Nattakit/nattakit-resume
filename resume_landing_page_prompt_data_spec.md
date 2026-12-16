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