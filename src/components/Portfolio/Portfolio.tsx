import React, { useEffect } from 'react';
import resumeData from '../../data/resumeData';
import Footer from '../Resume/Footer/Footer';
import Hero from './Hero/Hero';
import FeaturedWork from './FeaturedWork/FeaturedWork';
import OpenSource from './OpenSource/OpenSource';

const PORTFOLIO_TITLE = 'Portfolio | Nattakit Chotiwilaiwan — Full-Stack Developer';

/**
 * Portfolio Page — Case Studies & Proof of Work
 * ใช้ Design Token ชุดเดียวกับ Resume และดึงข้อมูลจาก portfolioData.ts / resumeData.ts
 */
export const Portfolio: React.FC = () => {
  const { personal } = resumeData;

  useEffect(() => {
    const previousTitle = document.title;
    document.title = PORTFOLIO_TITLE;

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'clamp(56px, 8vw, 96px)',
      }}
    >
      <Hero />
      <FeaturedWork />
      <OpenSource />
      <Footer personal={personal} brandLogoText={personal.brandLogoText} />
    </div>
  );
};

export default Portfolio;
