import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SELECTED_PROJECTS, ENTERPRISE_CASE_STUDIES } from '../data/caseStudies';
import { DeviceMockup3D } from './DeviceMockup3D';
import { MagneticButton } from './MagneticButton';

interface SelectedProjectsSectionProps {
  onOpenStudy: (slug: string) => void;
}

export const SelectedProjectsSection: React.FC<SelectedProjectsSectionProps> = ({ onOpenStudy }) => {
  const [bsrView, setBsrView] = useState<'workspace' | 'assistant'>('workspace');
  const [thuliView, setThuliView] = useState<'hero' | 'woman' | 'checkout'>('hero');

  const thuliDesktopSrc =
    thuliView === 'woman'
      ? '/assets/projects/thuli/campaign-woman.png'
      : thuliView === 'checkout'
      ? '/assets/projects/thuli/checkout.png'
      : '/assets/projects/thuli/hero-desktop.png';

  const bsrDesktopSrc =
    bsrView === 'assistant'
      ? '/assets/projects/bsr/ai-assistant-modal.png'
      : '/assets/projects/bsr/workspace-redacted.png';

  return (
    <section id="projects" className="py-24 bg-[#F7F6F2] text-[#141518] border-t border-[#DDD9CE]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-20">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C58A28] font-semibold mb-3">
              02 / Selected Engineering Projects
            </div>
            <h2
              className="font-poster uppercase text-[#141518] tracking-[-0.02em] leading-[0.88]"
              style={{ fontSize: 'clamp(3.2rem, 9vw, 8.4rem)' }}
            >
              SELECTED <span className="text-[#C58A28]">WORKS.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#3D414A] leading-relaxed">
            Independent Engineering Projects separated from formal employment. Every mockup displays actual read-only screenshots from live deployments — hover to tilt, or click to read the full case study.
          </p>
        </div>

        {/* 3D Floating Mockup Feature Spreads */}
        <div className="space-y-24">
          {SELECTED_PROJECTS.map((project, index) => {
            const isBsr = project.slug === 'bsr-billing';
            const isThuli = project.slug === 'thuli-aroma';

            return (
              <div
                key={project.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-24 border-b border-[#DDD9CE] last:border-b-0 last:pb-0"
              >
                {/* 3D Device Showcase Column */}
                <div className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <DeviceMockup3D
                    desktopSrc={isBsr ? bsrDesktopSrc : thuliDesktopSrc}
                    desktopAlt={project.coverAlt || project.title}
                    mobileSrc={isThuli ? '/assets/projects/thuli/hero-mobile.png' : undefined}
                    mobileAlt="THULI Authentic Aroma mobile hero 390x844"
                    accentLabel={isBsr ? 'BSR Agency · Live Verified (Redacted)' : 'thuli.online · Desktop + Mobile'}
                    onClick={() => onOpenStudy(project.slug)}
                  />

                  {/* Interactive Screen Switcher */}
                  <div className="mt-8 flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#5C616B] mr-1">
                      Preview Screen:
                    </span>
                    {isBsr ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setBsrView('workspace')}
                          className={`px-3 py-1 rounded-full text-[11px] font-mono transition-colors ${
                            bsrView === 'workspace'
                              ? 'bg-[#141518] text-[#F7F6F2]'
                              : 'bg-white border border-[#DDD9CE] text-[#3D414A] hover:border-[#141518]'
                          }`}
                        >
                          Manual Billing (Redacted)
                        </button>
                        <button
                          type="button"
                          onClick={() => setBsrView('assistant')}
                          className={`px-3 py-1 rounded-full text-[11px] font-mono transition-colors ${
                            bsrView === 'assistant'
                              ? 'bg-[#141518] text-[#F7F6F2]'
                              : 'bg-white border border-[#DDD9CE] text-[#3D414A] hover:border-[#141518]'
                          }`}
                        >
                          AI Assistant (EN · தமிழ் · Tanglish)
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => setThuliView('hero')}
                          className={`px-3 py-1 rounded-full text-[11px] font-mono transition-colors ${
                            thuliView === 'hero'
                              ? 'bg-[#141518] text-[#F7F6F2]'
                              : 'bg-white border border-[#DDD9CE] text-[#3D414A] hover:border-[#141518]'
                          }`}
                        >
                          Hero
                        </button>
                        <button
                          type="button"
                          onClick={() => setThuliView('woman')}
                          className={`px-3 py-1 rounded-full text-[11px] font-mono transition-colors ${
                            thuliView === 'woman'
                              ? 'bg-[#141518] text-[#F7F6F2]'
                              : 'bg-white border border-[#DDD9CE] text-[#3D414A] hover:border-[#141518]'
                          }`}
                        >
                          Editorial Campaign
                        </button>
                        <button
                          type="button"
                          onClick={() => setThuliView('checkout')}
                          className={`px-3 py-1 rounded-full text-[11px] font-mono transition-colors ${
                            thuliView === 'checkout'
                              ? 'bg-[#141518] text-[#F7F6F2]'
                              : 'bg-white border border-[#DDD9CE] text-[#3D414A] hover:border-[#141518]'
                          }`}
                        >
                          Checkout Flow
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {/* Editorial Engineering Narrative Column */}
                <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-[#5C616B] mb-3">
                    <span className="text-[#C58A28] font-bold">0{index + 1}</span>
                    <span>·</span>
                    <span>{project.classification}</span>
                  </div>

                  <h3 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] leading-[1.08]">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-sm sm:text-[15px] text-[#3D414A] leading-relaxed">
                    {project.summary}
                  </p>

                  {/* Verified Metrics */}
                  <div className="grid grid-cols-2 gap-4 my-6 py-5 border-y border-[#DDD9CE]">
                    {project.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#5C616B]">
                          {m.label}
                        </div>
                        <div className="text-xs sm:text-sm font-semibold text-[#141518] mt-1">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Two-Level Presentation */}
                  <div className="space-y-4 mb-7">
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#C58A28] font-semibold mb-2">
                        Core Engineering Capabilities
                      </div>
                      <ul className="space-y-1.5">
                        {project.coreCapabilities.slice(0, 4).map((cap) => (
                          <li key={cap} className="text-xs sm:text-[13px] font-medium text-[#141518] flex items-start gap-2">
                            <span className="text-[#C58A28] font-mono mt-0.5">—</span>
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#5C616B] font-semibold mb-1.5">
                        Supporting Technology Stack
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.supportingStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-0.5 rounded-full bg-white border border-[#DDD9CE] text-[11px] font-mono text-[#5C616B]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Magnetic Actions */}
                  <div className="flex flex-wrap items-center gap-3">
                    <MagneticButton
                      type="button"
                      strength={0.22}
                      onClick={() => onOpenStudy(project.slug)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141518] text-[#F7F6F2] text-xs font-mono uppercase tracking-[0.1em] hover:bg-[#C58A28] transition-colors"
                    >
                      <span>Open Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </MagneticButton>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#DDD9CE] bg-white text-xs font-mono uppercase tracking-[0.1em] text-[#141518] hover:border-[#141518] transition-colors"
                      >
                        <span>Live Site</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Enterprise Systems Row */}
        <div className="mt-20 pt-14 border-t border-[#DDD9CE]">
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#5C616B] font-semibold mb-6">
            Enterprise Case Studies (From Formal Employment — No Confidential Assets)
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ENTERPRISE_CASE_STUDIES.map((cs) => (
              <button
                key={cs.id}
                type="button"
                onClick={() => onOpenStudy(cs.slug)}
                className="text-left p-6 rounded-2xl bg-white border border-[#DDD9CE] hover:border-[#C58A28] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between gap-4 group shadow-[0_8px_24px_-16px_rgba(20,21,24,0.18)]"
              >
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#C58A28] font-semibold">
                    {cs.domain}
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#141518] mt-2 leading-snug">
                    {cs.title}
                  </h3>
                  <p className="text-xs font-mono text-[#5C616B] mt-2">
                    {cs.organization} · {cs.period}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#141518] group-hover:text-[#C58A28] transition-colors">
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
