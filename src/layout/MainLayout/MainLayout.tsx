import React, { useEffect } from 'react';
import { Layout, theme } from 'antd';
import { useLocation } from 'react-router-dom';
import Header from '../Header/Header';
import resumeData from '../../data/resumeData';
import portfolioData from '../../data/portfolioData';
import { withAlpha } from '../../styles/styleUtils';

const { Content } = Layout;

interface MainLayoutProps {
  children: React.ReactNode;
}

/**
 * Layout หลักของแอป — ใช้ AntD Layout เฉพาะ { Header, Content }
 * inject สีทั้งหมดจาก AntD Design Token เป็น CSS Variables ที่ :root
 * เพื่อให้ CSS (hover glow / scrollbar / hero ambient) ใช้ค่า Token ได้โดยไม่ Hardcode สี
 */
export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const { token } = theme.useToken();
  const { pathname } = useLocation();
  const { personal } = resumeData;

  const isPortfolio = pathname.startsWith('/portfolio');
  const currentPage: 'resume' | 'portfolio' = isPortfolio ? 'portfolio' : 'resume';
  const navItems = isPortfolio ? portfolioData.navItems : resumeData.navItems;

  // เปลี่ยนหน้า (Resume <-> Portfolio) ให้เลื่อนขึ้นด้านบนสุดเสมอ
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  useEffect(() => {
    const root = document.documentElement;
    const variables: Record<string, string> = {
      '--cyber-color-bg-layout': token.colorBgLayout,
      '--cyber-color-bg-container': token.colorBgContainer,
      '--cyber-color-border': token.colorBorder,
      '--cyber-color-border-secondary': token.colorBorderSecondary,
      '--cyber-color-text': token.colorText,
      '--cyber-color-text-secondary': token.colorTextSecondary,
      '--cyber-color-primary': token.colorPrimary,
      '--cyber-color-primary-hover': token.colorPrimaryHover,
      '--cyber-color-info': token.colorInfo,
      '--cyber-color-warning': token.colorWarning,
      '--cyber-color-primary-soft': withAlpha(token.colorPrimary, 0.12),
      '--cyber-color-primary-ambient': withAlpha(token.colorPrimary, 0.15),
      '--cyber-color-primary-border': withAlpha(token.colorPrimary, 0.5),
      '--cyber-color-primary-glow': withAlpha(token.colorPrimary, 0.18),
      '--cyber-color-menu-selected-bg': withAlpha(token.colorPrimary, 0.15),
    };

    Object.entries(variables).forEach(([key, value]) => root.style.setProperty(key, value));

    return () => {
      Object.keys(variables).forEach((key) => root.style.removeProperty(key));
    };
  }, [token]);

  return (
    <Layout
      style={{
        minHeight: '100vh',
        background: token.colorBgLayout,
      }}
    >
      <Header
        key={currentPage}
        brandLogoText={personal.brandLogoText}
        navItems={navItems}
        currentPage={currentPage}
      />
      <Content
        style={{
          width: '100%',
          maxWidth: 1200,
          margin: '0 auto',
          padding: 'clamp(20px, 4vw, 40px) clamp(16px, 4vw, 32px)',
        }}
      >
        {children}
      </Content>
    </Layout>
  );
};

export default MainLayout;
