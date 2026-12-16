# Theme 03: Cyberpunk / Creative Dev — Ant Design Token Configuration

เอกสารนี้ระบุค่า Design Tokens ทั้งหมดสำหรับ **Theme 03 (Cyberpunk / Creative Dev)** เพื่อใช้กำหนดค่าให้กับ `ConfigProvider` ของ Ant Design (v5+) ออกแบบมาเพื่อให้ AI Agent อ่านและนำไป Implement ได้ทันทีโดยไม่ต้องคาดเดาค่าสีหรือสไตล์เอง

---

## 1. ภาพรวมสไตล์ (Visual Identity & Mood)

* **Concept:** Dark Mode โทนเข้มอมม่วง-น้ำเงินลึก (Deep Void) ตัดกับสีม่วงนีออน (Vibrant Purple) และเส้นขอบที่คมชัด ให้ความรู้สึกเหมือน Modern Developer Terminal ผสมผสานกับ Cyberpunk UI
* **Base Algorithm:** `theme.darkAlgorithm` (บังคับใช้ Dark Mode เป็นค่าเริ่มต้น)
* **Typography Pairing:**
  * **UI & Body Text:** `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`
  * **Code, Tags, Badges, Logo (`> NATTAKIT.DEV`) & Section Numbers (`01 /`):** `'JetBrains Mono', 'Fira Code', monospace`

---

## 2. ตารางค่า Ant Design Tokens (Exact Values)

### A. Global Seed & Map Tokens (`token`)

| Token Key | Value | คำอธิบายและการใช้งาน |
| :--- | :--- | :--- |
| `colorPrimary` | `#8b5cf6` | สีม่วงหลัก (Vibrant Violet) ใช้กับปุ่มหลัก, Active Menu, Timeline Dot และ Highlight |
| `colorPrimaryHover` | `#a78bfa` | สีม่วงสว่างขึ้นเมื่อ Hover ปุ่มหรือลิงก์ |
| `colorPrimaryActive` | `#7c3aed` | สีม่วงเข้มขึ้นเมื่อกดคลิก (Active state) |
| `colorBgLayout` | `#0b0c10` | สีพื้นหลังหลักของหน้าเว็บทั้งหมด (Deep Void Black) |
| `colorBgContainer` | `#141622` | สีพื้นหลังของการ์ด (Card), กล่องข้อมูล, Drawer และ Modal |
| `colorBgElevated` | `#1c1f30` | สีพื้นหลังของ Dropdown, Tooltip, Popover และการ์ดซ้อนชั้น |
| `colorBorder` | `#26293d` | สีเส้นขอบหลักของการ์ดและเส้นแบ่ง (Divider) |
| `colorBorderSecondary` | `#1e2130` | สีเส้นขอบรองหรือเส้นแบ่งภายในการ์ด |
| `colorText` | `#f3f4f6` | สีข้อความหลัก (Off-white) อ่านง่าย ไม่แสบตาบนพื้นดำ |
| `colorTextSecondary` | `#9ca3af` | สีข้อความรอง, คำอธิบายรายละเอียด, วันที่, สถานที่ |
| `colorTextTertiary` | `#6b7280` | สีข้อความจาง, Placeholder, Empty State text |
| `colorSuccess` | `#10b981` | สีเขียว Emerald สำหรับสถานะหรือ Badge เชิงบวก |
| `colorInfo` | `#38bdf8` | สีฟ้า Cyan สำหรับข้อมูลเสริมหรือลิงก์อ้างอิง |
| `colorWarning` | `#f59e0b` | สีส้ม Amber สำหรับป้ายกำกับ `Confidential` หรือแจ้งเตือน |
| `borderRadius` | `8` | ความโค้งมนมาตรฐานของปุ่ม Input และ Tag (`8px`) |
| `borderRadiusLG` | `12` | ความโค้งมนของการ์ดและกล่อง Container ใหญ่ (`12px`) |
| `fontFamily` | `'Inter', -apple-system, BlinkMacSystemFont, sans-serif` | ฟอนต์หลักของทั้งระบบ |
| `fontFamilyCode` | `'JetBrains Mono', 'Fira Code', monospace` | ฟอนต์สำหรับส่วนที่เป็น Code / Tag / Monospace |
| `fontSize` | `15` | ขนาดตัวอักษรพื้นฐาน (`15px`) เพื่อให้อ่านเนื้อหา Resume ได้ชัดเจน |
| `wireframe` | `false` | ปิดโหมด Wireframe เพื่อให้ได้สไตล์ Modern Flat + Subtle Border |

### B. Component-Specific Tokens (`components`)

| Component | Token Key | Value | หมายเหตุ |
| :--- | :--- | :--- | :--- |
| **Layout** | `headerBg` | `rgba(11, 12, 16, 0.85)` | พื้นหลัง Header แบบกึ่งโปร่งใส (ใช้คู่กับ `backdropFilter: 'blur(12px)'`) |
| **Layout** | `headerHeight` | `64` | ความสูงของ Sticky Header (`64px`) |
| **Layout** | `headerPadding` | `'0 24px'` | ระยะห่างซ้าย-ขวาของ Header |
| **Menu** | `darkItemBg` | `'transparent'` | พื้นหลังเมนูโปร่งใสเพื่อกลืนไปกับ Header |
| **Menu** | `darkItemSelectedBg` | `'rgba(139, 92, 246, 0.15)'` | พื้นหลังเมนูที่ถูกเลือกเป็นสีม่วงโปร่งแสง |
| **Menu** | `darkItemSelectedColor` | `'#a78bfa'` | สีตัวอักษรเมนูที่ถูกเลือก |
| **Card** | `colorBgContainer` | `'#141622'` | สีพื้นหลังการ์ด |
| **Card** | `paddingLG` | `24` | ระยะห่างภายในของการ์ดขนาดใหญ่ (`24px`) |
| **Tag** | `defaultBg` | `'rgba(139, 92, 246, 0.12)'` | พื้นหลัง Tag เทคโนโลยีเป็นสีม่วงจางๆ |
| **Tag** | `defaultColor` | `'#c4b5fd'` | สีตัวอักษรใน Tag เป็นสีม่วงอ่อน |
| **Button** | `primaryShadow` | `'0 0 16px rgba(139, 92, 246, 0.4)'` | เงาเรืองแสงสีม่วง (Neon Glow) สำหรับปุ่ม Primary |
| **Timeline** | `tailColor` | `'#26293d'` | สีเส้นเชื่อมของ Timeline |
| **Timeline** | `dotBg` | `'#0b0c10'` | สีพื้นหลังจุดของ Timeline |

---

## 3. Custom Visual Effects (Glow & Gradient Rules)

เนื่องจาก AntD Token จัดการสีพื้นหลังและเส้นขอบแบบ Solid เป็นหลัก ให้ AI Agent เพิ่มสไตล์เสริมเหล่านี้ผ่าน `style` หรือ CSS-in-JS โดยอ้างอิงค่าสีจาก Token ด้านบน:

1. **Card Hover Glow Effect:**
   * ปกติ: `border: 1px solid #26293d`
   * เมื่อ Hover: เปลี่ยน `borderColor` เป็น `#8b5cf6` และเพิ่ม `boxShadow: '0 0 20px rgba(139, 92, 246, 0.18)'` พร้อม `transition: 'all 0.3s ease'`
2. **Hero Background Ambient Glow:**
   * ใส่ Radial Gradient จางๆ ด้านหลังชื่อและตำแหน่งใน Section 01:
     `background: 'radial-gradient(circle at 70% 20%, rgba(139, 92, 246, 0.15) 0%, rgba(11, 12, 16, 0) 60%)'`
3. **Hero Featured Card Border:**
   * การ์ด Professional Summary ใน Section 01 ให้ใช้เส้นขอบสีม่วง `1px solid rgba(139, 92, 246, 0.5)` และเงา `0 0 24px rgba(139, 92, 246, 0.12)` เพื่อดึงสายตา

---

## 4. โค้ดพร้อมใช้งานสำหรับ AI Agent (`src/theme/themeConfig.ts`)

```typescript
import { theme, ThemeConfig } from 'antd';

export const cyberpunkThemeConfig: ThemeConfig = {
  algorithm: theme.darkAlgorithm,
  token: {
    // Brand & Accent Colors
    colorPrimary: '#8b5cf6',
    colorPrimaryHover: '#a78bfa',
    colorPrimaryActive: '#7c3aed',

    // Background Colors
    colorBgLayout: '#0b0c10',
    colorBgContainer: '#141622',
    colorBgElevated: '#1c1f30',

    // Border Colors
    colorBorder: '#26293d',
    colorBorderSecondary: '#1e2130',

    // Text Colors
    colorText: '#f3f4f6',
    colorTextSecondary: '#9ca3af',
    colorTextTertiary: '#6b7280',

    // Semantic Colors
    colorSuccess: '#10b981',
    colorInfo: '#38bdf8',
    colorWarning: '#f59e0b',

    // Shape & Typography
    borderRadius: 8,
    borderRadiusLG: 12,
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    fontFamilyCode: "'JetBrains Mono', 'Fira Code', monospace",
    fontSize: 15,
    wireframe: false,
  },
  components: {
    Layout: {
      headerBg: 'rgba(11, 12, 16, 0.85)',
      headerHeight: 64,
      headerPadding: '0 24px',
    },
    Menu: {
      darkItemBg: 'transparent',
      darkItemSelectedBg: 'rgba(139, 92, 246, 0.15)',
      darkItemSelectedColor: '#a78bfa',
      darkItemHoverColor: '#c4b5fd',
    },
    Card: {
      colorBgContainer: '#141622',
      paddingLG: 24,
    },
    Tag: {
      defaultBg: 'rgba(139, 92, 246, 0.12)',
      defaultColor: '#c4b5fd',
    },
    Button: {
      primaryShadow: '0 0 16px rgba(139, 92, 246, 0.4)',
    },
    Timeline: {
      tailColor: '#26293d',
      dotBg: '#0b0c10',
    },
  },
};
```

---

## 5. คำสั่งสำหรับ AI Agent ในการนำไฟล์นี้ไปใช้

> **Agent Instruction:**
> 1. นำเข้า `cyberpunkThemeConfig` จาก `src/theme/themeConfig.ts` ไปครอบ Root Component ด้วย `<ConfigProvider theme={cyberpunkThemeConfig}>`
> 2. ภายใน Component ย่อยทุกตัว ให้เรียกใช้ `const { token } = theme.useToken();` เพื่อดึงค่าสี (`token.colorPrimary`, `token.colorBgContainer`, `token.colorBorder` ฯลฯ) และระยะห่างมาใช้แทนการ Hardcode สีใน CSS
> 3. โหลด Google Fonts (`Inter` และ `JetBrains Mono`) ในไฟล์ `index.html` เพื่อให้แสดงผล Typography ตรงตาม Spec