import React, { useCallback, useEffect, useState } from 'react';
import { Button, Drawer, Grid, Layout, theme, Typography } from 'antd';
import { Menu as MenuIcon, X } from 'lucide-react';
import type { NavItem } from '../../data/resumeData';
import { withAlpha } from '../../styles/styleUtils';

const { Header: AntHeader } = Layout;

interface HeaderProps {
  brandLogoText: string;
  navItems: NavItem[];
}

// ตรงกับ offset ของ .cyber-section { scroll-margin-top: 84px } (Header 64px + 20px gap)
const SCROLL_OFFSET = 84;

export const Header: React.FC<HeaderProps> = ({ brandLogoText, navItems }) => {
  const { token } = theme.useToken();
  const screens = Grid.useBreakpoint();
  const isMobile = !screens.md;

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeKey, setActiveKey] = useState<string>(navItems[0]?.key ?? 'about');

  // Scroll spy — อัปเดตเมนูที่ Active ตามตำแหน่ง Section
  useEffect(() => {
    const handleScroll = (): void => {
      let current = navItems[0]?.key ?? 'about';

      for (const item of navItems) {
        const targetId = item.href.replace('#', '');
        const element = document.getElementById(targetId);
        if (!element) continue;

        if (element.getBoundingClientRect().top - SCROLL_OFFSET <= 0) {
          current = item.key;
        }
      }

      setActiveKey(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navItems]);

  const handleNavigate = useCallback((href: string) => {
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', href);
    }
    setDrawerOpen(false);
  }, []);

  const handleNavClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      event.preventDefault();
      handleNavigate(href);
    },
    [handleNavigate],
  );

  return (
    <AntHeader
      style={{
        // พื้นหลัง/ความสูง/ระยะห่าง มาจาก Layout Component Token
        // headerBg: rgba(11, 12, 16, 0.85), headerHeight: 64, headerPadding: '0 24px'
        position: 'sticky',
        top: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: token.marginMD,
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: `1px solid ${token.colorBorder}`,
        paddingInline: isMobile ? token.paddingMD : undefined,
      }}
    >
      <a
        href="#about"
        onClick={(event) => handleNavClick(event, '#about')}
        aria-label="Back to top"
        style={{ display: 'inline-flex', alignItems: 'center' }}
      >
        <Typography.Text
          strong
          style={{
            fontFamily: token.fontFamilyCode,
            fontSize: token.fontSizeLG,
            letterSpacing: '0.04em',
            color: token.colorPrimary,
            textShadow: `0 0 18px ${withAlpha(token.colorPrimary, 0.55)}`,
            whiteSpace: 'nowrap',
          }}
        >
          {brandLogoText}
        </Typography.Text>
      </a>

      {!isMobile && (
        <nav aria-label="Main navigation">
          <ul
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: token.marginXXS,
              listStyle: 'none',
              margin: 0,
              padding: 0,
            }}
          >
            {navItems.map((item) => (
              <li key={item.key}>
                <a
                  className="cyber-nav-link"
                  data-active={activeKey === item.key}
                  href={item.href}
                  onClick={(event) => handleNavClick(event, item.href)}
                  style={{
                    fontFamily: token.fontFamilyCode,
                    fontSize: token.fontSizeSM,
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {isMobile && (
        <Button
          type="text"
          aria-label="Open navigation menu"
          onClick={() => setDrawerOpen(true)}
          icon={<MenuIcon size={22} color={token.colorText} />}
          style={{
            border: `1px solid ${token.colorBorder}`,
            backgroundColor: 'transparent',
          }}
        />
      )}

      <Drawer
        placement="right"
        width={280}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        closeIcon={<X size={20} color={token.colorText} />}
        title={
          <Typography.Text
            strong
            style={{
              fontFamily: token.fontFamilyCode,
              color: token.colorPrimary,
              letterSpacing: '0.04em',
            }}
          >
            {brandLogoText}
          </Typography.Text>
        }
        styles={{
          header: {
            borderBottom: `1px solid ${token.colorBorder}`,
          },
          body: {
            padding: token.paddingMD,
          },
        }}
      >
        <nav aria-label="Mobile navigation">
          <ul
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: token.marginSM,
              listStyle: 'none',
              margin: 0,
              padding: 0,
            }}
          >
            {navItems.map((item) => (
              <li key={item.key}>
                <a
                  className="cyber-drawer-link"
                  data-active={activeKey === item.key}
                  href={item.href}
                  onClick={(event) => handleNavClick(event, item.href)}
                  style={{
                    fontFamily: token.fontFamilyCode,
                    fontSize: token.fontSize,
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Drawer>
    </AntHeader>
  );
};

export default Header;
