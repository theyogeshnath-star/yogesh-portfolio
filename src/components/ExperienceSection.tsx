import React from 'react';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import experienceData from '../data/experience.json';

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
  const entries = experienceData as ExperienceEntry[];

  return (
    <section id="experience" className="py-24 border-t border-[#E2DFD7] bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div>
            <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#D97706] font-semibold mb-3">
              02 / Professional Experience
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#0E1015] leading-[1.08]">
              4.2 years of formal AI engineering.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#3D424D] leading-relaxed">
            Chronological employment history maintained separately from Selected Engineering Projects.
            Confidential employer source code, data, and internal screenshots are never disclosed.
          </p>
        </div>

        {/* Clean Editorial Timeline */}
        <div className="divide-y divide-[#E2DFD7] border-t border-b border-[#E2DFD7]">
          {entries.map((entry) => {
            const caseSlug = EXPERIENCE_TO_CASE_STUDY[entry.id];
            return (
              <div
                key={entry.id}
                className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
              >
                {/* Left Column: Date & Duration */}
                <div className="lg:col-span-3 space-y-1.5">
                  <div className="text-sm font-mono font-semibold text-[#0E1015]">
                    {entry.period}
                  </div>
                  <div className="text-xs font-mono text-[#6B7280]">{entry.duration}</div>
                  {entry.badge && (
                    <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full bg-[#FEF3C7] text-[#92400E] text-[10px] font-mono font-semibold">
                      {entry.badge}
                    </span>
                  )}
                </div>

                {/* Right Column: Role & Verified Responsibilities */}
                <div className="lg:col-span-9 space-y-4">
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-[#6B7280]">
                      {entry.domain}
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#0E1015] mt-1">
                      {entry.role} — <span className="font-sans font-semibold text-xl sm:text-2xl">{entry.company}</span>
                    </h3>
                    {entry.client && (
                      <div className="text-xs font-mono text-[#6B7280] mt-1">
                        Client engagement: <span className="text-[#0E1015] font-medium">{entry.client}</span>
                      </div>
                    )}
                  </div>

                  <p className="text-sm sm:text-base text-[#3D424D] leading-relaxed max-w-3xl">
                    {entry.shortDescription}
                  </p>

                  {entry.highlights && entry.highlights.length > 0 && (
                    <ul className="space-y-2 max-w-3xl">
                      {entry.highlights.map((h, i) => (
                        <li key={i} className="text-sm text-[#3D424D] flex items-start gap-2.5 leading-relaxed">
                          <span className="text-[#D97706] font-mono mt-0.5">—</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {entry.confidentialityNote && (
                    <div className="inline-flex items-start gap-2 px-3.5 py-2 rounded-lg bg-[#F8F7F4] border border-[#E2DFD7] text-[11px] font-mono text-[#6B7280]">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
                      <span>{entry.confidentialityNote}</span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {(entry.technologies ?? []).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-md bg-[#F8F7F4] border border-[#E2DFD7] text-[11px] font-mono text-[#3D424D]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {caseSlug && (
                      <button
                        type="button"
                        onClick={() => onOpenStudy(caseSlug)}
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#0E1015] hover:text-[#D97706] transition-colors shrink-0"
                      >
                        <span>View Architecture Case Study</span>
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
