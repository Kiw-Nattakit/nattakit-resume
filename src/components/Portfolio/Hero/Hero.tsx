import React from 'react';
import { Button, Card, Col, Row, Tag, theme, Typography } from 'antd';
import { ArrowUpRight, Boxes, Briefcase, Layers, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import resumeData from '../../../data/resumeData';
import portfolioData from '../../../data/portfolioData';
import type { MetricIconKey } from '../../../data/resumeData';
import { withAlpha } from '../../../styles/styleUtils';
import { GitHubIcon } from '../../Resume/shared/BrandIcons/BrandIcons';
import SectionHeading from '../../Resume/shared/SectionHeading/SectionHeading';

const metricIcons: Record<MetricIconKey, React.ReactNode> = {
  experience: <Briefcase size={20} />,
  stack: <Layers size={20} />,
  systems: <Boxes size={20} />,
};

export const Hero: React.FC = () => {
  const { token } = theme.useToken();
  const navigate = useNavigate();
  const { personal, metrics } = resumeData;
  const { profile } = portfolioData;

  return (
    <section id="overview" className="cyber-section cyber-reveal" style={{ position: 'relative' }}>
      <div className="cyber-hero-glow" aria-hidden="true" />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <SectionHeading index="01" title="OVERVIEW" />

        <Typography.Text
          style={{
            display: 'block',
            fontFamily: token.fontFamilyCode,
            fontSize: token.fontSizeSM,
            letterSpacing: '0.1em',
            color: token.colorPrimary,
            marginBottom: token.marginSM,
          }}
        >
          {profile.eyebrow}
        </Typography.Text>

        <Typography.Title
          level={1}
          style={{
            margin: 0,
            maxWidth: 900,
            fontFamily: token.fontFamily,
            fontWeight: 800,
            fontSize: 'clamp(30px, 5vw, 54px)',
            lineHeight: 1.12,
            letterSpacing: '-0.02em',
            color: token.colorText,
          }}
        >
          {profile.headline}
        </Typography.Title>

        <Typography.Paragraph
          style={{
            maxWidth: 780,
            marginTop: token.marginMD,
            marginBottom: token.marginMD,
            fontSize: token.fontSizeLG,
            color: token.colorTextSecondary,
          }}
        >
          {profile.intro}
        </Typography.Paragraph>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: token.marginXS,
            marginBottom: token.marginLG,
          }}
        >
          {profile.focusAreas.map((area) => (
            <Tag
              key={area}
              className="cyber-tag"
              style={{
                fontFamily: token.fontFamilyCode,
                fontSize: token.fontSizeSM,
                padding: '2px 10px',
                borderRadius: token.borderRadius,
                marginInlineEnd: 0,
              }}
            >
              {area}
            </Tag>
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: token.marginSM,
            marginBottom: token.marginXL,
          }}
        >
          <Button
            type="primary"
            size="large"
            icon={<ArrowUpRight size={18} />}
            onClick={() => navigate('/resume')}
          >
            View Resume
          </Button>

          <Button
            size="large"
            href={`mailto:${personal.email}`}
            icon={<Mail size={18} />}
          >
            Email Me
          </Button>

          <Button
            size="large"
            href={personal.githubUrl}
            target="_blank"
            rel="noreferrer noopener"
            icon={<GitHubIcon size={16} color={token.colorText} />}
          >
            GitHub
          </Button>
        </div>

        {/* Quick facts */}
        <Row gutter={[token.marginMD, token.marginMD]}>
          {metrics.map((metric) => (
            <Col xs={24} md={8} key={metric.label}>
              <Card
                className="cyber-card"
                style={{ height: '100%' }}
                styles={{ body: { padding: token.paddingMD } }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: token.marginMD }}>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 44,
                      height: 44,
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
                        fontSize: token.fontSize,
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
      </div>
    </section>
  );
};

export default Hero;
