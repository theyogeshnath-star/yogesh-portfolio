import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Preloader } from './components/Preloader';
import { NeuralCanvas } from './components/NeuralCanvas';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AiSystemMap } from './components/AiSystemMap';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { RagSection } from './components/RagSection';
import { AgenticSection } from './components/AgenticSection';
import { CertificationsSection } from './components/CertificationsSection';
import { TechStackSection } from './components/TechStackSection';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [introComplete, setIntroComplete] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('top');

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    if (!introComplete) return;
    const sectionIds = [
      'top', 'system-map', 'about', 'experience', 'projects',
      'rag', 'agents', 'certifications', 'skills', 'education', 'contact',
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0.1 }
    );
    if (window.location.hash) {
      const targetHash = window.location.hash.replace('#', '');
      const el = document.getElementById(targetHash);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setActiveSection(targetHash);
        }, 300);
      }
    }
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [introComplete]);

  return (
    <>
      <AnimatePresence mode="wait">
        {!introComplete && (
          <Preloader key="preloader" onComplete={() => setIntroComplete(true)} />
        )}
      </AnimatePresence>

      {introComplete && (
        <motion.div
          key="main"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.55 }}
          className="min-h-screen bg-[#FAFAFA] text-zinc-900 flex flex-col selection:bg-yellow selection:text-black relative"
        >
          {/* Global interactive neural canvas background */}
          <NeuralCanvas />

          {/* Fixed nav */}
          <Navbar activeSection={activeSection} />

          <main className="flex-1 relative z-10">
            <Hero onExploreMap={() => handleNavigate('system-map')} />
            <AiSystemMap activeSection={activeSection} onNavigate={handleNavigate} />
            <AboutSection />
            <ExperienceSection />
            <ProjectsSection />
            <RagSection />
            <AgenticSection />
            <CertificationsSection />
            <TechStackSection />
            <EducationSection />
            <ContactSection />
          </main>

          <Footer />
        </motion.div>
      )}
    </>
  );
}

export default App;
