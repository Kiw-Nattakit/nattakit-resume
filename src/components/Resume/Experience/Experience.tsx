import React from 'react';
import { Card, Tag, theme, Typography } from 'antd';
import { Building2, Calendar, MapPin } from 'lucide-react';
import type { ExperienceItem } from '../../../data/resumeData';
import { useSectionVisibility } from '../../../hooks/useSectionVisibility';
import { withAlpha } from '../../../styles/styleUtils';
import SectionHeading from '../shared/SectionHeading/SectionHeading';

interface ExperienceProps {
  experiences: ExperienceItem[];
}

/**
 * Section 3 — EXPERIENCE
 * การ์ดประสบการณ์ทำงานเต็มความกว้าง เรียงลงมาตาม resumeData.experiences
 */
export const Experience: React.FC<ExperienceProps> = ({ experiences }) => {
  const { token } = theme.useToken();
  const sectionRef = useSectionVisibility<HTMLElement>();

  return (
    <section ref={sectionRef} id="experience" className="cyber-section cyber-section-fade">
      <SectionHeading title="EXPERIENCE" />

      <div style={{ display: 'flex', flexDirection: 'column', gap: token.marginMD }}>
        {experiences.map((experience) => (
          <Card
            key={experience.id}
            className="cyber-card"
            style={{ width: '100%' }}
            styles={{ body: { padding: token.paddingLG } }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: token.marginSM,
                marginBottom: token.marginXS,
              }}
            >
              <Typography.Title
                level={3}
                style={{
                  margin: 0,
                  fontSize: token.fontSizeHeading4,
                  color: token.colorTextHeading,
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
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Experience;
