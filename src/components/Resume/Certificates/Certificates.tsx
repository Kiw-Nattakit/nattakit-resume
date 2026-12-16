import React from 'react';
import { Button, Card, Col, Row, Tag, theme, Typography } from 'antd';
import { Award, ExternalLink, ShieldCheck } from 'lucide-react';
import type { CertificateItem } from '../../../data/resumeData';
import { withAlpha } from '../../../styles/styleUtils';

interface CertificatesProps {
  certificates: CertificateItem[];
}

/**
 * Read-only Certificates Section
 * - ห้ามมีปุ่ม "+ Add Certificate"
 * - certificates ว่าง → แสดง Empty State Card แบบเรียบหรู
 * - มีข้อมูล → Render เป็น Grid ของ Certificate Cards อัตโนมัติ
 */
export const Certificates: React.FC<CertificatesProps> = ({ certificates }) => {
  const { token } = theme.useToken();
  const isEmpty = certificates.length === 0;

  return (
    <div id="certificates" className="cyber-section" style={{ marginTop: token.marginXL }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: token.marginSM,
          marginBottom: token.marginMD,
        }}
      >
        <Award size={18} color={token.colorPrimary} />
        <Typography.Text
          style={{
            fontFamily: token.fontFamilyCode,
            fontSize: token.fontSize,
            letterSpacing: '0.1em',
            color: token.colorTextHeading,
          }}
        >
          CERTIFICATES &amp; CREDENTIALS
        </Typography.Text>
        <span
          aria-hidden
          style={{
            flex: 1,
            height: 1,
            background: `linear-gradient(90deg, ${withAlpha(token.colorPrimary, 0.6)}, transparent)`,
          }}
        />
        <Tag
          style={{
            fontFamily: token.fontFamilyCode,
            fontSize: token.fontSizeSM,
            borderRadius: token.borderRadius,
            marginInlineEnd: 0,
          }}
        >
          {certificates.length} {certificates.length === 1 ? 'Credential' : 'Credentials'}
        </Tag>
      </div>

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
              <Card
                className="cyber-card"
                style={{ height: '100%' }}
              >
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
    </div>
  );
};

export default Certificates;
