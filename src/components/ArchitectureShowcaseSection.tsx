import React, { useState } from 'react';
import { ALL_CASE_STUDIES } from '../data/caseStudies';
import { ArchitectureDiagram } from './ArchitectureDiagram';

const FEATURED_BLUEPRINTS = ALL_CASE_STUDIES.filter((cs) =>
  ['bsr-billing', 'thuli-aroma', 'geojit-wealth', 'cerner-rag'].includes(cs.slug)
);

export const ArchitectureShowcaseSection: React.FC = () => {
  const [activeSlug, setActiveSlug] = useState<string>(FEATURED_BLUEPRINTS[0]?.slug ?? 'bsr-billing');
  const active = FEATURED_BLUEPRINTS.find((c) => c.slug === activeSlug) ?? FEATURED_BLUEPRINTS[0];

  return (
    <section id="architecture" className="py-24 bg-[#111318] text-[#F8F7F4] border-t border-[#272C37]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#F59E0B] font-semibold mb-3">
              03 / Interactive Architecture Blueprints
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight leading-[1.08]">
              Verified data flows &amp; safety boundaries.
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400 leading-relaxed">
            Switch between deployed independent systems and enterprise AI workflows. Components pending source access are explicitly dashed.
          </p>
        </div>

        {/* Selector Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {FEATURED_BLUEPRINTS.map((bp) => {
            const isActive = bp.slug === activeSlug;
            return (
              <button
                key={bp.slug}
                type="button"
                onClick={() => setActiveSlug(bp.slug)}
                className={`px-4 py-2 rounded-full text-xs font-mono transition-colors ${
                  isActive
                    ? 'bg-[#F59E0B] text-[#0E1015] font-semibold'
                    : 'bg-[#191C24] text-zinc-300 border border-[#272C37] hover:border-zinc-500'
                }`}
              >
                {bp.title.split('—')[0].split('(')[0].trim()}
              </button>
            );
          })}
        </div>

        <ArchitectureDiagram
          title={active.architecture.title}
          subtitle={active.architecture.subtitle}
          nodes={active.architecture.nodes}
          edges={active.architecture.edges}
          dark={true}
        />
      </div>
    </section>
  );
};
