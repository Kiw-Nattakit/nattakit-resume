import React from 'react';
import { Card, Col, Row, Tag, theme, Typography } from 'antd';
import { Cpu, Sparkles } from 'lucide-react';
import type { SkillCategory } from '../../../data/resumeData';
import { withAlpha } from '../../../styles/styleUtils';

interface SkillsProps {
  skills: SkillCategory[];
}

export const Skills: React.FC<SkillsProps> = ({ skills }) => {
  const { token } = theme.useToken();

  return (
    <div id="skills" className="cyber-section" style={{ marginTop: token.marginXL }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: token.marginSM,
          marginBottom: token.marginMD,
        }}
      >
        <Cpu size={18} color={token.colorPrimary} />
        <Typography.Text
          style={{
            fontFamily: token.fontFamilyCode,
            fontSize: token.fontSize,
            letterSpacing: '0.1em',
            color: token.colorTextHeading,
          }}
        >
          TECHNICAL SKILLS
        </Typography.Text>
        <span
          aria-hidden
          style={{
            flex: 1,
            height: 1,
            background: `linear-gradient(90deg, ${withAlpha(token.colorPrimary, 0.5)}, transparent)`,
          }}
        />
      </div>

      <Row gutter={[token.marginMD, token.marginMD]} align="stretch">
        {skills.map((group) => {
          const accent = group.isExploring ? token.colorInfo : token.colorPrimary;

          return (
            <Col xs={24} sm={12} lg={8} key={group.category}>
              <Card
                className="cyber-card"
                style={{ height: '100%' }}
                styles={{ body: { padding: token.paddingMD } }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: token.marginXS,
                    marginBottom: token.marginSM,
                  }}
                >
                  {group.isExploring ? (
                    <Sparkles size={16} color={accent} />
                  ) : (
                    <span
                      aria-hidden
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: accent,
                        boxShadow: `0 0 10px ${withAlpha(accent, 0.8)}`,
                      }}
                    />
                  )}
                  <Typography.Text
                    strong
                    style={{
                      fontFamily: token.fontFamilyCode,
                      fontSize: token.fontSizeSM,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: accent,
                    }}
                  >
                    {group.category}
                  </Typography.Text>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: token.marginXXS }}>
                  {group.skills.map((skill) => (
                    <Tag
                      key={`${group.category}-${skill}`}
                      className="cyber-tag"
                      style={{
                        fontFamily: token.fontFamilyCode,
                        fontSize: token.fontSizeSM,
                        padding: '3px 10px',
                        borderRadius: token.borderRadius,
                        marginInlineEnd: 0,
                      }}
                    >
                      {skill}
                    </Tag>
                  ))}
                </div>
              </Card>
            </Col>
          );
        })}
      </Row>
    </div>
  );
};

export default Skills;
