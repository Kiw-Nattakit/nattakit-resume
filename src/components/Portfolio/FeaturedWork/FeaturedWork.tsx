import React, { useState } from 'react';
import { Button, Card, Col, Row, Tag, theme, Typography } from 'antd';
import { ArrowUpRight, Clock, ExternalLink, Lock, Users } from 'lucide-react';
import portfolioData from '../../../data/portfolioData';
import type { CaseStudy } from '../../../data/portfolioData';
import { withAlpha } from '../../../styles/styleUtils';
import SectionHeading from '../../Resume/shared/SectionHeading/SectionHeading';
import ProjectCaseStudy from './ProjectCaseStudy';

export const FeaturedWork: React.FC = () => {
  const { token } = theme.useToken();
  const { caseStudies } = portfolioData;
  const [selected, setSelected] = useState<CaseStudy | null>(null);

  return (
    <section id="work" className="cyber-section cyber-reveal">
      <SectionHeading index="02" title="FEATURED CASE STUDIES" />

      <Row gutter={[token.marginMD, token.marginMD]} align="stretch">
        {caseStudies.map((caseStudy) => (
          <Col xs={24} md={12} key={caseStudy.id}>
            <Card className="cyber-card" style={{ height: '100%' }}>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: token.marginXXS,
                  marginBottom: token.marginSM,
                }}
              >
                {caseStudy.confidential && (
                  <Tag
                    icon={<Lock size={12} style={{ marginRight: 4, verticalAlign: '-2px' }} />}
                    style={{
                      fontFamily: token.fontFamilyCode,
                      fontSize: token.fontSizeSM,
                      color: token.colorWarning,
                      background: withAlpha(token.colorWarning, 0.12),
                      borderColor: withAlpha(token.colorWarning, 0.35),
                      borderRadius: token.borderRadius,
                      marginInlineEnd: 0,
                    }}
                  >
                    Confidential / Enterprise
                  </Tag>
                )}

                {caseStudy.status === 'in-progress' && (
                  <Tag
                    icon={<Clock size={12} style={{ marginRight: 4, verticalAlign: '-2px' }} />}
                    style={{
                      fontFamily: token.fontFamilyCode,
                      fontSize: token.fontSizeSM,
                      color: token.colorInfo,
                      background: withAlpha(token.colorInfo, 0.12),
                      borderColor: withAlpha(token.colorInfo, 0.35),
                      borderRadius: token.borderRadius,
                      marginInlineEnd: 0,
                    }}
                  >
                    In Progress
                  </Tag>
                )}

                <Tag
                  icon={<Users size={12} style={{ marginRight: 4, verticalAlign: '-2px' }} />}
                  style={{
                    fontFamily: token.fontFamilyCode,
                    fontSize: token.fontSizeSM,
                    color: token.colorInfo,
                    background: withAlpha(token.colorInfo, 0.12),
                    borderColor: withAlpha(token.colorInfo, 0.35),
                    borderRadius: token.borderRadius,
                    marginInlineEnd: 0,
                  }}
                >
                  {caseStudy.teamSize}
                </Tag>
              </div>

              <Typography.Title
                level={4}
                style={{
                  marginTop: 0,
                  marginBottom: token.marginXXS,
                  fontSize: token.fontSizeHeading5,
                  color: token.colorTextHeading,
                }}
              >
                {caseStudy.title}
              </Typography.Title>

              <Typography.Text
                style={{
                  display: 'block',
                  marginBottom: token.marginSM,
                  fontFamily: token.fontFamilyCode,
                  fontSize: token.fontSizeSM,
                  color: token.colorPrimary,
                }}
              >
                {caseStudy.subtitle}
              </Typography.Text>

              <Typography.Paragraph
                style={{
                  color: token.colorTextSecondary,
                  fontSize: token.fontSizeSM,
                  marginBottom: token.marginMD,
                }}
              >
                {caseStudy.summary}
              </Typography.Paragraph>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: token.marginXXS,
                  marginBottom: token.marginMD,
                }}
              >
                {caseStudy.techStack.map((tech) => (
                  <Tag
                    key={`${caseStudy.id}-${tech}`}
                    className="cyber-tag"
                    style={{
                      fontFamily: token.fontFamilyCode,
                      fontSize: token.fontSizeSM,
                      padding: '2px 8px',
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
                  alignItems: 'center',
                  gap: token.marginSM,
                }}
              >
                <Button
                  type="link"
                  size="large"
                  onClick={() => setSelected(caseStudy)}
                  icon={<ArrowUpRight size={16} />}
                  iconPosition="end"
                  style={{ paddingInline: 0 }}
                >
                  Read Case Study
                </Button>

                {caseStudy.repoUrl && (
                  <Button
                    type="link"
                    size="large"
                    href={caseStudy.repoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    icon={<ExternalLink size={14} />}
                    style={{ paddingInline: 0 }}
                  >
                    View Repository
                  </Button>
                )}
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <ProjectCaseStudy
        caseStudy={selected}
        open={selected !== null}
        onClose={() => setSelected(null)}
      />
    </section>
  );
};

export default FeaturedWork;
