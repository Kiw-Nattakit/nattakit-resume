import React from 'react';
import { Button, Card, Col, Row, Tag, theme, Typography } from 'antd';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import type { CertificateItem } from '../../../data/resumeData';
import { useSectionVisibility } from '../../../hooks/useSectionVisibility';
import { withAlpha } from '../../../styles/styleUtils';
import SectionHeading from '../shared/SectionHeading/SectionHeading';

interface CertificatesProps {
  certificates: CertificateItem[];
}

/**
 * Section 4 — CERTIFICATE & CREDENTIALS
 * Read-only เสมอ:
 * - ห้ามมีปุ่ม "+ Add Certificate"
 * - certificates ว่าง → แสดง Empty State Card แบบเรียบหรู
 * - มีข้อมูล → Render เป็น Grid ของ Certificate Cards อัตโนมัติ
 */
export const Certificates: React.FC<CertificatesProps> = ({ certificates }) => {
  const { token } = theme.useToken();
  const sectionRef = useSectionVisibility<HTMLElement>();
  const isEmpty = certificates.length === 0;

  return (
    <section
      ref={sectionRef}
      id="certificates"
      className="cyber-section cyber-section-fade"
    >
      <SectionHeading title="CERTIFICATE & CREDENTIALS" />

      {isEmpty ? (
        <Card
          className="cyber-card cyber-card--static"
          style={{
            borderColor: token.colorBorder,
            borderStyle: 'dashed',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: token.marginSM,
              paddingBlock: token.paddingLG,
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 56,
                height: 56,
                borderRadius: '50%',
                color: token.colorPrimary,
                background: withAlpha(token.colorPrimary, 0.1),
                border: `1px solid ${withAlpha(token.colorPrimary, 0.3)}`,
              }}
            >
              <ShieldCheck size={26} />
            </div>

            <Typography.Title
              level={4}
              style={{
                margin: 0,
                fontFamily: token.fontFamilyCode,
                fontSize: token.fontSizeLG,
                color: token.colorTextHeading,
              }}
            >
              More certifications &amp; credentials coming soon
            </Typography.Title>

            <Typography.Text
              style={{
                maxWidth: 520,
                color: token.colorTextSecondary,
                fontSize: token.fontSizeSM,
              }}
            >
              Continuous learning is part of the craft. New professional certificates and
              credentials will appear here as they are earned.
            </Typography.Text>
          </div>
        </Card>
      ) : (
        <Row gutter={[token.marginMD, token.marginMD]} align="stretch">
          {certificates.map((certificate) => (
            <Col xs={24} md={12} xl={8} key={certificate.id}>
              <Card className="cyber-card" style={{ height: '100%' }}>
                <Typography.Title
                  level={4}
                  style={{
                    marginTop: 0,
                    marginBottom: token.marginXS,
                    fontSize: token.fontSizeHeading5,
                    color: token.colorTextHeading,
                  }}
                >
                  {certificate.title}
                </Typography.Title>

                <Typography.Text
                  style={{
                    display: 'block',
                    marginBottom: token.marginXS,
                    fontFamily: token.fontFamilyCode,
                    fontSize: token.fontSizeSM,
                    color: token.colorPrimary,
                  }}
                >
                  {certificate.issuer}
                </Typography.Text>

                <Typography.Text
                  style={{
                    display: 'block',
                    marginBottom: token.marginSM,
                    fontSize: token.fontSizeSM,
                    color: token.colorTextSecondary,
                  }}
                >
                  Issued {certificate.issueDate}
                </Typography.Text>

                {certificate.skills && certificate.skills.length > 0 && (
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: token.marginXXS,
                      marginBottom: token.marginSM,
                    }}
                  >
                    {certificate.skills.map((skill) => (
                      <Tag
                        key={`${certificate.id}-${skill}`}
                        className="cyber-tag"
                        style={{
                          fontFamily: token.fontFamilyCode,
                          fontSize: token.fontSizeSM,
                          borderRadius: token.borderRadius,
                          marginInlineEnd: 0,
                        }}
                      >
                        {skill}
                      </Tag>
                    ))}
                  </div>
                )}

                {certificate.credentialUrl && (
                  <Button
                    type="link"
                    href={certificate.credentialUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    icon={<ExternalLink size={14} />}
                    style={{ paddingInline: 0 }}
                  >
                    View Credential
                  </Button>
                )}
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </section>
  );
};

export default Certificates;
