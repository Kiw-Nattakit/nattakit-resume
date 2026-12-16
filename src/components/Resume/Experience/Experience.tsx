import React from 'react';
import { Card, Tag, theme, Timeline, Typography } from 'antd';
import { Building2, Calendar, MapPin } from 'lucide-react';
import type { ExperienceItem } from '../../../data/resumeData';
import { withAlpha } from '../../../styles/styleUtils';
import SectionHeading from '../shared/SectionHeading/SectionHeading';

interface ExperienceProps {
  experiences: ExperienceItem[];
}

export const Experience: React.FC<ExperienceProps> = ({ experiences }) => {
  const { token } = theme.useToken();

  return (
    <section id="experience" className="cyber-section cyber-reveal">
      <SectionHeading index="02" title="PROFESSIONAL EXPERIENCE" />

      <Card className="cyber-card cyber-card--featured">
        <Timeline
          className="cyber-timeline"
          items={experiences.map((experience) => ({
            key: experience.id,
            color: token.colorPrimary,
            children: (
              <div style={{ paddingBottom: token.marginXS }}>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: token.marginXS,
                    marginBottom: token.marginXS,
                  }}
                >
                  <Typography.Title
                    level={4}
                    style={{
                      margin: 0,
                      color: token.colorTextHeading,
                      fontSize: token.fontSizeHeading5,
                    }}
                  >
                    {experience.position}
                  </Typography.Title>

                  <Tag
                    className="cyber-tag"
                    icon={<Calendar size={13} style={{ marginRight: 4, verticalAlign: '-2px' }} />}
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
                    {experience.period}
                  </Tag>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: token.marginSM,
                    marginBottom: token.marginMD,
                    fontFamily: token.fontFamilyCode,
                    fontSize: token.fontSizeSM,
                    color: token.colorTextSecondary,
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Building2 size={14} color={token.colorPrimary} />
                    <strong style={{ color: token.colorPrimary }}>{experience.company}</strong>
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <MapPin size={14} color={token.colorTextTertiary} />
                    {experience.location}
                  </span>
                </div>

                <ul
                  style={{
                    margin: 0,
                    paddingLeft: token.paddingMD,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: token.marginSM,
                  }}
                >
                  {experience.responsibilities.map((item, index) => (
                    <li
                      key={`${experience.id}-resp-${index}`}
                      style={{ color: token.colorTextSecondary }}
                    >
                      <span>{item.text}</span>
                      {item.tags.length > 0 && (
                        <div
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: token.marginXXS,
                            marginTop: token.marginXXS,
                          }}
                        >
                          {item.tags.map((tag) => (
                            <Tag
                              key={`${experience.id}-resp-${index}-${tag}`}
                              className="cyber-tag"
                              style={{
                                fontFamily: token.fontFamilyCode,
                                fontSize: token.fontSizeSM,
                                padding: '0 8px',
                                lineHeight: '20px',
                                borderRadius: token.borderRadius,
                                marginInlineEnd: 0,
                              }}
                            >
                              {tag}
                            </Tag>
                          ))}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ),
          }))}
        />
      </Card>
    </section>
  );
};

export default Experience;
