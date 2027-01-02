import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ArchitectureShowcaseSection } from './components/ArchitectureShowcaseSection';
import { SelectedProjectsSection } from './components/SelectedProjectsSection';
import { CommandCentreSection } from './components/CommandCentreSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { ContactSection } from './components/ContactSection';
import { CaseStudyPage } from './components/CaseStudyPage';
import { SmoothScrollProvider } from './components/SmoothScrollProvider';
import { ScrollProgress } from './components/ScrollProgress';
import { KineticBand } from './components/KineticBand';
import { ALL_CASE_STUDIES } from './data/caseStudies';

function getSlugFromHash(): string | null {
  const hash = window.location.hash;
  if (hash.startsWith('#/case-study/')) {
    return hash.replace('#/case-study/', '').trim() || null;
  }
  return null;
}

export function App() {
  const [activeSlug, setActiveSlug] = useState<string | null>(() => getSlugFromHash());

  useEffect(() => {
    const onHashChange = () => {
      const slug = getSlugFromHash();
      setActiveSlug(slug);
      if (slug) window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleOpenStudy = (slug: string) => {
    window.location.hash = `#/case-study/${slug}`;
    setActiveSlug(slug);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleNavigateHome = (sectionId?: string) => {
    const goScroll = () => {
      if (!sectionId || sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    if (activeSlug) {
      window.location.hash = sectionId && sectionId !== 'top' ? `#${sectionId}` : '#/';
      setActiveSlug(null);
      setTimeout(goScroll, 60);
    } else {
      goScroll();
    }
  };

  const activeStudy = activeSlug ? ALL_CASE_STUDIES.find((c) => c.slug === activeSlug) : null;

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <div className="min-h-screen bg-[#F7F6F2] text-[#141518] flex flex-col">
          <Navbar onNavigateHome={handleNavigateHome} isCaseStudy={Boolean(activeStudy)} />
          <ScrollProgress onNavigate={handleNavigateHome} visible={!activeStudy} />

          <main className="flex-1">
            {activeStudy ? (
              <CaseStudyPage
                study={activeStudy}
                onBack={() => handleNavigateHome('projects')}
                onOpenStudy={handleOpenStudy}
              />
            ) : (
              <>
                <Hero onScrollTo={handleNavigateHome} />
                <ArchitectureShowcaseSection />
                <KineticBand
                  primaryText="BEYOND THE CODE."
                  outlineText="AGENTIC AI · RAG · SYSTEMS"
                  theme="ivory"
                />
                <SelectedProjectsSection onOpenStudy={handleOpenStudy} />
                <KineticBand
                  primaryText="ENGINEERED FOR REALITY."
                  outlineText="OBSERVABILITY · GUARDRAILS · SCALE"
                  theme="charcoal"
                />
                <CommandCentreSection />
                <ExperienceSection onOpenStudy={handleOpenStudy} />
                <ExpertiseSection />
                <ContactSection />
              </>
            )}
          </main>
        </div>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}

export default App;
