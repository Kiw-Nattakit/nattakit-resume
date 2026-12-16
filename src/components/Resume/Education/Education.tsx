import React from 'react';
import { Card, Col, Row, Tag, theme, Typography } from 'antd';
import { BadgeCheck, Calendar, GraduationCap } from 'lucide-react';
import type { EducationItem } from '../../../data/resumeData';
import { withAlpha } from '../../../styles/styleUtils';
import SectionHeading from '../shared/SectionHeading/SectionHeading';

interface EducationProps {
  education: EducationItem[];
}

export const Education: React.FC<EducationProps> = ({ education }) => {
  const { token } = theme.useToken();

  return (
    <section id="education" className="cyber-section cyber-reveal">
      <SectionHeading index="04" title="EDUCATION & CREDENTIALS" />

      <Row gutter={[token.marginMD, token.marginMD]} align="stretch">
        {education.map((item) => (
          <Col xs={24} md={12} key={item.id}>
            <Card className="cyber-card" style={{ height: '100%' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: token.marginSM,
                  marginBottom: token.marginSM,
                }}
              >
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 42,
                    height: 42,
                    flexShrink: 0,
                    borderRadius: token.borderRadiusLG,
                    color: token.colorPrimary,
                    background: withAlpha(token.colorPrimary, 0.12),
                    border: `1px solid ${withAlpha(token.colorPrimary, 0.35)}`,
                  }}
                >
                  <GraduationCap size={20} />
                </div>

                <Typography.Title
                  level={4}
                  style={{
                    margin: 0,
                    fontSize: token.fontSizeHeading5,
                    color: token.colorTextHeading,
                  }}
                >
                  {item.degree}
                </Typography.Title>
              </div>

              <Typography.Text
                style={{
                  display: 'block',
                  marginBottom: token.marginSM,
                  color: token.colorTextSecondary,
                  fontFamily: token.fontFamilyCode,
                  fontSize: token.fontSizeSM,
                }}
              >
                {item.institution}
              </Typography.Text>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: token.marginXS,
                }}
              >
                <Tag
                  className="cyber-tag"
                  icon={<Calendar size={12} style={{ marginRight: 4, verticalAlign: '-2px' }} />}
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
                  Graduated {item.graduated}
                </Tag>

                <Tag
                  className="cyber-tag"
                  icon={<BadgeCheck size={12} style={{ marginRight: 4, verticalAlign: '-2px' }} />}
                  style={{
                    fontFamily: token.fontFamilyCode,
                    fontSize: token.fontSizeSM,
                    borderRadius: token.borderRadius,
                    marginInlineEnd: 0,
                  }}
                >
                  GPA {item.gpa}
                </Tag>
              </div>
            </Card>
          </Col>
        ))}
      </Row>
    </section>
  );
};

export default Education;
