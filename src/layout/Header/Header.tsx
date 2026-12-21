import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Button, Drawer, Grid, Layout, theme, Typography } from 'antd';
import { Menu as MenuIcon, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { NavItem } from '../../data/resumeData';
import { withAlpha } from '../../styles/styleUtils';

const { Header: AntHeader } = Layout;

type PageKey = 'resume' | 'portfolio';

interface HeaderProps {
  brandLogoText: string;
  navItems: NavItem[];
  currentPage: PageKey;
}

// ตรงกับ offset ของ .cyber-section { scroll-margin-top: 84px } (Header 64px + 20px gap)
const SCROLL_OFFSET = 84;
// กันค่า pixel เศษหลัง smooth scroll (browser อาจหยุดที่ 84.xx px แล้วถ้าเช็ค top <= 84 เป๊ะ ๆ
// จะไม่ผ่าน ทำให้เมนูค้างเป็นหัวข้อก่อนหน้า)
const SCROLL_TOLERANCE = 12;
// เวลารอให้ smooth scroll จบ แล้วคำนวณ active key ซ้ำอีกครั้ง
const SCROLL_SETTLE_MS = 900;

export const Header: React.FC<HeaderProps> = ({ brandLogoText, navItems, currentPage }) => {
  const { token } = theme.useToken();
  const screens = Grid.useBreakpoint();
  const isMobile = !screens.lg;

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeKey, setActiveKey] = useState<string>(navItems[0]?.key ?? 'about');
  const pendingKeyRef = useRef<string | null>(null);
  const settleTimerRef = useRef<number | null>(null);

  // คำนวณเมนูที่ Active จากตำแหน่ง Scroll จริง
  const resolveActiveKey = useCallback((): string => {
    const fallback = navItems[0]?.key ?? 'about';
    const doc = document.documentElement;
    const isAtBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 4;

    // ถ้าเลื่อนสุดหน้าแล้ว ให้หัวข้อสุดท้ายเป็น Active เสมอ
    // (แก้กรณี Section ท้าย ๆ ไม่สามารถเลื่อนขึ้นไปชิด Header ได้)
    if (isAtBottom) {
      return navItems[navItems.length - 1]?.key ?? fallback;
    }

    let current = fallback;
    for (const item of navItems) {
      const targetId = item.href.replace('#', '');
      const element = document.getElementById(targetId);
      if (!element) continue;

      if (Math.ceil(element.getBoundingClientRect().top) <= SCROLL_OFFSET + SCROLL_TOLERANCE) {
        current = item.key;
      }
    }

    return current;
  }, [navItems]);

  // Scroll spy — อัปเดตเมนูที่ Active ตามตำแหน่ง Section
  useEffect(() => {
    const syncFromScroll = (): void => {
      const pending = pendingKeyRef.current;

      // ระหว่าง smooth scroll จากการกดเมนู: ล็อกเมนูที่เพิ่งกดไว้ก่อน
      // จนกว่า Section ปลายทางจะเลื่อนมาถึง (หรือเลื่อนสุดหน้า)
      if (pending) {
        const pendingItem = navItems.find((item) => item.key === pending);
        const element = pendingItem
          ? document.getElementById(pendingItem.href.replace('#', ''))
          : null;
        const doc = document.documentElement;
        const isAtBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 4;
        const reached =
          !element ||
          isAtBottom ||
          Math.ceil(element.getBoundingClientRect().top) <= SCROLL_OFFSET + SCROLL_TOLERANCE;

        if (!reached) {
          setActiveKey(pending);
          return;
        }
        pendingKeyRef.current = null;
      }

      setActiveKey(resolveActiveKey());
    };

    const rafId = window.requestAnimationFrame(syncFromScroll);
    window.addEventListener('scroll', syncFromScroll, { passive: true });
    window.addEventListener('resize', syncFromScroll);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', syncFromScroll);
      window.removeEventListener('resize', syncFromScroll);
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
        settleTimerRef.current = null;
      }
    };
  }, [navItems, resolveActiveKey]);

  const handleNavigate = useCallback(
    (href: string, key?: string) => {
      const targetId = href.replace('#', '');
      const element = document.getElementById(targetId);

      if (key) {
        pendingKeyRef.current = key;
        setActiveKey(key);
      }

      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
      }

      // หลัง smooth scroll จบ ให้คำนวณ active key ซ้ำอีกครั้ง (กัน rounding / event ตกหล่น)
      settleTimerRef.current = window.setTimeout(() => {
        pendingKeyRef.current = null;
        setActiveKey(resolveActiveKey());
      }, SCROLL_SETTLE_MS);

      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.replaceState(null, '', href);
      }
      setDrawerOpen(false);
    },
    [resolveActiveKey],
  );

  const handleNavClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>, href: string, key?: string) => {
      event.preventDefault();
      handleNavigate(href, key);
    },
    [handleNavigate],
  );

  // โลโก้ = กลับขึ้นด้านบนสุดของหน้า (Section 1 Hero อยู่เหนือ nav items)
  const handleLogoClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      const firstKey = navItems[0]?.key ?? 'about';

      pendingKeyRef.current = firstKey;
      setActiveKey(firstKey);

      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
      }

      settleTimerRef.current = window.setTimeout(() => {
        pendingKeyRef.current = null;
        setActiveKey(resolveActiveKey());
      }, SCROLL_SETTLE_MS);

      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.replaceState(null, '', window.location.pathname);
      setDrawerOpen(false);
    },
    [navItems, resolveActiveKey],
  );

  const renderPageSwitch = (): React.ReactNode => (
    <div className="cyber-page-switch" role="navigation" aria-label="Switch page">
      <Link
        to="/"
        className="cyber-page-switch-link"
        data-active={currentPage === 'resume'}
        aria-current={currentPage === 'resume' ? 'page' : undefined}
        style={{
          fontFamily: token.fontFamilyCode,
          fontSize: token.fontSizeSM,
        }}
      >
        Resume
      </Link>
      <Link
        to="/portfolio"
        className="cyber-page-switch-link"
        data-active={currentPage === 'portfolio'}
        aria-current={currentPage === 'portfolio' ? 'page' : undefined}
        style={{
          fontFamily: token.fontFamilyCode,
          fontSize: token.fontSizeSM,
        }}
      >
        Portfolio
      </Link>
    </div>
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
        boxSizing: 'border-box',
        maxWidth: '100%',
        overflowX: 'clip',
      }}
    >
      <a
        href="#top"
        onClick={handleLogoClick}
        aria-label="Back to top"
        style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 0 }}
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
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: token.marginMD,
            minWidth: 0,
            flexShrink: 1,
          }}
        >
          <nav aria-label="Main navigation" style={{ minWidth: 0 }}>
            <ul
              style={{
                display: 'flex',
                flexWrap: 'nowrap',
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
                    onClick={(event) => handleNavClick(event, item.href, item.key)}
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
          {renderPageSwitch()}
        </div>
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
                  onClick={(event) => handleNavClick(event, item.href, item.key)}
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

        <div
          style={{
            marginTop: token.marginLG,
            paddingTop: token.marginMD,
            borderTop: `1px solid ${token.colorBorder}`,
          }}
        >
          <Typography.Text
            style={{
              display: 'block',
              marginBottom: token.marginSM,
              fontFamily: token.fontFamilyCode,
              fontSize: token.fontSizeSM,
              letterSpacing: '0.08em',
              color: token.colorTextTertiary,
            }}
          >
            SWITCH PAGE
          </Typography.Text>
          <div style={{ display: 'flex', gap: token.marginSM }}>
            <Link
              to="/"
              className="cyber-drawer-link"
              data-active={currentPage === 'resume'}
              onClick={() => setDrawerOpen(false)}
              style={{
                flex: 1,
                textAlign: 'center',
                fontFamily: token.fontFamilyCode,
                fontSize: token.fontSizeSM,
              }}
            >
              Resume
            </Link>
            <Link
              to="/portfolio"
              className="cyber-drawer-link"
              data-active={currentPage === 'portfolio'}
              onClick={() => setDrawerOpen(false)}
              style={{
                flex: 1,
                textAlign: 'center',
                fontFamily: token.fontFamilyCode,
                fontSize: token.fontSizeSM,
              }}
            >
              Portfolio
            </Link>
          </div>
        </div>
      </Drawer>
    </AntHeader>
  );
};

export default Header;
