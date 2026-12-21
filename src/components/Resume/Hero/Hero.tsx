import React, { useCallback, useRef, useState } from 'react';
import { App, Button, Card, Carousel, Col, Row, theme, Tooltip, Typography } from 'antd';
import type { CarouselRef } from 'antd/es/carousel';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Mail,
  Phone,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { PersonalInfo, ProjectItem } from '../../../data/resumeData';
import { useSectionVisibility } from '../../../hooks/useSectionVisibility';
import { withAlpha } from '../../../styles/styleUtils';
import { resolveAssetUrl } from '../../../utils/assetUrl';
import { GitHubIcon } from '../shared/BrandIcons/BrandIcons';
import ProjectSlide from './ProjectSlide';

interface HeroProps {
  personal: PersonalInfo;
  projects: ProjectItem[];
}

type CopyKey = 'email' | 'phone';

/**
 * Section 1 — Hero & Project Carousel
 * Row 2: ชื่อ + subtitle (ซ้าย) / ปุ่ม Portfolio >>> (ขวา)
 * Row 3: Social/Contact bar + ปุ่ม Download Resume (PDF)
 * Row 4: AntD Carousel โปรเจกต์จาก resumeData.projects + ปุ่มเลื่อนซ้าย–ขวา
 */
export const Hero: React.FC<HeroProps> = ({ personal, projects }) => {
  const { token } = theme.useToken();
  const { message } = App.useApp();
  const navigate = useNavigate();
  const carouselRef = useRef<CarouselRef>(null);
  const sectionRef = useSectionVisibility<HTMLElement>();
  const [copiedKey, setCopiedKey] = useState<CopyKey | null>(null);

  const handleCopy = useCallback(
    async (key: CopyKey, value: string, label: string) => {
      try {
        await navigator.clipboard.writeText(value);
        setCopiedKey(key);
        message.success(`${label} copied to clipboard`);
        window.setTimeout(
          () => setCopiedKey((current) => (current === key ? null : current)),
          1600,
        );
      } catch {
        message.error('Unable to copy. Please copy manually.');
      }
    },
    [message],
  );

  const resumePdfUrl =
    resolveAssetUrl(personal.resumePdfPath) ?? `${import.meta.env.BASE_URL}Nattakit_Chotiwilaiwan_Resume.pdf`;

  const copyButtonStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 28,
    height: 28,
    borderRadius: token.borderRadius,
    border: `1px solid ${token.colorBorder}`,
    color: token.colorTextSecondary,
    background: 'transparent',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="cyber-section cyber-section-fade"
      style={{ position: 'relative' }}
    >
      {/* Hero Background Ambient Glow — ตาม Theme 03 */}
      <div className="cyber-hero-glow" aria-hidden="true" />

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: token.marginLG,
        }}
      >
        {/* Row 2: Brand + Name + subtitle (left) / Portfolio button (right, same row) */}
        <Row
          gutter={[token.marginLG, token.marginMD]}
          align="middle"
          justify="space-between"
        >
          <Col xs={24} md={16}>
            <Typography.Text
              style={{
                display: 'inline-block',
                marginBottom: token.marginXS,
                fontFamily: token.fontFamilyCode,
                fontSize: token.fontSize,
                fontWeight: 600,
                letterSpacing: '0.04em',
                color: token.colorPrimary,
                textShadow: `0 0 18px ${withAlpha(token.colorPrimary, 0.55)}`,
              }}
            >
              {personal.brandLogoText}
            </Typography.Text>

            <Typography.Title
              level={1}
              className="cyber-hero-name"
              style={{
                margin: 0,
                fontFamily: token.fontFamily,
                fontWeight: 800,
                fontSize: 'clamp(22px, 3.9vw, 46px)',
                lineHeight: 1.08,
                letterSpacing: '-0.02em',
                color: token.colorText,
              }}
            >
              {personal.fullName.toUpperCase()}
            </Typography.Title>

            <Typography.Text
              style={{
                display: 'block',
                marginTop: token.marginXS,
                fontFamily: token.fontFamilyCode,
                fontSize: 'clamp(13px, 1.5vw, 16px)',
                letterSpacing: '0.08em',
                color: token.colorPrimary,
              }}
            >
              {personal.role}
            </Typography.Text>
          </Col>

          <Col
            xs={24}
            md={8}
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
            }}
          >
            <Button
              type="primary"
              size="large"
              onClick={() => navigate('/portfolio')}
              style={{
                fontFamily: token.fontFamilyCode,
                letterSpacing: '0.04em',
              }}
            >
              Portfolio &gt;&gt;&gt;
            </Button>
          </Col>
        </Row>

        {/* Row 3: Social / Contact bar + Download Resume */}
        <Card
          size="small"
          className="cyber-card cyber-card--static"
          style={{ borderColor: token.colorBorder }}
          styles={{ body: { padding: token.paddingSM } }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: token.marginSM,
            }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: token.marginSM,
                fontFamily: token.fontFamilyCode,
                fontSize: token.fontSizeSM,
                color: token.colorTextSecondary,
              }}
            >
              <a
                href={personal.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub Profile"
                className="cyber-tag"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '6px 10px',
                  borderRadius: token.borderRadius,
                  border: `1px solid ${token.colorBorder}`,
                  color: token.colorTextSecondary,
                }}
              >
                <GitHubIcon size={15} color={token.colorTextSecondary} />
                GitHub
              </a>

              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <Mail size={15} color={token.colorPrimary} />
                <span>{personal.email}</span>
                <Tooltip title={copiedKey === 'email' ? 'Copied!' : 'Copy Email'}>
                  <button
                    type="button"
                    aria-label="Copy email"
                    onClick={() => void handleCopy('email', personal.email, 'Email')}
                    style={{
                      ...copyButtonStyle,
                      color:
                        copiedKey === 'email' ? token.colorPrimary : token.colorTextSecondary,
                    }}
                  >
                    {copiedKey === 'email' ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                </Tooltip>
              </span>

              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <Phone size={15} color={token.colorPrimary} />
                <a
                  href={`tel:${personal.phone.replace(/[^+\d]/g, '')}`}
                  style={{ color: token.colorTextSecondary }}
                >
                  {personal.phone}
                </a>
                <Tooltip title={copiedKey === 'phone' ? 'Copied!' : 'Copy Phone'}>
                  <button
                    type="button"
                    aria-label="Copy phone number"
                    onClick={() => void handleCopy('phone', personal.phone, 'Phone')}
                    style={{
                      ...copyButtonStyle,
                      color:
                        copiedKey === 'phone' ? token.colorPrimary : token.colorTextSecondary,
                    }}
                  >
                    {copiedKey === 'phone' ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                </Tooltip>
              </span>
            </div>

            <Button
              type="primary"
              size="large"
              href={resumePdfUrl}
              target="_blank"
              rel="noreferrer noopener"
              icon={<Download size={18} />}
              style={{
                boxShadow: `0 0 16px ${withAlpha(token.colorPrimary, 0.35)}`,
              }}
            >
              Download Resume (PDF)
            </Button>
          </div>
        </Card>

        {/* Row 4: Project Carousel */}
        <div>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: token.marginSM,
              marginBottom: token.marginSM,
            }}
          >
            <Typography.Text
              style={{
                fontFamily: token.fontFamilyCode,
                fontSize: token.fontSizeSM,
                letterSpacing: '0.1em',
                color: token.colorPrimary,
              }}
            >
              &gt; KEY PROJECTS
            </Typography.Text>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: token.marginXS }}>
              <Button
                aria-label="Previous project"
                onClick={() => carouselRef.current?.prev()}
                icon={<ChevronLeft size={18} />}
                style={{
                  borderColor: token.colorBorder,
                  color: token.colorTextSecondary,
                }}
              />
              <Button
                aria-label="Next project"
                onClick={() => carouselRef.current?.next()}
                icon={<ChevronRight size={18} />}
                style={{
                  borderColor: token.colorBorder,
                  color: token.colorTextSecondary,
                }}
              />
            </div>
          </div>

          {projects.length > 0 && (
            <Carousel ref={carouselRef} dots draggable>
              {projects.map((project) => (
                <div key={project.id}>
                  <ProjectSlide project={project} />
                </div>
              ))}
            </Carousel>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
