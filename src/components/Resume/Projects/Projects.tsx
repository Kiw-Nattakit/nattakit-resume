import React from 'react';
import { Card, Col, Row, Tag, theme, Typography } from 'antd';
import { Lock, Users } from 'lucide-react';
import type { ProjectItem } from '../../../data/resumeData';
import { withAlpha } from '../../../styles/styleUtils';
import SectionHeading from '../shared/SectionHeading/SectionHeading';

interface ProjectsProps {
  projects: ProjectItem[];
}

export const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  const { token } = theme.useToken();

  return (
    <section id="projects" className="cyber-section cyber-reveal">
      <SectionHeading index="03" title="KEY PROJECTS & TECH STACK" />

      <Row gutter={[token.marginMD, token.marginMD]} align="stretch">
        {projects.map((project) => (
          <Col xs={24} md={12} xl={8} key={project.id}>
            <Card className="cyber-card" style={{ height: '100%' }}>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: token.marginXS,
                  marginBottom: token.marginSM,
                }}
              >
                <Typography.Title
                  level={4}
                  style={{
                    margin: 0,
                    fontSize: token.fontSizeHeading5,
                    color: token.colorTextHeading,
                  }}
                >
                  {project.name}
                </Typography.Title>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: token.marginXXS,
                  }}
                >
                  {project.isConfidential && (
                    <Tag
                      className="cyber-tag"
                      icon={<Lock size={12} style={{ marginRight: 4, verticalAlign: '-2px' }} />}
                      style={{
                        fontFamily: token.fontFamilyCode,
                        fontSize: token.fontSizeSM,
                        color: token.colorWarning,
                        background: withAlpha(token.colorWarning, 0.12),
                        borderColor: withAlpha(token.colorWarning, 0.35),
                        borderRadius: token.borderRadius,
                        marginInlineEnd: 0,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      Confidential / Enterprise
                    </Tag>
                  )}

                  {project.teamSize && (
                    <Tag
                      className="cyber-tag"
                      icon={<Users size={12} style={{ marginRight: 4, verticalAlign: '-2px' }} />}
                      style={{
                        fontFamily: token.fontFamilyCode,
                        fontSize: token.fontSizeSM,
                        color: token.colorInfo,
                        background: withAlpha(token.colorInfo, 0.12),
                        borderColor: withAlpha(token.colorInfo, 0.35),
                        borderRadius: token.borderRadius,
                        marginInlineEnd: 0,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {project.teamSize}
                    </Tag>
                  )}
                </div>
              </div>

              <Typography.Paragraph
                style={{
                  color: token.colorTextSecondary,
                  fontSize: token.fontSizeSM,
                  marginBottom: token.marginMD,
                }}
              >
                {project.description}
              </Typography.Paragraph>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: token.marginXXS }}>
                {project.tags.map((tag) => (
                  <Tag
                    key={`${project.id}-${tag}`}
                    className="cyber-tag"
                    style={{
                      fontFamily: token.fontFamilyCode,
                      fontSize: token.fontSizeSM,
                      padding: '2px 8px',
                      borderRadius: token.borderRadius,
                      marginInlineEnd: 0,
                    }}
                  >
                    {tag}
                  </Tag>
                ))}
              </div>
            </Card>
          </Col>
        ))}
      </Row>
    </section>
  );
};

export default Projects;
