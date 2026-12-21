import React, { useCallback, useState } from 'react';
import { App, Button, Card, Col, Row, Tag, theme, Tooltip, Typography } from 'antd';
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  Download,
  Layers,
  Mail,
  MapPin,
  Phone,
  Boxes,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { HighlightMetric, MetricIconKey, PersonalInfo } from '../../../data/resumeData';
import { withAlpha } from '../../../styles/styleUtils';
import { GitHubIcon, LinkedInIcon } from '../shared/BrandIcons/BrandIcons';
import SectionHeading from '../shared/SectionHeading/SectionHeading';

interface HeroProps {
  personal: PersonalInfo;
  summary: string;
  coreTechTags: string[];
  metrics: HighlightMetric[];
}

const metricIcons: Record<MetricIconKey, React.ReactNode> = {
  experience: <Briefcase size={22} />,
  stack: <Layers size={22} />,
  systems: <Boxes size={22} />,
};

type CopyKey = 'location' | 'phone' | 'email';

export const Hero: React.FC<HeroProps> = ({ personal, summary, coreTechTags, metrics }) => {
  const { token } = theme.useToken();
  const { message } = App.useApp();
  const navigate = useNavigate();
  const [copiedKey, setCopiedKey] = useState<CopyKey | null>(null);

  const handleCopy = useCallback(
    async (key: CopyKey, value: string) => {
      try {
        await navigator.clipboard.writeText(value);
        setCopiedKey(key);
        message.success('Copied to clipboard');
        window.setTimeout(() => setCopiedKey((current) => (current === key ? null : current)), 1600);
      } catch {
        message.error('Unable to copy. Please copy manually.');
      }
    },
    [message],
  );

  const contactItems: Array<{ key: CopyKey; icon: React.ReactNode; label: string; value: string }> = [
    { key: 'location', icon: <MapPin size={16} />, label: 'Location', value: personal.location },
    { key: 'phone', icon: <Phone size={16} />, label: 'Phone', value: personal.phone },
    { key: 'email', icon: <Mail size={16} />, label: 'Email', value: personal.email },
  ];

  // รองรับการ deploy ทั้งที่ root (Cloudflare Pages) และ subpath (GitHub Pages)
  const resumePdfUrl = `${import.meta.env.BASE_URL}${personal.resumePdfPath.replace(/^\//, '')}`;

  const iconButtonStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 32,
    height: 32,
    borderRadius: token.borderRadius,
    border: `1px solid ${token.colorBorder}`,
    color: token.colorTextSecondary,
    background: 'transparent',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  };

  return (
    <section
      id="about"
      className="cyber-section cyber-reveal"
      style={{ position: 'relative' }}
    >
      {/* Hero Background Ambient Glow — radial-gradient(circle at 70% 20%, rgba(139,92,246,0.15), transparent 60%) */}
      <div className="cyber-hero-glow" aria-hidden="true" />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <SectionHeading index="01" title="ABOUT ME" />

        {/* Name + Role */}
        <div style={{ marginBottom: token.marginLG }}>
          <Typography.Title
            level={1}
            style={{
              margin: 0,
              fontFamily: token.fontFamily,
              fontWeight: 800,
              fontSize: 'clamp(32px, 6vw, 62px)',
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
              color: token.colorText,
            }}
          >
            {personal.fullName}
          </Typography.Title>

          <Typography.Text
            style={{
              display: 'block',
              marginTop: token.marginSM,
              fontFamily: token.fontFamilyCode,
              fontSize: 'clamp(12px, 1.6vw, 15px)',
              letterSpacing: '0.08em',
              color: token.colorPrimary,
            }}
          >
            {personal.role.toUpperCase()}
            <span style={{ color: token.colorTextTertiary }}> // </span>
            <span style={{ color: token.colorTextSecondary }}>
              {personal.tagline.toUpperCase()}
            </span>
            <span className="cyber-cursor" style={{ color: token.colorPrimary }}>
              _
            </span>
          </Typography.Text>
        </div>

        {/* Contact bar */}
        <Card
          size="small"
          className="cyber-card cyber-card--static"
          style={{
            marginBottom: token.marginLG,
            borderColor: token.colorBorder,
          }}
          styles={{ body: { padding: token.paddingSM } }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: token.marginSM,
              justifyContent: 'space-between',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: token.marginSM,
              }}
            >
              {contactItems.map((item) => (
                <div
                  key={item.key}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    fontFamily: token.fontFamilyCode,
                    fontSize: token.fontSizeSM,
                    color: token.colorTextSecondary,
                  }}
                >
                  <span style={{ color: token.colorPrimary, display: 'inline-flex' }}>
                    {item.icon}
                  </span>
                  <span>{item.value}</span>
                  <Tooltip title={copiedKey === item.key ? 'Copied!' : `Copy ${item.label}`}>
                    <button
                      type="button"
                      aria-label={`Copy ${item.label}`}
                      onClick={() => void handleCopy(item.key, item.value)}
                      style={{
                        ...iconButtonStyle,
                        width: 28,
                        height: 28,
                        color:
                          copiedKey === item.key ? token.colorPrimary : token.colorTextSecondary,
                      }}
                    >
                      {copiedKey === item.key ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                  </Tooltip>
                </div>
              ))}
            </div>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: token.marginXS }}>
              <Tooltip title="GitHub">
                <a
                  href={personal.githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub Profile"
                  style={iconButtonStyle}
                >
                  <GitHubIcon size={16} color={token.colorTextSecondary} />
                </a>
              </Tooltip>
              {personal.linkedinUrl && (
                <Tooltip title="LinkedIn">
                  <a
                    href={personal.linkedinUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="LinkedIn Profile"
                    style={iconButtonStyle}
                  >
                    <LinkedInIcon size={16} color={token.colorTextSecondary} />
                  </a>
                </Tooltip>
              )}
            </div>
          </div>
        </Card>

        {/* Summary + Highlights */}
        <Row gutter={[token.marginLG, token.marginLG]} align="stretch">
          <Col xs={24} lg={14}>
            <Card
              className="cyber-card cyber-card--featured"
              style={{ height: '100%' }}
            >
              <Typography.Text
                style={{
                  display: 'block',
                  fontFamily: token.fontFamilyCode,
                  fontSize: token.fontSizeSM,
                  letterSpacing: '0.08em',
                  color: token.colorPrimary,
                  marginBottom: token.marginSM,
                }}
              >
                &gt; PROFESSIONAL SUMMARY
              </Typography.Text>

              <Typography.Paragraph
                style={{
                  marginBottom: token.marginMD,
                  color: token.colorTextSecondary,
                  fontSize: token.fontSize,
                }}
              >
                {summary}
              </Typography.Paragraph>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: token.marginXS,
                  marginBottom: token.marginLG,
                }}
              >
                {coreTechTags.map((tech) => (
                  <Tag
                    key={tech}
                    className="cyber-tag"
                    style={{
                      fontFamily: token.fontFamilyCode,
                      fontSize: token.fontSizeSM,
                      padding: '2px 10px',
                      borderRadius: token.borderRadius,
                      marginInlineEnd: 0,
                    }}
                  >
                    {tech}
                  </Tag>
                ))}
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: token.marginSM,
                }}
              >
                <Button
                  type="primary"
                  size="large"
                  href={resumePdfUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  icon={<Download size={18} />}
                >
                  Download Resume (PDF)
                </Button>

                <Button
                  size="large"
                  icon={<ArrowUpRight size={18} />}
                  onClick={() => navigate('/portfolio')}
                >
                  View Portfolio
                </Button>
              </div>
            </Card>
          </Col>

          <Col xs={24} lg={10}>
            <Row gutter={[token.marginMD, token.marginMD]}>
              {metrics.map((metric) => (
                <Col xs={24} key={metric.label}>
                  <Card className="cyber-card" styles={{ body: { padding: token.paddingMD } }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: token.marginMD }}>
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: 48,
                          height: 48,
                          flexShrink: 0,
                          borderRadius: token.borderRadiusLG,
                          color: token.colorPrimary,
                          background: withAlpha(token.colorPrimary, 0.12),
                          border: `1px solid ${withAlpha(token.colorPrimary, 0.35)}`,
                        }}
                      >
                        {metricIcons[metric.icon]}
                      </div>
                      <div>
                        <Typography.Text
                          strong
                          style={{
                            display: 'block',
                            fontFamily: token.fontFamilyCode,
                            fontSize: token.fontSizeLG,
                            color: token.colorTextHeading,
                          }}
                        >
                          {metric.label}
                        </Typography.Text>
                        <Typography.Text
                          style={{
                            display: 'block',
                            fontSize: token.fontSizeSM,
                            color: token.colorTextSecondary,
                          }}
                        >
                          {metric.description}
                        </Typography.Text>
                      </div>
                    </div>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </div>
    </section>
  );
};

export default Hero;
