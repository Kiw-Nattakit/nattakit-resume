import React from 'react';
import { Button, Card, Col, Row, Tag, theme, Typography } from 'antd';
import { ExternalLink, GitBranch, Terminal } from 'lucide-react';
import portfolioData from '../../../data/portfolioData';
import resumeData from '../../../data/resumeData';
import { withAlpha } from '../../../styles/styleUtils';
import { GitHubIcon } from '../../Resume/shared/BrandIcons/BrandIcons';
import SectionHeading from '../../Resume/shared/SectionHeading/SectionHeading';

export const OpenSource: React.FC = () => {
  const { token } = theme.useToken();
  const { openSource } = portfolioData;
  const { personal } = resumeData;

  return (
    <section id="open-source" className="cyber-section cyber-reveal">
      <SectionHeading index="03" title="OPEN SOURCE & LABS" />

      <div style={{ display: 'flex', flexDirection: 'column', gap: token.marginMD }}>
        {openSource.map((project) => (
          <Card key={project.id} className="cyber-card cyber-card--featured">
            <Row gutter={[token.marginLG, token.marginMD]}>
              <Col xs={24} lg={14}>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: token.marginXS,
                    marginBottom: token.marginSM,
                    fontFamily: token.fontFamilyCode,
                    fontSize: token.fontSizeSM,
                    color: token.colorPrimary,
                  }}
                >
                  <Terminal size={14} />
                  &gt; OPEN SOURCE PROJECT
                </div>

                <Typography.Title
                  level={3}
                  style={{
                    marginTop: 0,
                    marginBottom: token.marginSM,
                    fontFamily: token.fontFamilyCode,
                    fontSize: token.fontSizeHeading4,
                    color: token.colorTextHeading,
                  }}
                >
                  {project.name}
                </Typography.Title>

                <Typography.Paragraph
                  style={{
                    color: token.colorTextSecondary,
                    marginBottom: token.marginMD,
                  }}
                >
                  {project.description}
                </Typography.Paragraph>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: token.marginXXS,
                    marginBottom: token.marginLG,
                  }}
                >
                  {project.techStack.map((tech) => (
                    <Tag
                      key={`${project.id}-${tech}`}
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
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    icon={<GitBranch size={18} />}
                  >
                    View Repository
                  </Button>
                  <Button
                    size="large"
                    href={personal.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    icon={<GitHubIcon size={16} color={token.colorText} />}
                  >
                    More on GitHub
                  </Button>
                </div>
              </Col>

              <Col xs={24} lg={10}>
                <div
                  style={{
                    height: '100%',
                    padding: token.paddingMD,
                    borderRadius: token.borderRadiusLG,
                    border: `1px solid ${token.colorBorderSecondary}`,
                    background: withAlpha(token.colorPrimary, 0.05),
                  }}
                >
                  <Typography.Text
                    strong
                    style={{
                      display: 'block',
                      marginBottom: token.marginSM,
                      fontFamily: token.fontFamilyCode,
                      fontSize: token.fontSizeSM,
                      letterSpacing: '0.08em',
                      color: token.colorInfo,
                    }}
                  >
                    WHAT&apos;S INSIDE
                  </Typography.Text>

                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: token.paddingMD,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: token.marginXS,
                      color: token.colorTextSecondary,
                      fontSize: token.fontSizeSM,
                    }}
                  >
                    {project.highlights.map((highlight) => (
                      <li key={`${project.id}-${highlight}`}>{highlight}</li>
                    ))}
                  </ul>

                  <Typography.Text
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      marginTop: token.marginMD,
                      fontFamily: token.fontFamilyCode,
                      fontSize: token.fontSizeSM,
                      color: token.colorTextTertiary,
                    }}
                  >
                    <ExternalLink size={12} />
                    Code, tests, migrations &amp; README included
                  </Typography.Text>
                </div>
              </Col>
            </Row>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default OpenSource;
