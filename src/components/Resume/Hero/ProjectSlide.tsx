import React from 'react';
import { Card, Col, Row, Tag, theme, Typography } from 'antd';
import { Lock, Terminal, Users } from 'lucide-react';
import type { ProjectItem } from '../../../data/resumeData';
import { withAlpha } from '../../../styles/styleUtils';
import { resolveAssetUrl } from '../../../utils/assetUrl';

interface ProjectSlideProps {
  project: ProjectItem;
}

/**
 * สไลด์โปรเจกต์ใน Carousel ของ Section 1
 * - ถ้ามี `project.image` จะแสดงรูป
 * - ถ้าไม่มี จะแสดง Placeholder card สไตล์ Theme 03 (ใช้ Design Token ทั้งหมด)
 */
export const ProjectSlide: React.FC<ProjectSlideProps> = ({ project }) => {
  const { token } = theme.useToken();
  const imageSrc = resolveAssetUrl(project.image);

  return (
    <div style={{ paddingBlock: token.paddingXS }}>
      <Card
        className="cyber-card cyber-card--static"
        style={{ borderColor: token.colorBorder }}
        styles={{ body: { padding: token.paddingLG } }}
      >
        <Row gutter={[token.marginLG, token.marginMD]} align="middle">
          <Col xs={24} md={14}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: token.marginXXS,
                marginBottom: token.marginSM,
              }}
            >
              {project.isConfidential && (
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

              {project.teamSize && (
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
                  {project.teamSize}
                </Tag>
              )}
            </div>

            <Typography.Title
              level={3}
              style={{
                marginTop: 0,
                marginBottom: token.marginSM,
                fontSize: token.fontSizeHeading4,
                color: token.colorTextHeading,
              }}
            >
              {project.name}
            </Typography.Title>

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
          </Col>

          <Col xs={24} md={10}>
            {imageSrc ? (
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16 / 10',
                  borderRadius: token.borderRadiusLG,
                  overflow: 'hidden',
                  border: `1px solid ${token.colorBorder}`,
                  background: token.colorBgLayout,
                }}
              >
                <img
                  src={imageSrc}
                  alt={`${project.name} preview`}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </div>
            ) : (
              <div
                aria-label={`${project.name} preview placeholder`}
                style={{
                  width: '100%',
                  aspectRatio: '16 / 10',
                  minHeight: 170,
                  borderRadius: token.borderRadiusLG,
                  overflow: 'hidden',
                  border: `1px dashed ${withAlpha(token.colorPrimary, 0.5)}`,
                  background: `linear-gradient(135deg, ${withAlpha(token.colorPrimary, 0.14)} 0%, transparent 55%), ${token.colorBgContainer}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: token.marginXS,
                  padding: token.paddingMD,
                  textAlign: 'center',
                }}
              >
                <Terminal size={26} color={token.colorPrimary} />
                <Typography.Text
                  style={{
                    fontFamily: token.fontFamilyCode,
                    fontSize: token.fontSizeSM,
                    letterSpacing: '0.08em',
                    color: token.colorPrimary,
                  }}
                >
                  &gt; PROJECT PREVIEW
                </Typography.Text>
                <Typography.Text
                  strong
                  style={{
                    fontFamily: token.fontFamilyCode,
                    fontSize: token.fontSizeSM,
                    color: token.colorText,
                  }}
                >
                  {project.name.toUpperCase()}
                </Typography.Text>
                <Typography.Text
                  style={{
                    fontFamily: token.fontFamilyCode,
                    fontSize: token.fontSizeSM,
                    color: token.colorTextTertiary,
                  }}
                >
                  [ NO IMAGE YET ]
                </Typography.Text>
              </div>
            )}
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default ProjectSlide;
