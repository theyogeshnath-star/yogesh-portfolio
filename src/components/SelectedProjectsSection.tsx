import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SELECTED_PROJECTS, ENTERPRISE_CASE_STUDIES } from '../data/caseStudies';

interface SelectedProjectsSectionProps {
  onOpenStudy: (slug: string) => void;
}

export const SelectedProjectsSection: React.FC<SelectedProjectsSectionProps> = ({ onOpenStudy }) => {
  return (
    <section id="projects" className="py-24 border-t border-[#E2DFD7] bg-[#F8F7F4]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div>
            <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#D97706] font-semibold mb-3">
              01 / Selected Engineering Projects
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#0E1015] leading-[1.08]">
              Live products built &amp; verified end to end.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#3D424D] leading-relaxed">
            Independent Engineering Projects presented separately from formal employment history.
            All visuals below are actual captures from live production deployments.
          </p>
        </div>

        {/* Large Editorial Feature Spreads */}
        <div className="space-y-20">
          {SELECTED_PROJECTS.map((project, index) => (
            <div
              key={project.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pb-20 border-b border-[#E2DFD7] last:border-b-0 last:pb-0"
            >
              {/* Visual Column */}
              <div className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <button
                  type="button"
                  onClick={() => onOpenStudy(project.slug)}
                  className="group block w-full overflow-hidden rounded-2xl border border-[#E2DFD7] bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                >
                  <img
                    src={project.coverImage}
                    alt={project.coverAlt || project.title}
                    width={1920}
                    height={799}
                    loading="lazy"
                    className="w-full aspect-[1920/799] object-contain bg-white transition-transform duration-500 group-hover:scale-[1.015]"
                  />
                </button>

                {/* Secondary visual preview strip */}
                {project.slug === 'bsr-billing' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                    <button
                      type="button"
                      onClick={() => onOpenStudy(project.slug)}
                      className="overflow-hidden rounded-xl border border-[#E2DFD7] bg-white text-left group"
                    >
                      <img
                        src="/assets/projects/bsr/ai-assistant-modal.png"
                        alt="BSR Agency AI Assistant voice and chat modal"
                        width={1920}
                        height={799}
                        loading="lazy"
                        className="w-full aspect-[1920/799] object-contain bg-[#F0EEE9] group-hover:scale-[1.02] transition-transform duration-300"
                      />
                      <div className="px-3.5 py-2 text-[11px] font-mono text-[#6B7280]">
                        Voice &amp; Chat AI Assistant (EN · Tamil · Tanglish)
                      </div>
                    </button>
                    <div className="p-4 rounded-xl bg-white border border-[#E2DFD7] flex flex-col justify-center">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-[#D97706] font-semibold">
                        Redaction &amp; Scope Notice
                      </div>
                      <p className="text-xs text-[#3D424D] mt-1.5 leading-relaxed">
                        GSTIN and street address are redacted. Internal LLM version, database engine, and automated tests are intentionally marked pending source access.
                      </p>
                    </div>
                  </div>
                )}

                {project.slug === 'thuli-aroma' && (
                  <div className="grid grid-cols-3 gap-3 mt-4">
                    <button
                      type="button"
                      onClick={() => onOpenStudy(project.slug)}
                      className="overflow-hidden rounded-xl border border-[#E2DFD7] bg-white group"
                    >
                      <img
                        src="/assets/projects/thuli/campaign-woman.png"
                        alt="THULI editorial campaign woman posing with bottle"
                        width={1920}
                        height={799}
                        loading="lazy"
                        className="w-full aspect-[1920/799] object-contain bg-[#F0EEE9] group-hover:scale-105 transition-transform duration-300"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenStudy(project.slug)}
                      className="overflow-hidden rounded-xl border border-[#E2DFD7] bg-white group"
                    >
                      <img
                        src="/assets/projects/thuli/paati-dispatch.png"
                        alt="THULI Paati storytelling and Tamil Nadu parcel dispatch"
                        width={1920}
                        height={799}
                        loading="lazy"
                        className="w-full aspect-[1920/799] object-contain bg-[#F0EEE9] group-hover:scale-105 transition-transform duration-300"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenStudy(project.slug)}
                      className="overflow-hidden rounded-xl border border-[#E2DFD7] bg-white group"
                    >
                      <img
                        src="/assets/projects/thuli/checkout.png"
                        alt="THULI checkout page with Cashfree Payments summary"
                        width={1920}
                        height={799}
                        loading="lazy"
                        className="w-full aspect-[1920/799] object-contain bg-[#F0EEE9] group-hover:scale-105 transition-transform duration-300"
                      />
                    </button>
                  </div>
                )}
              </div>

              {/* Editorial Copy Column */}
              <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#6B7280] mb-3">
                  <span className="text-[#0E1015] font-semibold">0{index + 1}</span>
                  <span>·</span>
                  <span>{project.classification}</span>
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#0E1015] leading-[1.12]">
                  {project.title}
                </h3>

                <p className="mt-4 text-sm sm:text-base text-[#3D424D] leading-relaxed">
                  {project.summary}
                </p>

                {/* Verified Metrics Grid */}
                <div className="grid grid-cols-2 gap-3 my-6 py-5 border-y border-[#E2DFD7]">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="text-[10px] font-mono uppercase tracking-widest text-[#6B7280]">
                        {m.label}
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-[#0E1015] mt-1">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Two-Level Technical Summary */}
                <div className="mb-7 space-y-4">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-[#D97706] font-semibold mb-2">
                      Core Engineering Capabilities
                    </div>
                    <ul className="space-y-1.5">
                      {project.coreCapabilities.slice(0, 4).map((cap) => (
                        <li key={cap} className="text-xs sm:text-[13px] font-medium text-[#0E1015] flex items-start gap-2 leading-snug">
                          <span className="text-[#D97706] font-mono mt-0.5">—</span>
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-[#6B7280] font-semibold mb-1.5">
                      Supporting Technology Stack
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.supportingStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-full bg-white border border-[#E2DFD7] text-[11px] font-mono text-[#6B7280]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenStudy(project.slug)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0E1015] text-[#F8F7F4] text-xs font-mono font-medium hover:bg-[#D97706] transition-colors"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#E2DFD7] bg-white text-xs font-mono text-[#0E1015] hover:border-[#0E1015] transition-colors"
                    >
                      <span>Live Site</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Enterprise Systems Quick Access Row */}
        <div className="mt-20 pt-14 border-t border-[#E2DFD7]">
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#6B7280] font-semibold mb-6">
            Enterprise Case Studies (From Formal Employment — No Confidential Assets)
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ENTERPRISE_CASE_STUDIES.map((cs) => (
              <button
                key={cs.id}
                type="button"
                onClick={() => onOpenStudy(cs.slug)}
                className="text-left p-6 rounded-2xl bg-white border border-[#E2DFD7] hover:border-[#0E1015] transition-colors flex flex-col justify-between gap-4 group"
              >
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#D97706] font-semibold">
                    {cs.domain}
                  </div>
                  <h3 className="font-serif text-xl font-medium text-[#0E1015] mt-2 leading-snug">
                    {cs.title}
                  </h3>
                  <p className="text-xs text-[#6B7280] mt-2 leading-relaxed line-clamp-3">
                    {cs.organization} · {cs.period}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#0E1015] group-hover:text-[#D97706] transition-colors">
                  <span>Open Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
