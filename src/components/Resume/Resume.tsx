import React from 'react';
import resumeData from '../../data/resumeData';
import Hero from './Hero/Hero';
import Experience from './Experience/Experience';
import Projects from './Projects/Projects';
import Skills from './Skills/Skills';
import Education from './Education/Education';
import Certificates from './Certificates/Certificates';
import Footer from './Footer/Footer';

/**
 * Resume Landing Page (Single Page)
 * ทุก Section Render จากข้อมูลใน src/data/resumeData.ts แบบ Dynamic
 */
export const Resume: React.FC = () => {
  const {
    personal,
    summary,
    coreTechTags,
    metrics,
    experiences,
    projects,
    skills,
    education,
    certificates,
  } = resumeData;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'clamp(56px, 8vw, 96px)',
      }}
    >
      <Hero
        personal={personal}
        summary={summary}
        coreTechTags={coreTechTags}
        metrics={metrics}
      />

      <Experience experiences={experiences} />

      <div>
        <Projects projects={projects} />
        <Skills skills={skills} />
      </div>

      <div>
        <Education education={education} />
        <Certificates certificates={certificates} />
      </div>

      <Footer personal={personal} brandLogoText={personal.brandLogoText} />
    </div>
  );
};

export default Resume;
