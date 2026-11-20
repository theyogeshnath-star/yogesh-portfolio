import React, { useState } from 'react';
import { 
  Briefcase, 
  Calendar, 
  Building2, 
  ChevronDown, 
  ChevronUp, 
  Sparkles,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

interface CleanExperience {
  id: string;
  role: string;
  company: string;
  client?: string | null;
  domain: string;
  period: string;
  duration: string;
  headline: string;
  bullets: string[];
  tags: string[];
  architectureNote?: string;
}

const CLEAN_EXPERIENCES: CleanExperience[] = [
  {
    id: 'geojit-agentic-ai-engineer',
    role: 'Agentic AI Engineer',
    company: 'Geojit Financial Services Ltd.',
    domain: 'FinTech / Wealth Management',
    period: 'Jan 2026 – Jul 2026',
    duration: '7 months',
    headline: 'Supervisor-worker multi-agent wealth advisory platform',
    bullets: [
      'Built LangGraph multi-agent workflows with human-in-the-loop advisor approval checkpoints.',
      'Connected internal financial knowledge bases via FastAPI microservices and PostgreSQL.'
    ],
    tags: ['LangGraph', 'Multi-Agent', 'HITL', 'FastAPI', 'PostgreSQL', 'ChromaDB'],
    architectureNote: 'LangGraph StateGraph coordinating research, portfolio math, and mandatory SEBI compliance sign-off.'
  },
  {
    id: 'marax-rag-engineer',
    role: 'RAG Engineer',
    company: 'Marax Technologies Private Ltd.',
    client: 'Cerner PharmNet',
    domain: 'Digital Healthcare',
    period: 'May 2024 – Dec 2025',
    duration: '1 yr 8 mos',
    headline: 'Clinical RAG assistant & medical triage system',
    bullets: [
      'Engineered ChromaDB retrieval with zero loss of clinical entity metadata.',
      'Implemented deterministic safety fallback rules for sensitive medication queries.'
    ],
    tags: ['RAG', 'ChromaDB', 'Sentence Transformers', 'FastAPI', 'Guardrails'],
    architectureNote: 'Strict grounded prompt templates and automated clinician escalation routes for critical interactions.'
  },
  {
    id: 'marax-ai-engineer',
    role: 'AI Engineer',
    company: 'Marax Technologies Private Ltd.',
    client: 'Target',
    domain: 'E-commerce / Retail AI',
    period: 'Jul 2022 – Apr 2024',
    duration: '1 yr 10 mos',
    headline: 'NLP product discovery & recommendation engine',
    bullets: [
      'Built TF-IDF and similarity matching for high-throughput product discovery.',
      'Integrated recommendation microservices into production e-commerce REST APIs.'
    ],
    tags: ['Python', 'NLP', 'TF-IDF', 'Scikit-learn', 'REST APIs', 'FastAPI'],
    architectureNote: 'Processed catalog and user affinity data with sub-100ms similarity scoring.'
  }
];

export const ExperienceSection: React.FC = () => {
  const [activeExperienceId, setActiveExperienceId] = useState<string | null>(CLEAN_EXPERIENCES[0].id);

  const toggleEntry = (id: string) => {
    setActiveExperienceId(activeExperienceId === id ? null : id);
  };

  return (
    <section id="experience" className="py-24 border-t border-zinc-200 bg-[#FAFAFA] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with 1-Line Subtitle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16">
          <div>
            <div className="flex items-center gap-2 text-zinc-900 font-mono text-xs tracking-widest uppercase mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow" />
              <span className="font-bold">02 / CAREER EXPERIENCE</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-black tracking-tight">
              Career Journey <br className="hidden sm:inline" />
              <span className="relative inline-block text-black">
                across three domains.
                <span className="absolute bottom-1 left-0 w-full h-[3px] bg-yellow -z-0" />
              </span>
            </h2>
          </div>
          <p className="max-w-xs text-xs font-mono text-zinc-600 leading-relaxed">
            Chronological progression delivering autonomous agents and RAG pipelines.
          </p>
        </div>

        {/* Visual Chronological Timeline */}
        <div className="relative pl-6 sm:pl-10 border-l-2 border-zinc-300 space-y-8 my-6">
          
          {CLEAN_EXPERIENCES.map((job) => {
            const isSelected = activeExperienceId === job.id;

            return (
              <div key={job.id} className="relative group">
                
                {/* Timeline Node Marker */}
                <div 
                  className={`absolute -left-[31px] sm:-left-[47px] top-6 w-5 h-5 rounded-full border-2 transition-all duration-300 flex items-center justify-center cursor-pointer ${
                    isSelected 
                      ? 'bg-yellow border-black scale-110 shadow-sm' 
                      : 'bg-white border-zinc-400 group-hover:border-black group-hover:scale-105'
                  }`}
                  onClick={() => toggleEntry(job.id)}
                >
                  <div className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-black' : 'bg-zinc-600'}`} />
                </div>

                {/* Timeline Card */}
                <div
                  onClick={() => toggleEntry(job.id)}
                  className={`p-6 sm:p-7 rounded-2xl transition-all duration-300 cursor-pointer border ${
                    isSelected
                      ? 'bg-white border-yellow shadow-md ring-1 ring-yellow/30'
                      : 'bg-white border-zinc-200 hover:border-zinc-400 shadow-xs'
                  }`}
                >
                  {/* Top Metadata Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-yellow/20 border border-yellow/50 text-black">
                        {job.role}
                      </span>
                      <span className="text-[11px] font-mono text-zinc-600 bg-zinc-100 px-2.5 py-0.5 rounded-full border border-zinc-200">
                        {job.domain}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
                      <Calendar className="w-3.5 h-3.5 text-black" />
                      <span className="text-zinc-900 font-medium">{job.period}</span>
                      <span className="text-zinc-400">•</span>
                      <span className="text-black font-bold">{job.duration}</span>
                    </div>
                  </div>

                  {/* Company & Client Name */}
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-black shrink-0" />
                      <h3 className="font-display font-bold text-lg sm:text-xl text-zinc-950 transition-colors">
                        {job.company}
                        {job.client && (
                          <span className="text-zinc-500 text-sm font-normal ml-2 font-mono">
                            (Client: <span className="text-zinc-900 font-medium">{job.client}</span>)
                          </span>
                        )}
                      </h3>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-500 group-hover:text-black transition-colors shrink-0">
                      <span className="text-[10px] hidden sm:inline">
                        {isSelected ? 'Less' : 'Architecture'}
                      </span>
                      {isSelected ? <ChevronUp className="w-4 h-4 text-black" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </div>

                  {/* Punchy 1-Line Headline */}
                  <div className="text-xs sm:text-sm font-medium text-zinc-800 font-mono mb-3">
                    {job.headline}
                  </div>

                  {/* Max 2 Ultra-Concise Bullets (Under 10-12 words each) */}
                  <div className="space-y-1.5 mb-4">
                    {job.bullets.map((b, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-600 leading-snug">
                        <CheckCircle2 className="w-3.5 h-3.5 text-black shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-zinc-200">
                    {job.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-100 border border-zinc-200 text-zinc-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Compact Architecture Callout (2 Lines Max) */}
                  {isSelected && job.architectureNote && (
                    <div className="mt-4 pt-3 border-t border-yellow/30">
                      <div className="p-3 rounded-xl bg-yellow/10 border border-yellow/30 flex items-start gap-2.5 text-xs text-zinc-900">
                        <Sparkles className="w-3.5 h-3.5 text-black shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-black font-mono font-bold">Architecture: </strong>
                          {job.architectureNote}
                        </span>
                      </div>
                    </div>
                  )}

                </div>

              </div>
            );
          })}

        </div>

        {/* Concise Footer Callout */}
        <div className="mt-10 p-3 rounded-xl bg-white border border-zinc-200 text-center text-xs font-mono text-zinc-600 flex items-center justify-center gap-2 shadow-xs">
          <ShieldCheck className="w-3.5 h-3.5 text-black" />
          <span>Factual employment dates, titles, and companies verified from official resume.</span>
        </div>

      </div>
    </section>
  );
};