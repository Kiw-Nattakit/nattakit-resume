import React from 'react';
import { Button, Drawer, Tag, theme, Typography } from 'antd';
import { ArrowDown, Clock, ExternalLink, Lock } from 'lucide-react';
import type { CaseStudy } from '../../../data/portfolioData';
import { withAlpha } from '../../../styles/styleUtils';

interface ProjectCaseStudyProps {
  caseStudy: CaseStudy | null;
  open: boolean;
  onClose: () => void;
}

interface CaseStudySectionProps {
  label: string;
  accentColor: string;
  children: React.ReactNode;
}

const CaseStudySection: React.FC<CaseStudySectionProps> = ({
  label,
  accentColor,
  children,
}) => {
  const { token } = theme.useToken();

  return (
    <div style={{ marginBottom: token.marginLG }}>
      <Typography.Text
        strong
        style={{
          display: 'block',
          marginBottom: token.marginXS,
          fontFamily: token.fontFamilyCode,
          fontSize: token.fontSizeSM,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: accentColor,
        }}
      >
        &gt; {label}
      </Typography.Text>
      {children}
    </div>
  );
};

/** Drawer แสดงรายละเอียด Case Study แบบเจาะลึก (Problem → Approach → Architecture → Results) */
export const ProjectCaseStudy: React.FC<ProjectCaseStudyProps> = ({
  caseStudy,
  open,
  onClose,
}) => {
  const { token } = theme.useToken();

  const listStyle: React.CSSProperties = {
    margin: 0,
    paddingLeft: token.paddingMD,
    display: 'flex',
    flexDirection: 'column',
    gap: token.marginXS,
    color: token.colorTextSecondary,
  };

  return (
    <Drawer
      placement="right"
      width="min(720px, 100vw)"
      open={open}
      onClose={onClose}
      title={
        <Typography.Text
          strong
          style={{
            fontFamily: token.fontFamilyCode,
            fontSize: token.fontSize,
            color: token.colorPrimary,
            letterSpacing: '0.04em',
          }}
        >
          &gt; CASE STUDY
        </Typography.Text>
      }
      styles={{
        header: {
          borderBottom: `1px solid ${token.colorBorder}`,
        },
        body: {
          padding: token.paddingLG,
        },
      }}
    >
      {caseStudy && (
        <div>
          {(caseStudy.confidential || caseStudy.status === 'in-progress') && (
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: token.marginXS,
                marginBottom: token.marginMD,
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
                  Confidential / Anonymized case study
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
                  In Progress — active development
                </Tag>
              )}
            </div>
          )}

          <Typography.Title
            level={2}
            style={{
              marginTop: 0,
              marginBottom: token.marginXS,
              fontSize: token.fontSizeHeading3,
              color: token.colorTextHeading,
            }}
          >
            {caseStudy.title}
          </Typography.Title>

          <Typography.Text
            style={{
              display: 'block',
              marginBottom: token.marginMD,
              fontFamily: token.fontFamilyCode,
              fontSize: token.fontSizeSM,
              color: token.colorTextSecondary,
            }}
          >
            {caseStudy.subtitle}
          </Typography.Text>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: token.marginXS,
              marginBottom: token.marginLG,
              fontFamily: token.fontFamilyCode,
              fontSize: token.fontSizeSM,
              color: token.colorTextSecondary,
            }}
          >
            <span>
              <span style={{ color: token.colorTextTertiary }}>Role: </span>
              <span style={{ color: token.colorPrimary }}>{caseStudy.role}</span>
            </span>
            <span>
              <span style={{ color: token.colorTextTertiary }}>Team: </span>
              <span style={{ color: token.colorInfo }}>{caseStudy.teamSize}</span>
            </span>
            <span>
              <span style={{ color: token.colorTextTertiary }}>Period: </span>
              {caseStudy.period}
            </span>
          </div>

          {caseStudy.repoUrl && (
            <div style={{ marginBottom: token.marginLG }}>
              <Button
                type="primary"
                href={caseStudy.repoUrl}
                target="_blank"
                rel="noreferrer noopener"
                icon={<ExternalLink size={16} />}
              >
                View Repository on GitHub
              </Button>
            </div>
          )}

          <CaseStudySection label="Problem" accentColor={token.colorInfo}>
            <Typography.Paragraph
              style={{ margin: 0, color: token.colorTextSecondary }}
            >
              {caseStudy.problem}
            </Typography.Paragraph>
          </CaseStudySection>

          <CaseStudySection label="Approach" accentColor={token.colorPrimary}>
            <ul style={listStyle}>
              {caseStudy.approach.map((item, index) => (
                <li key={`approach-${index}`}>{item}</li>
              ))}
            </ul>
          </CaseStudySection>

          <CaseStudySection label="Challenges & Decisions" accentColor={token.colorInfo}>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: token.marginSM,
              }}
            >
              {caseStudy.challenges.map((item, index) => (
                <div
                  key={`challenge-${index}`}
                  style={{
                    padding: token.paddingSM,
                    borderRadius: token.borderRadiusLG,
                    border: `1px solid ${token.colorBorderSecondary}`,
                    background: withAlpha(token.colorInfo, 0.05),
                  }}
                >
                  <Typography.Text
                    strong
                    style={{
                      display: 'block',
                      marginBottom: 4,
                      color: token.colorText,
                    }}
                  >
                    {item.challenge}
                  </Typography.Text>
                  <Typography.Text
                    style={{
                      display: 'block',
                      color: token.colorTextSecondary,
                      fontSize: token.fontSizeSM,
                    }}
                  >
                    <span
                      style={{
                        marginRight: 6,
                        color: token.colorPrimary,
                        fontFamily: token.fontFamilyCode,
                      }}
                    >
                      &rarr;
                    </span>
                    {item.solution}
                  </Typography.Text>
                </div>
              ))}
            </div>
          </CaseStudySection>

          <CaseStudySection label="Architecture" accentColor={token.colorPrimary}>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'stretch',
                marginBottom: token.marginMD,
              }}
            >
              {caseStudy.architectureLayers.map((layer, index) => {
                const isDomainLayer = layer.name.toLowerCase() === 'domain';
                const accent = isDomainLayer ? token.colorPrimary : token.colorInfo;

                return (
                  <React.Fragment key={`layer-${index}`}>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'baseline',
                        gap: token.marginSM,
                        padding: token.paddingSM,
                        borderRadius: token.borderRadiusLG,
                        border: `1px solid ${
                          isDomainLayer
                            ? withAlpha(token.colorPrimary, 0.5)
                            : token.colorBorder
                        }`,
                        background: isDomainLayer
                          ? withAlpha(token.colorPrimary, 0.12)
                          : withAlpha(token.colorPrimary, 0.04),
                      }}
                    >
                      <Typography.Text
                        style={{
                          fontFamily: token.fontFamilyCode,
                          fontSize: token.fontSizeSM,
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase',
                          color: accent,
                          minWidth: 120,
                        }}
                      >
                        {String(index + 1).padStart(2, '0')} / {layer.name}
                      </Typography.Text>
                      <Typography.Text
                        style={{
                          flex: 1,
                          minWidth: 180,
                          color: token.colorTextSecondary,
                          fontSize: token.fontSizeSM,
                        }}
                      >
                        {layer.detail}
                      </Typography.Text>
                    </div>

                    {index < caseStudy.architectureLayers.length - 1 && (
                      <div
                        aria-hidden="true"
                        style={{
                          display: 'flex',
                          justifyContent: 'center',
                          paddingBlock: 2,
                          color: token.colorTextTertiary,
                        }}
                      >
                        <ArrowDown size={14} />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            <ul style={listStyle}>
              {caseStudy.architecture.map((item, index) => (
                <li
                  key={`architecture-${index}`}
                  style={{ fontFamily: token.fontFamilyCode, fontSize: token.fontSizeSM }}
                >
                  {item}
                </li>
              ))}
            </ul>
          </CaseStudySection>

          <CaseStudySection label="Tech Stack" accentColor={token.colorPrimary}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: token.marginXXS }}>
              {caseStudy.techStack.map((tech) => (
                <Tag
                  key={`${caseStudy.id}-${tech}`}
                  className="cyber-tag"
                  style={{
                    fontFamily: token.fontFamilyCode,
                    fontSize: token.fontSizeSM,
                    borderRadius: token.borderRadius,
                    marginInlineEnd: 0,
                  }}
                >
                  {tech}
                </Tag>
              ))}
            </div>
          </CaseStudySection>

          <CaseStudySection
            label={caseStudy.status === 'in-progress' ? 'Current Progress' : 'Results'}
            accentColor={token.colorInfo}
          >
            <ul style={listStyle}>
              {caseStudy.results.map((item, index) => (
                <li key={`result-${index}`}>{item}</li>
              ))}
            </ul>
          </CaseStudySection>
        </div>
      )}
    </Drawer>
  );
};

export default ProjectCaseStudy;
