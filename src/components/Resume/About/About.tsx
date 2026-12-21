import React from 'react';
import { Card, Col, Row, Tag, theme, Typography } from 'antd';
import type { PersonalInfo, SkillCategory } from '../../../data/resumeData';
import { useSectionVisibility } from '../../../hooks/useSectionVisibility';
import { withAlpha } from '../../../styles/styleUtils';
import { resolveAssetUrl } from '../../../utils/assetUrl';
import SectionHeading from '../shared/SectionHeading/SectionHeading';

interface AboutProps {
  personal: PersonalInfo;
  summary: string;
  skills: SkillCategory[];
}

/**
 * Section 2 — ABOUT ME
 * ซ้าย: การ์ด 2 ใบเรียงซ้อน (Professional Summary / Technical Skills)
 * ขวา: รูปโปรไฟล์เต็มกรอบ สูงเท่าฝั่งซ้าย
 */
export const About: React.FC<AboutProps> = ({ personal, summary, skills }) => {
  const { token } = theme.useToken();
  const sectionRef = useSectionVisibility<HTMLElement>();
  const pictureUrl = resolveAssetUrl('My-Picture.jpg');

  const cardLabelStyle: React.CSSProperties = {
    display: 'block',
    marginBottom: token.marginSM,
    fontFamily: token.fontFamilyCode,
    fontSize: token.fontSizeSM,
    letterSpacing: '0.08em',
    color: token.colorPrimary,
  };

  return (
    <section ref={sectionRef} id="about" className="cyber-section cyber-section-fade">
      <SectionHeading title="ABOUT ME" />

      <Row gutter={[token.marginLG, token.marginLG]} align="stretch">
        {/* Left: 3 stacked cards */}
        <Col xs={24} lg={14} style={{ display: 'flex' }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: token.marginMD,
              width: '100%',
            }}
          >
            {/* 1) Professional Summary */}
            <Card
              className="cyber-card cyber-card--featured"
              styles={{ body: { padding: token.paddingLG } }}
            >
              <Typography.Text style={cardLabelStyle}>
                &gt; PROFESSIONAL SUMMARY
              </Typography.Text>
              <Typography.Paragraph
                style={{
                  margin: 0,
                  color: token.colorTextSecondary,
                  fontSize: token.fontSize,
                }}
              >
                {summary}
              </Typography.Paragraph>
            </Card>

            {/* 2) Technical Skills */}
            <Card
              className="cyber-card"
              styles={{ body: { padding: token.paddingLG } }}
            >
              <Typography.Text style={cardLabelStyle}>
                &gt; TECHNICAL SKILLS
              </Typography.Text>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {skills.map((group, index) => {
                  const accent = group.isExploring ? token.colorInfo : token.colorPrimary;

                  return (
                    <div
                      key={group.category}
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'flex-start',
                        gap: token.marginXS,
                        paddingBlock: token.paddingXS,
                        borderTop:
                          index === 0 ? 'none' : `1px solid ${token.colorBorderSecondary}`,
                      }}
                    >
                      <Typography.Text
                        strong
                        style={{
                          width: 175,
                          flexShrink: 0,
                          paddingTop: 3,
                          fontFamily: token.fontFamilyCode,
                          fontSize: token.fontSizeSM,
                          letterSpacing: '0.05em',
                          textTransform: 'uppercase',
                          color: accent,
                        }}
                      >
                        {group.category}
                      </Typography.Text>

                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: token.marginXXS,
                          flex: 1,
                          minWidth: 0,
                        }}
                      >
                        {group.skills.map((skill) => (
                          <Tag
                            key={`${group.category}-${skill}`}
                            className="cyber-tag"
                            style={{
                              fontFamily: token.fontFamilyCode,
                              fontSize: token.fontSizeSM,
                              padding: '1px 8px',
                              borderRadius: token.borderRadius,
                              marginInlineEnd: 0,
                            }}
                          >
                            {skill}
                          </Tag>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>
        </Col>

        {/* Right: profile picture filling the column height */}
        <Col xs={24} lg={10} style={{ display: 'flex' }}>
          <div
            style={{
              position: 'relative',
              width: '100%',
              flex: 1,
              minHeight: 360,
              borderRadius: token.borderRadiusLG,
              overflow: 'hidden',
              border: `1px solid ${withAlpha(token.colorPrimary, 0.5)}`,
              boxShadow: `0 0 24px ${withAlpha(token.colorPrimary, 0.12)}`,
              background: token.colorBgContainer,
            }}
          >
            {pictureUrl && (
              <img
                src={pictureUrl}
                alt={personal.fullName}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            )}
          </div>
        </Col>
      </Row>
    </section>
  );
};

export default About;
