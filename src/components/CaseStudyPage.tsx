import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  AlertTriangle,
  X,
  ZoomIn,
} from 'lucide-react';
import { CaseStudy, ALL_CASE_STUDIES } from '../data/caseStudies';
import { ArchitectureDiagram } from './ArchitectureDiagram';

interface CaseStudyPageProps {
  study: CaseStudy;
  onBack: () => void;
  onOpenStudy: (slug: string) => void;
}

export const CaseStudyPage: React.FC<CaseStudyPageProps> = ({ study, onBack, onOpenStudy }) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const currentIdx = ALL_CASE_STUDIES.findIndex((c) => c.slug === study.slug);
  const nextStudy = ALL_CASE_STUDIES[(currentIdx + 1) % ALL_CASE_STUDIES.length];

  return (
    <article className="pt-24 pb-24 bg-[#F8F7F4] text-[#0E1015]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Back Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-mono text-[#3D424D] hover:text-[#0E1015] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </button>

          <span className="text-[11px] font-mono uppercase tracking-widest px-3 py-1 rounded-full border border-[#E2DFD7] bg-white text-[#3D424D]">
            {study.classification}
          </span>
        </div>

        {/* Title Header */}
        <header className="max-w-4xl mb-10">
          <h1 className="font-serif text-4xl sm:text-6xl font-medium tracking-tight leading-[1.06] text-[#0E1015]">
            {study.title}
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-[#3D424D] leading-relaxed max-w-3xl">
            {study.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {study.liveUrl && (
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0E1015] text-[#F8F7F4] text-xs font-mono font-medium hover:bg-[#D97706] transition-colors"
              >
                <span>Open Live Application</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
            <span className="px-3.5 py-2 rounded-full bg-[#F0EEE9] text-[#0E1015] text-xs font-mono">
              {study.status}
            </span>
          </div>
        </header>

        {/* Key Metadata Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-[#E2DFD7] py-6 gap-6 mb-12">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-[#6B7280]">Organization</div>
            <div className="text-sm font-semibold mt-1">{study.organization}</div>
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-[#6B7280]">Domain</div>
            <div className="text-sm font-semibold mt-1">{study.domain}</div>
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-[#6B7280]">Timeline</div>
            <div className="text-sm font-semibold mt-1">{study.period}</div>
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-[#6B7280]">Status</div>
            <div className="text-sm font-semibold mt-1">{study.status}</div>
          </div>
        </div>

        {/* Cover Screenshot */}
        {study.coverImage && (
          <figure className="mb-14">
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              className="group relative block w-full overflow-hidden rounded-2xl border border-[#E2DFD7] bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-[#D97706]"
            >
              <img
                src={study.coverImage}
                alt={study.coverAlt || study.title}
                className="w-full h-auto object-cover"
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0E1015]/80 text-white text-[11px] font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-3.5 h-3.5" />
                Inspect Full Size
              </span>
            </button>
          </figure>
        )}

        {/* Quick Facts Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {study.metrics.map((m) => (
            <div key={m.label} className="p-5 rounded-xl bg-white border border-[#E2DFD7]">
              <div className="text-[10px] font-mono uppercase tracking-widest text-[#6B7280]">
                {m.label}
              </div>
              <div className="text-base sm:text-lg font-bold tracking-tight mt-1.5 text-[#0E1015]">
                {m.value}
              </div>
            </div>
          ))}
        </div>

        {/* Core Engineering Capabilities & Supporting Stack */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
          <div className="lg:col-span-7 p-6 rounded-2xl bg-white border border-[#E2DFD7]">
            <h2 className="text-[10px] font-mono uppercase tracking-widest text-[#D97706] font-semibold mb-3">
              Core Engineering Capabilities
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
              {study.coreCapabilities.map((cap) => (
                <li key={cap} className="text-sm font-medium text-[#0E1015] flex items-start gap-2 leading-snug">
                  <span className="text-[#D97706] font-mono mt-0.5">—</span>
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 p-6 rounded-2xl bg-[#F0EEE9] border border-[#E2DFD7]">
            <h2 className="text-[10px] font-mono uppercase tracking-widest text-[#6B7280] font-semibold mb-3">
              Supporting Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {study.supportingStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-full bg-white border border-[#E2DFD7] text-[11px] font-mono text-[#3D424D]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Problem & Approach */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-6 space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#D97706] font-semibold">
              01 · Business Problem
            </h2>
            <p className="text-base text-[#3D424D] leading-relaxed">{study.problem}</p>
          </div>
          <div className="lg:col-span-6 space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#D97706] font-semibold">
              02 · Engineering Approach
            </h2>
            <p className="text-base text-[#3D424D] leading-relaxed">{study.approach}</p>
          </div>
        </section>

        {/* Interactive Architecture Diagram */}
        <section className="mb-16">
          <div className="mb-5">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#D97706] font-semibold">
              03 · System Architecture
            </h2>
            <p className="text-sm text-[#3D424D] mt-1">
              Click any node to inspect its verified responsibility and boundary.
            </p>
          </div>
          <ArchitectureDiagram
            title={study.architecture.title}
            subtitle={study.architecture.subtitle}
            nodes={study.architecture.nodes}
            edges={study.architecture.edges}
            dark={true}
          />
        </section>

        {/* Real Product Screenshots Gallery */}
        {study.screenshots.length > 1 && (
          <section className="mb-16">
            <div className="mb-6">
              <h2 className="text-xs font-mono uppercase tracking-widest text-[#D97706] font-semibold">
                04 · Captured Interface Evidence
              </h2>
              <p className="text-sm text-[#3D424D] mt-1">
                Actual read-only captures from the live deployment. Click any screenshot to zoom.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {study.screenshots.slice(1).map((shot, idx) => (
                <figure
                  key={shot.src}
                  className={`flex flex-col ${shot.aspect === 'portrait' ? 'md:row-span-2' : ''}`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx + 1)}
                    className="group relative overflow-hidden rounded-xl border border-[#E2DFD7] bg-white focus:outline-none focus:ring-2 focus:ring-[#D97706] flex-1"
                  >
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.aspect === 'portrait' ? 780 : 1920}
                      height={shot.aspect === 'portrait' ? 1688 : 799}
                      loading="lazy"
                      className={`w-full ${
                        shot.aspect === 'portrait'
                          ? 'object-contain bg-[#111318] max-h-[680px]'
                          : 'aspect-[1920/799] object-contain bg-[#F0EEE9]'
                      }`}
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0E1015]/80 text-white text-[10px] font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-3 h-3" />
                      Zoom
                    </span>
                  </button>
                  <figcaption className="mt-2.5 text-xs font-mono text-[#6B7280] leading-relaxed">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Implementation, Reliability & Outcomes */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <div className="p-7 rounded-2xl bg-white border border-[#E2DFD7]">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#D97706] font-semibold mb-4">
              Implementation Details
            </h2>
            <ul className="space-y-3">
              {study.implementationHighlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#3D424D] leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-[#0E1015] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <div className="p-7 rounded-2xl bg-white border border-[#E2DFD7]">
              <h2 className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D97706] font-semibold mb-4">
                <ShieldCheck className="w-4 h-4" />
                Reliability &amp; Safety Controls
              </h2>
              <ul className="space-y-2.5">
                {study.reliabilityControls.map((item, idx) => (
                  <li key={idx} className="text-sm text-[#3D424D] leading-relaxed flex items-start gap-2">
                    <span className="text-[#D97706] font-mono">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-7 rounded-2xl bg-[#111318] text-[#F8F7F4] border border-[#272C37]">
              <h2 className="text-xs font-mono uppercase tracking-widest text-[#F59E0B] font-semibold mb-3">
                Verified Outcomes
              </h2>
              <ul className="space-y-2">
                {study.verifiedOutcomes.map((item, idx) => (
                  <li key={idx} className="text-sm text-zinc-200 leading-relaxed flex items-start gap-2">
                    <span className="text-[#F59E0B] font-mono">+</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Honest Evidence & Limitations Disclosure */}
        <section className="p-6 sm:p-8 rounded-2xl bg-[#F0EEE9] border border-[#E2DFD7] mb-16">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#0E1015] font-semibold mb-2">
            <AlertTriangle className="w-4 h-4 text-[#D97706]" />
            <span>Evidence Scope &amp; Technical Limitations</span>
          </div>
          <p className="text-sm font-medium text-[#0E1015] mb-3">
            Verified from: <span className="font-normal text-[#3D424D]">{study.limitationsAndEvidence.verifiedFrom}</span>
          </p>
          <ul className="space-y-1.5 text-xs font-mono text-[#3D424D] leading-relaxed">
            {study.limitationsAndEvidence.notes.map((n, i) => (
              <li key={i}>• {n}</li>
            ))}
          </ul>
          {study.limitationsAndEvidence.pendingSourceVerification && (
            <div className="mt-4 pt-4 border-t border-[#E2DFD7]">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#6B7280] font-semibold mb-1.5">
                Pending Source-Code Verification (Not Claimed Above)
              </div>
              <ul className="space-y-1 text-xs font-mono text-[#6B7280]">
                {study.limitationsAndEvidence.pendingSourceVerification.map((p, i) => (
                  <li key={i}>— {p}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Supporting Stack & Next Case Study */}
        <div className="flex flex-wrap gap-2 mb-12">
          {study.supportingStack.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full bg-white border border-[#E2DFD7] text-xs font-mono text-[#6B7280]"
            >
              {tag}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onOpenStudy(nextStudy.slug)}
          className="w-full p-7 rounded-2xl bg-[#111318] text-[#F8F7F4] hover:bg-[#191C24] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left group"
        >
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#F59E0B]">
              Next Case Study · {nextStudy.classification}
            </div>
            <div className="font-serif text-2xl sm:text-3xl mt-1">{nextStudy.title}</div>
          </div>
          <span className="inline-flex items-center gap-2 text-xs font-mono text-zinc-300 group-hover:text-[#F59E0B] transition-colors shrink-0">
            <span>Read Case Study</span>
            <ArrowRight className="w-4 h-4" />
          </span>
        </button>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && study.screenshots[lightboxIndex] && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white"
            aria-label="Close image preview"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="max-w-6xl w-full max-h-[90vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={study.screenshots[lightboxIndex].src}
              alt={study.screenshots[lightboxIndex].alt}
              className="max-h-[80vh] w-auto rounded-lg shadow-2xl object-contain"
            />
            <p className="mt-4 text-xs font-mono text-zinc-300 text-center max-w-3xl">
              {study.screenshots[lightboxIndex].caption}
            </p>
          </div>
        </div>
      )}
    </article>
  );
};
