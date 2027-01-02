import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Layers, Rotate3D } from 'lucide-react';
import { ALL_CASE_STUDIES } from '../data/caseStudies';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { ARCH_3D_NODES } from '../data/architecture3d';

const InteractiveArchitecture3D = lazy(() => import('./InteractiveArchitecture3D'));

const FEATURED_BLUEPRINTS = ALL_CASE_STUDIES.filter((cs) =>
  ['bsr-billing', 'thuli-aroma', 'geojit-wealth', 'cerner-rag'].includes(cs.slug)
);

export const ArchitectureShowcaseSection: React.FC = () => {
  const [selected3DId, setSelected3DId] = useState<string>('agents');
  const [show3D, setShow3D] = useState<boolean>(false);
  const [activeSlug, setActiveSlug] = useState<string>(FEATURED_BLUEPRINTS[0]?.slug ?? 'bsr-billing');
  const [showBlueprint, setShowBlueprint] = useState<boolean>(false);

  useEffect(() => {
    const isSmall = window.innerWidth < 768;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isSmall && !reduced) setShow3D(true);
  }, []);

  const activeNode = ARCH_3D_NODES.find((n) => n.id === selected3DId) ?? ARCH_3D_NODES[0];
  const activeBlueprint = FEATURED_BLUEPRINTS.find((c) => c.slug === activeSlug) ?? FEATURED_BLUEPRINTS[0];

  return (
    <section id="architecture" className="py-24 bg-[#141518] text-[#F7F6F2] border-t border-[#2C3039] relative overflow-hidden">
      <div className="absolute inset-0 charcoal-grid opacity-55 pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C58A28] font-semibold mb-3">
              01 / Interactive AI Architecture
            </div>
            <h2
              className="font-poster uppercase text-[#F7F6F2] tracking-[-0.02em] leading-[0.88]"
              style={{ fontSize: 'clamp(3rem, 8.2vw, 7.6rem)' }}
            >
              AI <span className="text-stroke-amber">ARCHITECTURE.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400 leading-relaxed">
            Drag to orbit the 3D system graph and click any node to inspect how input, agents, LLMs, retrieval, memory, tools, guardrails, and output fit together.
          </p>
        </div>

        {/* 3D Interactive Stage */}
        <div className="rounded-3xl border border-[#2C3039] bg-[#181A20] overflow-hidden shadow-2xl">
          {/* Top toolbar */}
          <div className="px-5 sm:px-6 py-3.5 border-b border-[#2C3039] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-zinc-400">
              <Rotate3D className="w-4 h-4 text-[#C58A28]" />
              <span>{show3D ? 'WebGL 3D Graph · Drag to Rotate · Click Any Node' : 'Interactive Node Inspector'}</span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {ARCH_3D_NODES.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => setSelected3DId(n.id)}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider transition-colors ${
                    n.id === selected3DId
                      ? 'bg-[#C58A28] text-[#141518] font-semibold'
                      : 'bg-[#23262E] text-zinc-300 hover:bg-[#2C3039]'
                  }`}
                >
                  {n.short}
                </button>
              ))}
            </div>
          </div>

          {/* WebGL Canvas (Desktop) or Lightweight Interactive Grid (Mobile / Reduced Motion) */}
          {show3D ? (
            <div className="h-[420px] sm:h-[470px] w-full bg-[radial-gradient(ellipse_at_center,rgba(197,138,40,0.12)_0%,transparent_65%)]">
              <Suspense
                fallback={
                  <div className="w-full h-full flex items-center justify-center text-xs font-mono text-zinc-500">
                    Loading 3D Architecture…
                  </div>
                }
              >
                <InteractiveArchitecture3D selectedId={selected3DId} onSelect={setSelected3DId} />
              </Suspense>
            </div>
          ) : (
            <div className="p-5 grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#141518]">
              {ARCH_3D_NODES.map((n, i) => {
                const active = n.id === selected3DId;
                return (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setSelected3DId(n.id)}
                    className={`text-left p-4 rounded-xl border transition-all ${
                      active
                        ? 'bg-[#23262E] border-[#C58A28]'
                        : 'bg-[#1B1D22] border-[#2C3039] hover:border-zinc-500'
                    }`}
                  >
                    <div className="text-[10px] font-mono text-[#C58A28]">0{i + 1} · {n.layer}</div>
                    <div className="text-sm font-bold text-[#F7F6F2] mt-1">{n.label}</div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Synchronized Node Details Footer */}
          <div className="px-6 py-6 border-t border-[#2C3039] bg-[#141518] grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5">
              <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#C58A28] font-semibold">
                {activeNode.layer}
              </div>
              <h3 className="font-display font-bold text-2xl mt-1">{activeNode.label}</h3>
              <p className="text-sm text-zinc-300 mt-2 leading-relaxed">{activeNode.summary}</p>
            </div>

            <div className="lg:col-span-7 lg:pl-6 lg:border-l border-[#2C3039] space-y-2.5">
              {activeNode.details.map((d, i) => (
                <div key={i} className="text-xs sm:text-[13px] font-mono text-zinc-300 flex items-start gap-2.5 leading-relaxed">
                  <span className="text-[#C58A28] mt-0.5">—</span>
                  <span>{d}</span>
                </div>
              ))}
              <div className="pt-2 text-[11px] font-mono text-zinc-500">
                Verified in portfolio: <span className="text-[#E3B058]">{activeNode.portfolioLink}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Toggleable Verified Project Blueprints Drawer */}
        <div className="mt-8">
          <button
            type="button"
            onClick={() => setShowBlueprint((v) => !v)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#2C3039] bg-[#1B1D22] text-xs font-mono uppercase tracking-[0.1em] text-zinc-200 hover:border-[#C58A28] transition-colors"
          >
            <Layers className="w-3.5 h-3.5 text-[#C58A28]" />
            <span>{showBlueprint ? 'Hide Verified Project Blueprints' : 'Inspect Verified Project Blueprints (BSR · THULI · Geojit · Cerner)'}</span>
          </button>

          {showBlueprint && (
            <div className="mt-6">
              <div className="flex flex-wrap gap-2 mb-5">
                {FEATURED_BLUEPRINTS.map((bp) => {
                  const isActive = bp.slug === activeSlug;
                  return (
                    <button
                      key={bp.slug}
                      type="button"
                      onClick={() => setActiveSlug(bp.slug)}
                      className={`px-4 py-2 rounded-full text-xs font-mono transition-colors ${
                        isActive
                          ? 'bg-[#C58A28] text-[#141518] font-semibold'
                          : 'bg-[#1B1D22] text-zinc-300 border border-[#2C3039] hover:border-zinc-500'
                      }`}
                    >
                      {bp.title.split('—')[0].split('(')[0].trim()}
                    </button>
                  );
                })}
              </div>

              <ArchitectureDiagram
                title={activeBlueprint.architecture.title}
                subtitle={activeBlueprint.architecture.subtitle}
                nodes={activeBlueprint.architecture.nodes}
                edges={activeBlueprint.architecture.edges}
                dark={true}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
