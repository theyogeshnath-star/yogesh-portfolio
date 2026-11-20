import React from 'react';
import { ArrowUp } from 'lucide-react';
import profileData from '../data/profile.json';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-zinc-850 bg-[#0A0A0A] text-zinc-400 text-xs font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand info */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-yellow/40 flex items-center justify-center font-bold text-yellow">
              YN
            </div>
            <div>
              <div className="text-white font-semibold">{profileData.name}</div>
              <div className="text-[11px] text-zinc-500">Agentic AI &amp; RAG Engineer · Chennai, India</div>
            </div>
          </div>

          {/* Center Status */}
          <div className="flex items-center gap-2 text-[11px] text-zinc-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>AI Systems Operational • Data-Driven Engine</span>
          </div>

          {/* Copyright & Scroll to Top */}
          <div className="flex items-center gap-4">
            <span className="text-zinc-500">© 2026 Yogesh Nath S.</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-yellow transition-colors"
              title="Scroll to Top"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
};