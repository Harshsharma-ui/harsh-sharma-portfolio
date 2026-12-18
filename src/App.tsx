import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar, SectionId } from './components/Navbar';
import { MobileDock } from './components/MobileDock';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectModal } from './components/ProjectModal';
import { PursuitsEducationSection } from './components/PursuitsEducationSection';
import { CredentialsSection } from './components/CredentialsSection';
import { SkillsAndContact } from './components/SkillsAndContact';
import { ProjectItem } from './data/portfolioData';

const SECTION_IDS: SectionId[] = ['overview', 'projects', 'pursuits', 'credentials', 'skills', 'contact'];

export const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('portfolio_theme');
    return saved ? saved === 'dark' : true;
  });

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeSection, setActiveSection] = useState<SectionId>('overview');

  useEffect(() => {
    const root = document.documentElement;
    const themeMeta = document.querySelector('meta[name="theme-color"]');

    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('portfolio_theme', 'dark');
      themeMeta?.setAttribute('content', '#090b0f');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('portfolio_theme', 'light');
      themeMeta?.setAttribute('content', '#f7f8fa');
    }
  }, [darkMode]);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      { rootMargin: '-22% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100dvh] bg-[#f7f8fa] text-slate-900 dark:bg-[#090b0f] dark:text-slate-100">
        <Navbar
          darkMode={darkMode}
          activeSection={activeSection}
          onToggleTheme={() => setDarkMode((prev) => !prev)}
        />
        <main>
          <Hero />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <PursuitsEducationSection />
          <CredentialsSection />
          <SkillsAndContact />
        </main>
        <MobileDock activeSection={activeSection} />
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      </div>
    </MotionConfig>
  );
};

export default App;
