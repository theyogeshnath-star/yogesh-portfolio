import React from 'react';
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import profileData from '../data/profile.json';

interface HeroProps {
  onScrollTo: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onScrollTo }) => {
  return (
    <section id="top" className="pt-28 pb-20 sm:pt-36 sm:pb-24 bg-[#F8F7F4] relative overflow-hidden">
      <div className="absolute inset-0 editorial-grid opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Eyebrow row */}
        <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono uppercase tracking-[0.16em] text-[#3D424D] mb-8">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E2DFD7]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D97706]" />
            {profileData.availability}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#6B7280]">
            <MapPin className="w-3.5 h-3.5" />
            {profileData.location}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-end">
          {/* Left Headline */}
          <div className="lg:col-span-8">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#D97706] font-semibold mb-4">
              Yogesh Nath S — AI Engineer
            </p>
            <h1 className="font-serif text-5xl sm:text-7xl font-medium tracking-tight leading-[1.03] text-[#0E1015]">
              Production AI systems,{' '}
              <span className="italic">agentic workflows</span> &amp; business automation.
            </h1>

            <p className="mt-7 text-base sm:text-lg text-[#3D424D] leading-relaxed max-w-2xl">
              {profileData.summary}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onScrollTo('projects')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0E1015] text-[#F8F7F4] text-xs font-mono font-medium hover:bg-[#D97706] transition-colors"
              >
                <span>View Selected Projects</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>

              <a
                href={profileData.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-[#0E1015] text-[#0E1015] text-xs font-mono font-medium hover:bg-white transition-colors"
              >
                <span>Resume / Print PDF</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-mono text-[#3D424D] hover:text-[#0E1015] transition-colors underline underline-offset-4 decoration-[#C9C5BC]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Right Portrait */}
          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="w-full max-w-xs sm:max-w-sm rounded-2xl overflow-hidden border border-[#E2DFD7] bg-white shadow-sm">
              <img
                src={profileData.avatar}
                alt="Portrait of Yogesh Nath S, AI Engineer"
                className="w-full h-[360px] object-cover object-top"
              />
              <div className="px-5 py-4 border-t border-[#E2DFD7] flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-[#0E1015]">{profileData.name}</div>
                  <div className="text-[11px] font-mono text-[#6B7280]">AI Engineer · Adhiran Infotech</div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#FEF3C7] text-[#92400E] text-[10px] font-mono font-semibold">
                  {profileData.experienceYears}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Editorial Stats Rule */}
        <div className="mt-16 pt-8 border-t border-[#E2DFD7] grid grid-cols-2 lg:grid-cols-4 gap-8">
          {profileData.stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-serif text-3xl sm:text-4xl font-medium text-[#0E1015] tracking-tight">
                {stat.value}
              </div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#D97706] font-semibold mt-1">
                {stat.label}
              </div>
              <div className="text-xs text-[#6B7280] mt-1">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
