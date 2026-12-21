import React from 'react';
import { Divider, theme } from 'antd';
import resumeData from '../../data/resumeData';
import Hero from './Hero/Hero';
import About from './About/About';
import Experience from './Experience/Experience';
import Certificates from './Certificates/Certificates';
import Footer from './Footer/Footer';

/**
 * Resume Landing Page — Layout 4 Sections (บนลงล่าง)
 * 1) Hero & Project Carousel
 * 2) ABOUT ME
 * 3) EXPERIENCE
 * 4) CERTIFICATE & CREDENTIALS
 * คั่นแต่ละ Section ด้วย AntD Divider
 * ข้อมูลทั้งหมด Render จาก src/data/resumeData.ts แบบ Dynamic
 */
export const Resume: React.FC = () => {
  const { token } = theme.useToken();
  const { personal, summary, skills, experiences, projects, certificates } = resumeData;

  const divider = (
    <Divider
      style={{
        margin: 'clamp(40px, 6vw, 72px) 0',
        borderColor: token.colorBorder,
      }}
    />
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {/* Section 1: Hero & Project Carousel */}
      <Hero personal={personal} projects={projects} />

      {divider}

      {/* Section 2: ABOUT ME */}
      <About personal={personal} summary={summary} skills={skills} />

      {divider}

      {/* Section 3: EXPERIENCE */}
      <Experience experiences={experiences} />

      {divider}

      {/* Section 4: CERTIFICATE & CREDENTIALS */}
      <Certificates certificates={certificates} />

      <Footer personal={personal} brandLogoText={personal.brandLogoText} />
    </div>
  );
};

export default Resume;
