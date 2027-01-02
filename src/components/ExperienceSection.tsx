import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import experienceData from '../data/experience.json';

gsap.registerPlugin(ScrollTrigger);

interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  client?: string | null;
  domain: string;
  period: string;
  duration: string;
  badge?: string;
  shortDescription: string;
  highlights?: string[];
  technologies?: string[];
  confidentialityNote?: string;
}

interface ExperienceSectionProps {
  onOpenStudy: (slug: string) => void;
}

const EXPERIENCE_TO_CASE_STUDY: Record<string, string> = {
  'geojit-agentic-ai': 'geojit-wealth',
  'marax-cerner-rag': 'cerner-rag',
  'marax-target-ai': 'target-discovery',
};

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ onOpenStudy }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const entries = experienceData as ExperienceEntry[];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.exp-row', {
        y: 34,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        stagger: 0.1,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="py-24 border-t border-[#DDD9CE] bg-white text-[#141518]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C58A28] font-semibold mb-3">
              04 / Professional Experience
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.03em] leading-[1.02]">
              4.2 years of formal <span className="font-serif italic font-normal text-[#C58A28]">AI engineering.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#3D414A] leading-relaxed">
            Verified employment history maintained separately from Selected Engineering Projects. Confidential employer source code, data, and internal screenshots are never disclosed.
          </p>
        </div>

        <div className="divide-y divide-[#DDD9CE] border-t border-b border-[#DDD9CE]">
          {entries.map((entry, idx) => {
            const caseSlug = EXPERIENCE_TO_CASE_STUDY[entry.id];
            return (
              <div
                key={entry.id}
                className="exp-row py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start group"
              >
                <div className="lg:col-span-3 space-y-1.5">
                  <div className="text-[11px] font-mono text-[#C58A28] font-bold">0{idx + 1}</div>
                  <div className="text-sm font-mono font-semibold text-[#141518]">
                    {entry.period}
                  </div>
                  <div className="text-xs font-mono text-[#5C616B]">{entry.duration}</div>
                  {entry.badge && (
                    <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full bg-[#F5E9D3] text-[#7E510F] text-[10px] font-mono uppercase tracking-wider font-semibold">
                      {entry.badge}
                    </span>
                  )}
                </div>

                <div className="lg:col-span-9 space-y-4">
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#5C616B]">
                      {entry.domain}
                    </div>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#141518] mt-1 tracking-tight">
                      {entry.role} <span className="font-serif italic font-normal text-[#C58A28]">—</span>{' '}
                      <span className="font-medium text-xl sm:text-2xl">{entry.company}</span>
                    </h3>
                    {entry.client && (
                      <div className="text-xs font-mono text-[#5C616B] mt-1">
                        Client engagement: <span className="text-[#141518] font-medium">{entry.client}</span>
                      </div>
                    )}
                  </div>

                  <p className="text-sm sm:text-base text-[#3D414A] leading-relaxed max-w-3xl">
                    {entry.shortDescription}
                  </p>

                  {entry.highlights && entry.highlights.length > 0 && (
                    <ul className="space-y-2 max-w-3xl">
                      {entry.highlights.map((h, i) => (
                        <li key={i} className="text-sm text-[#3D414A] flex items-start gap-2.5 leading-relaxed">
                          <span className="text-[#C58A28] font-mono mt-0.5">—</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {entry.confidentialityNote && (
                    <div className="inline-flex items-start gap-2 px-3.5 py-2 rounded-lg bg-[#F7F6F2] border border-[#DDD9CE] text-[11px] font-mono text-[#5C616B]">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#C58A28] shrink-0 mt-0.5" />
                      <span>{entry.confidentialityNote}</span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {(entry.technologies ?? []).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-full bg-[#F7F6F2] border border-[#DDD9CE] text-[11px] font-mono text-[#3D414A]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {caseSlug && (
                      <button
                        type="button"
                        onClick={() => onOpenStudy(caseSlug)}
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#141518] hover:text-[#C58A28] transition-colors shrink-0"
                      >
                        <span>View Case Study</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
