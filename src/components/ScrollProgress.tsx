import React, { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'top', label: 'Hero' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'projects', label: 'Projects' },
  { id: 'command-centre', label: 'Command Centre' },
  { id: 'experience', label: 'Experience' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'contact', label: 'Contact' },
];

interface ScrollProgressProps {
  onNavigate: (id: string) => void;
  visible: boolean;
}

export const ScrollProgress: React.FC<ScrollProgressProps> = ({ onNavigate, visible }) => {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('top');

  useEffect(() => {
    if (!visible) return;
    const onScroll = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <>
      {/* Top 2px Amber Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none origin-left bg-[#C58A28]"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      {/* Minimal Floating Section Indicator Dots (xl desktop only) */}
      <nav
        aria-label="Section progress"
        className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col gap-3 items-end"
      >
        {SECTIONS.map((s) => {
          const isActive = activeId === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => onNavigate(s.id)}
              className="group flex items-center gap-2 focus:outline-none"
              aria-label={`Jump to ${s.label}`}
            >
              <span
                className={`text-[10px] font-mono uppercase tracking-[0.14em] px-2 py-0.5 rounded-full transition-all duration-200 ${
                  isActive
                    ? 'opacity-100 bg-[#141518] text-[#F7F6F2]'
                    : 'opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 bg-[#F7F6F2]/90 text-[#141518] border border-[#DDD9CE]'
                }`}
              >
                {s.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-2.5 h-2.5 bg-[#C58A28] ring-4 ring-[#C58A28]/20'
                    : 'w-1.5 h-1.5 bg-[#5C616B]/50 group-hover:bg-[#C58A28]'
                }`}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
};
