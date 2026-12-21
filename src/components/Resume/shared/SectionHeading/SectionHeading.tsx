import React from 'react';
import { theme, Typography } from 'antd';

interface SectionHeadingProps {
  /** ไม่บังคับ: ถ้าระบุจะแสดงเป็น `01 / SECTION TITLE` */
  index?: string;
  title: string;
}

/**
 * หัวข้อ Section รูปแบบ `01 / SECTION TITLE` (Monospace + Neon Index)
 * ถ้าไม่ส่ง index จะแสดงเฉพาะชื่อหัวข้อ (ใช้กับ Resume layout ใหม่)
 * สีและระยะห่างทั้งหมดมาจาก AntD Design Token
 */
export const SectionHeading: React.FC<SectionHeadingProps> = ({ index, title }) => {
  const { token } = theme.useToken();

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: token.marginSM,
        marginBottom: token.marginLG,
        flexWrap: 'wrap',
      }}
    >
      {index && (
        <Typography.Text
          style={{
            fontFamily: token.fontFamilyCode,
            fontSize: token.fontSizeLG,
            fontWeight: 700,
            color: token.colorPrimary,
            letterSpacing: '0.08em',
          }}
        >
          {index} /
        </Typography.Text>
      )}
      <Typography.Title
        level={2}
        style={{
          margin: 0,
          fontFamily: token.fontFamilyCode,
          fontSize: 'clamp(20px, 2.4vw, 28px)',
          letterSpacing: '0.06em',
          color: token.colorTextHeading,
        }}
      >
        {title}
      </Typography.Title>
      <span
        aria-hidden
        style={{
          flex: 1,
          minWidth: 48,
          height: 1,
          background: `linear-gradient(90deg, ${token.colorPrimary}, transparent)`,
        }}
      />
    </div>
  );
};

export default SectionHeading;
