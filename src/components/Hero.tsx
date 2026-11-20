import React, { useEffect, useRef } from 'react';
import { FileText, ArrowDown, MapPin, Sparkles, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import profileData from '../data/profile.json';

interface HeroProps {
  onExploreMap: () => void;
}

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export const Hero: React.FC<HeroProps> = ({ onExploreMap }) => {
  const metricRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const el = metricRef.current;
      if (!el) return;
      el.style.transform = `translateY(${window.scrollY * 0.05}px)`;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header id="top" className="relative pt-36 pb-20 overflow-hidden bg-canvas">
      {/* Subtle atmospheric ambient warm radial bloom */}
      <div
        className="absolute inset-x-0 top-0 h-96 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 50% at 50% -10%, rgba(250,204,21,0.08) 0%, rgba(0,0,0,0.02) 50%, transparent 80%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Eyebrow Status Pill */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-wrap items-center gap-3 mb-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-900 font-mono text-xs">
            <span className="w-2 h-2 rounded-full bg-yellow animate-pulse" />
            <span className="font-semibold tracking-wide">AUTONOMOUS MULTI-AGENT SYSTEMS · PRODUCTION RAG</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-zinc-200 text-zinc-600 font-mono text-xs shadow-sm">
            <MapPin className="w-3.5 h-3.5 text-zinc-800" />
            <span>{profileData.location}</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Core Value Headline */}
          <motion.div
            className="lg:col-span-8"
            variants={container}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              variants={item}
              className="font-display font-black text-5xl sm:text-7xl md:text-8xl text-black tracking-tight leading-[1.04]"
            >
              Yogesh <br />
              <span className="relative inline-block text-black">
                Nath S.
                <span className="absolute bottom-2 left-0 right-0 h-3 sm:h-4 bg-yellow/40 -z-10 rounded-sm" />
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 text-lg sm:text-xl text-zinc-700 max-w-2xl font-normal leading-relaxed"
            >
              Building autonomous multi-agent workflows, production RAG architectures, and verified enterprise LLM pipelines.
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={onExploreMap}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-yellow hover:bg-yellow-warm text-black font-bold text-sm transition-all duration-200 shadow-sm font-mono hover:scale-102"
              >
                <Sparkles className="w-4 h-4" />
                <span>Explore AI System Map</span>
                <ArrowDown className="w-4 h-4 animate-bounce" />
              </button>
              
              <a
                href="/resume.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-zinc-50 text-zinc-900 border border-zinc-300 hover:border-black font-mono text-sm transition-all duration-200 shadow-sm"
              >
                <FileText className="w-4 h-4 text-zinc-700" />
                <span>View Full Resume ↗</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column: High-Impact Metric Card */}
          <div className="lg:col-span-4" ref={metricRef}>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl p-6 bg-white border border-zinc-200/90 shadow-sm"
            >
              <div className="flex items-center justify-between mb-2 pb-2 border-b border-zinc-100">
                <div className="flex items-center gap-1.5 text-zinc-900 font-mono text-xs uppercase tracking-wider font-semibold">
                  <ShieldCheck className="w-4 h-4 text-yellow-warm" />
                  <span>Verified Credentials</span>
                </div>
                <span className="text-[10px] font-mono text-zinc-400">4y 1m Exp</span>
              </div>

              <p className="font-display font-medium text-zinc-800 text-sm leading-snug mt-2">
                Production AI backed by human-in-the-loop governance.
              </p>
              
              <div className="grid grid-cols-2 gap-2.5 mt-5 pt-4 border-t border-zinc-100">
                {[
                  { val: profileData.experienceYears, label: 'Production Exp' },
                  { val: '3 Domains', label: 'FinTech · Health · Retail' },
                  { val: 'RAG Systems', label: 'Vector Grounding' },
                  { val: 'Agentic AI', label: 'LangGraph StateGraphs' },
                ].map((m, i) => (
                  <div key={i} className="p-3 rounded-xl bg-zinc-50 border border-zinc-200/70 hover:border-yellow transition-colors">
                    <div className="font-display font-bold text-xl sm:text-2xl text-black">{m.val}</div>
                    <div className="text-[10px] text-zinc-500 font-mono mt-0.5">{m.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

      </div>
    </header>
  );
};
