import { theme, type ThemeConfig } from 'antd';

/**
 * Theme 03: Cyberpunk / Creative Dev — Ant Design Token Configuration
 * ค่า Token ทั้งหมดอ้างอิงจาก theme_03_antd_token_config_spec.md (Exact Values)
 *
 * ทุก Component ต้องดึงสี/ระยะห่าง/ขอบมน/ฟอนต์ผ่าน AntD Design Token
 * (ConfigProvider + theme.useToken()) เท่านั้น ห้าม Hardcode สีใน CSS/Component
 */
export const cyberpalette = {
  primary: '#8b5cf6',
  primaryHover: '#a78bfa',
  primaryActive: '#7c3aed',
  bgLayout: '#0b0c10',
  bgContainer: '#141622',
  bgElevated: '#1c1f30',
  border: '#26293d',
  borderSecondary: '#1e2130',
  text: '#f3f4f6',
  textSecondary: '#9ca3af',
  textTertiary: '#6b7280',
  success: '#10b981',
  info: '#38bdf8',
  warning: '#f59e0b',
  tagText: '#c4b5fd',
} as const;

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
    colorBgSpotlight: '#1c1f30',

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
      // Card ใช้ colorBgContainer (#141622) จาก global token โดยตรง
      // paddingLG 24 = bodyPadding ของ Card
      bodyPadding: 24,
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

/** Backward-compatible alias */
export const cyberTheme = cyberpunkThemeConfig;

export default cyberpunkThemeConfig;
