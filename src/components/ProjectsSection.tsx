import React, { useState } from 'react';
import { 
  FolderGit2, 
  Layers, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Code2, 
  Server, 
  ArrowRight, 
  ShieldCheck, 
  Workflow,
  Sparkles,
  Zap
} from 'lucide-react';
import projectsData from '../data/projects.json';
import { ProjectItem } from '../types';

export const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  const categories = ['All', 'Agentic AI', 'RAG Systems', 'NLP & Machine Learning'];

  const filteredProjects = filter === 'All'
    ? (projectsData as ProjectItem[])
    : (projectsData as ProjectItem[]).filter((p) => p.category === filter);

  const toggleExpand = (id: string) => {
    setExpandedProjectId(expandedProjectId === id ? null : id);
  };

  return (
    <section id="projects" className="py-24 border-t border-zinc-200 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with 1-Line Subtitle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 text-zinc-900 font-mono text-xs tracking-widest uppercase mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow" />
              <span className="font-bold">03 / SELECTED PROJECTS</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-black tracking-tight">
              Production case studies <br className="hidden sm:inline" />
              <span className="relative inline-block text-black">
                with verified AI architectures.
                <span className="absolute bottom-1 left-0 w-full h-[3px] bg-yellow -z-0" />
              </span>
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm font-mono text-zinc-600 leading-relaxed">
            Shipped systems solving real workflow bottlenecks in FinTech, Healthcare, and E-commerce.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-mono transition-all duration-200 ${
                filter === cat
                  ? 'bg-yellow text-black font-bold shadow-xs'
                  : 'bg-zinc-100 text-zinc-700 border border-zinc-200 hover:border-zinc-300 hover:text-black'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Crisp Projects Cards List */}
        <div className="space-y-6">
          {filteredProjects.map((project, index) => {
            const isExpanded = expandedProjectId === project.id;

            return (
              <div
                key={project.id}
                className={`rounded-2xl transition-all duration-300 border overflow-hidden ${
                  isExpanded
                    ? 'bg-white border-yellow shadow-md'
                    : 'bg-[#FAFAFA] border-zinc-200 hover:border-zinc-300 shadow-xs'
                }`}
              >
                {/* Main Card Content */}
                <div className="p-6 sm:p-8">
                  {/* Top Meta Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-zinc-900 font-bold">
                        0{index + 1} // {project.domain}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-yellow/20 border border-yellow/50 text-black font-bold">
                        {project.badge}
                      </span>
                      <span className="text-xs text-zinc-500 font-mono">
                        {project.organization}
                        {project.client && ` · Client: ${project.client}`}
                      </span>
                    </div>

                    <div className="text-xs font-mono text-zinc-500">
                      {project.timeline}
                    </div>
                  </div>

                  {/* Project Title */}
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-zinc-950 mb-2">
                    {project.title}
                  </h3>

                  {/* 1-Line Solution Summary */}
                  <p className="text-sm text-zinc-600 leading-relaxed mb-4 max-w-4xl">
                    {project.summary}
                  </p>

                  {/* 2 Ultra-Concise Core Engineering Bullets (Under 10-12 words each) */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 mb-5 p-3.5 rounded-xl bg-white border border-zinc-200">
                    <div className="flex items-start gap-2 text-xs sm:text-sm text-zinc-700">
                      <CheckCircle2 className="w-4 h-4 text-black shrink-0 mt-0.5" />
                      <span>{project.myContribution[0] || 'Architected modular multi-agent workflow with stateful graph transitions.'}</span>
                    </div>
                    <div className="flex items-start gap-2 text-xs sm:text-sm text-zinc-700">
                      <CheckCircle2 className="w-4 h-4 text-black shrink-0 mt-0.5" />
                      <span>{project.myContribution[1] || 'Integrated vector retrieval and strict validation guardrails into APIs.'}</span>
                    </div>
                  </div>

                  {/* Bottom Stats & Tech Chips Row */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-zinc-200">
                    {/* Key Metrics Chips */}
                    <div className="flex flex-wrap items-center gap-2">
                      {project.keyMetrics.map((km, kmIdx) => (
                        <div key={kmIdx} className="px-2.5 py-1 rounded-lg bg-zinc-100 border border-zinc-200 text-[11px] font-mono">
                          <span className="text-zinc-500 mr-1.5">{km.label}:</span>
                          <span className="text-zinc-950 font-bold">{km.value}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack Chips & Expand Toggle */}
                    <div className="flex items-center gap-3">
                      <div className="hidden lg:flex items-center gap-1.5">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <span key={tech} className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-100 border border-zinc-200 text-zinc-700">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <button
                        onClick={() => toggleExpand(project.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 border border-zinc-200 text-xs font-mono text-zinc-900 transition-colors"
                      >
                        <span>{isExpanded ? 'Less' : 'Architecture'}</span>
                        {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Compact Expandable Architecture Blueprint */}
                {isExpanded && (
                  <div className="p-6 bg-zinc-50 border-t border-zinc-200 space-y-4">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <div className="flex items-center gap-2 text-zinc-900 font-semibold">
                        <Workflow className="w-4 h-4 text-black" />
                        <span>Execution Pipeline Blueprint: {project.architecture.pattern}</span>
                      </div>
                      <span className="text-[10px] text-zinc-500">{project.architecture.infrastructure}</span>
                    </div>

                    {/* Step-by-Step Flow Nodes */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                      {project.architecture.flow.map((fl, fIdx) => (
                        <div key={fIdx} className="p-3 rounded-lg bg-white border border-zinc-200 text-xs shadow-xs">
                          <div className="font-mono text-[10px] text-zinc-950 font-bold mb-1">
                            0{fIdx + 1} · {fl.step}
                          </div>
                          <p className="text-zinc-600 text-[11px] leading-snug">
                            {fl.detail}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Full Stack tags */}
                    <div className="pt-2 flex flex-wrap items-center gap-1.5 text-[10px] font-mono text-zinc-500">
                      <span className="text-zinc-600 mr-1 font-semibold">Stack:</span>
                      {project.technologies.map((t) => (
                        <span key={t} className="px-2 py-0.5 rounded bg-zinc-200/70 border border-zinc-300 text-zinc-800">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};