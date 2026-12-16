import React from 'react';
import { Button, Divider, theme, Typography } from 'antd';
import { Mail, Phone, MapPin, ArrowUp } from 'lucide-react';
import type { PersonalInfo } from '../../../data/resumeData';
import { GitHubIcon, LinkedInIcon } from '../shared/BrandIcons/BrandIcons';

interface FooterProps {
  personal: PersonalInfo;
  brandLogoText: string;
}

const CURRENT_YEAR = new Date().getFullYear();

/**
 * Contact & Copyright — อยู่ด้านล่างสุดของ Content (ตามข้อกำหนด: ใช้ Layout เฉพาะ Header + Content)
 */
export const Footer: React.FC<FooterProps> = ({ personal, brandLogoText }) => {
  const { token } = theme.useToken();

  const handleBackToTop = (): void => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const linkStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    padding: '8px 14px',
    borderRadius: token.borderRadius,
    border: `1px solid ${token.colorBorder}`,
    background: 'transparent',
    fontFamily: token.fontFamilyCode,
    fontSize: token.fontSizeSM,
    color: token.colorTextSecondary,
    transition: 'border-color 0.2s ease, color 0.2s ease',
  };

  return (
    <footer id="contact" className="cyber-section cyber-reveal" style={{ marginTop: token.marginXXL }}>
      <Divider style={{ borderColor: token.colorBorder }} />

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: token.marginMD,
        }}
      >
        <div>
          <Typography.Title
            level={3}
            style={{
              margin: 0,
              fontFamily: token.fontFamilyCode,
              fontSize: token.fontSizeHeading4,
              letterSpacing: '0.04em',
              color: token.colorTextHeading,
            }}
          >
            LET&apos;S BUILD SOMETHING SCALABLE
          </Typography.Title>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: token.marginSM,
              marginTop: token.marginSM,
              fontFamily: token.fontFamilyCode,
              fontSize: token.fontSizeSM,
              color: token.colorTextSecondary,
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <MapPin size={14} color={token.colorPrimary} />
              {personal.location}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Phone size={14} color={token.colorPrimary} />
              {personal.phone}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Mail size={14} color={token.colorPrimary} />
              {personal.email}
            </span>
          </div>
        </div>

        <Button
          type="text"
          onClick={handleBackToTop}
          aria-label="Back to top"
          icon={<ArrowUp size={16} />}
          style={{
            border: `1px solid ${token.colorBorder}`,
            color: token.colorTextSecondary,
            fontFamily: token.fontFamilyCode,
          }}
        >
          Back to top
        </Button>
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: token.marginSM,
          marginTop: token.marginLG,
        }}
      >
        <a
          href={`mailto:${personal.email}`}
          style={linkStyle}
          className="cyber-tag"
        >
          <Mail size={14} color={token.colorPrimary} />
          Email Me
        </a>
        <a
          href={personal.githubUrl}
          target="_blank"
          rel="noreferrer noopener"
          style={linkStyle}
          className="cyber-tag"
        >
          <GitHubIcon size={14} color={token.colorPrimary} />
          GitHub
        </a>
        {personal.linkedinUrl && (
          <a
            href={personal.linkedinUrl}
            target="_blank"
            rel="noreferrer noopener"
            style={linkStyle}
            className="cyber-tag"
          >
            <LinkedInIcon size={14} color={token.colorPrimary} />
            LinkedIn
          </a>
        )}
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: token.marginXS,
          marginTop: token.marginLG,
          paddingTop: token.paddingSM,
          borderTop: `1px solid ${token.colorBorderSecondary}`,
          fontFamily: token.fontFamilyCode,
          fontSize: token.fontSizeSM,
          color: token.colorTextTertiary,
        }}
      >
        <span style={{ color: token.colorPrimary }}>{brandLogoText}</span>
        <span>
          © {CURRENT_YEAR} {personal.fullName}. All rights reserved.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
