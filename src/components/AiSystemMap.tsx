import React, { useState } from 'react';
import { 
  User, 
  Briefcase, 
  FolderGit2, 
  Database, 
  Cpu, 
  Award, 
  Terminal, 
  Send,
  ArrowUpRight,
  Compass
} from 'lucide-react';
import profileData from '../data/profile.json';

interface AiSystemMapProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

interface SystemNode {
  id: string;
  targetId: string;
  num: string;
  category: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  positionClass: string;
  pathId: string;
  wirePath: string;
  pulseDur: string;
}

export const AiSystemMap: React.FC<AiSystemMapProps> = ({ activeSection, onNavigate }) => {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const nodes: SystemNode[] = [
    {
      id: 'node-about',
      targetId: 'about',
      num: '01',
      category: 'PROFILE',
      title: 'About Me',
      subtitle: '4y 1m engineering journey',
      icon: User,
      positionClass: 'lg:left-[2%] lg:top-[8%]',
      pathId: 'path-about',
      wirePath: 'M 530 270 C 400 240, 260 160, 140 110',
      pulseDur: '4.2s'
    },
    {
      id: 'node-experience',
      targetId: 'experience',
      num: '02',
      category: 'CAREER',
      title: 'Experience',
      subtitle: 'Geojit · Marax · Cerner · Target',
      icon: Briefcase,
      positionClass: 'lg:left-[2%] lg:top-[66%]',
      pathId: 'path-exp',
      wirePath: 'M 530 270 C 400 300, 260 380, 140 420',
      pulseDur: '4.8s'
    },
    {
      id: 'node-projects',
      targetId: 'projects',
      num: '03',
      category: 'BUILT',
      title: 'Projects',
      subtitle: 'Multi-agent, RAG & recommender',
      icon: FolderGit2,
      positionClass: 'lg:left-[25%] lg:top-[2%]',
      pathId: 'path-projects',
      wirePath: 'M 530 270 C 480 180, 420 120, 380 75',
      pulseDur: '4.4s'
    },
    {
      id: 'node-rag',
      targetId: 'rag',
      num: '04',
      category: 'KNOWLEDGE',
      title: 'RAG Systems',
      subtitle: 'Vector DBs, retrieval & grounding',
      icon: Database,
      positionClass: 'lg:left-[25%] lg:top-[72%]',
      pathId: 'path-rag',
      wirePath: 'M 530 270 C 480 360, 420 420, 380 460',
      pulseDur: '5.1s'
    },
    {
      id: 'node-agents',
      targetId: 'agents',
      num: '05',
      category: 'ORCHESTRATION',
      title: 'Agentic AI',
      subtitle: 'LangGraph multi-agent & HITL',
      icon: Cpu,
      positionClass: 'lg:right-[25%] lg:top-[2%]',
      pathId: 'path-agents',
      wirePath: 'M 530 270 C 580 180, 640 120, 680 75',
      pulseDur: '4.6s'
    },
    {
      id: 'node-certifications',
      targetId: 'certifications',
      num: '06',
      category: 'ACADEMY',
      title: 'Academy',
      subtitle: 'Certifications & research records',
      icon: Award,
      positionClass: 'lg:right-[25%] lg:top-[72%]',
      pathId: 'path-certs',
      wirePath: 'M 530 270 C 580 360, 640 420, 680 460',
      pulseDur: '5.3s'
    },
    {
      id: 'node-skills',
      targetId: 'skills',
      num: '07',
      category: 'TOOLCHAIN',
      title: 'Tech Stack',
      subtitle: 'Frameworks, vector DBs & cloud',
      icon: Terminal,
      positionClass: 'lg:right-[2%] lg:top-[8%]',
      pathId: 'path-skills',
      wirePath: 'M 530 270 C 660 240, 800 160, 920 110',
      pulseDur: '4.9s'
    },
    {
      id: 'node-contact',
      targetId: 'contact',
      num: '08',
      category: 'CONNECT',
      title: 'Contact',
      subtitle: 'Email, phone & LinkedIn',
      icon: Send,
      positionClass: 'lg:right-[2%] lg:top-[66%]',
      pathId: 'path-contact',
      wirePath: 'M 530 270 C 660 300, 800 380, 920 420',
      pulseDur: '5.5s'
    }
  ];

  const handleNodeClick = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault();
    onNavigate(targetId);
    if (typeof window !== 'undefined' && window.history) {
      window.history.pushState(null, '', `#${targetId}`);
    }
  };

  return (
    <div id="system-map" className="relative w-full max-w-7xl mx-auto my-12 px-4 sm:px-6 lg:px-8 bg-canvas">
      {/* Outer Clean White Container */}
      <div className="relative rounded-3xl p-6 sm:p-10 bg-white border border-zinc-200/90 shadow-sm overflow-hidden">
        
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-subtle-grid opacity-60 pointer-events-none" />

        {/* System Map Header Bar */}
        <div className="relative z-20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 pb-4 mb-6">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow" />
            </span>
            <span className="font-mono text-xs uppercase tracking-widest text-zinc-900 font-bold">
              AI SYSTEM MAP // CLICK ANY NODE TO NAVIGATE
            </span>
          </div>

          <p className="text-xs font-mono text-zinc-500">
            Interactive architecture map of production AI systems and core capabilities.
          </p>
        </div>

        {/* ================= DESKTOP INTERCONNECTED ARCHITECTURE CANVAS ================= */}
        <div className="hidden lg:block relative z-10 h-[560px] w-full max-w-5xl mx-auto my-2 select-none">
          
          {/* Animated SVG Circuit Canvas */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
            viewBox="0 0 1060 540"
            preserveAspectRatio="none"
          >
            <defs>
              <filter id="yellowPulseGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Concentric Radar Ring Guides */}
            <circle cx="530" cy="270" r="160" fill="none" stroke="#E4E4E7" strokeWidth="1" strokeDasharray="4 8" />
            <circle cx="530" cy="270" r="250" fill="none" stroke="#E4E4E7" strokeWidth="1" strokeDasharray="3 10" />
            <circle cx="530" cy="270" r="340" fill="none" stroke="#F4F4F5" strokeWidth="0.8" strokeDasharray="2 12" />

            {/* Cross-Connection Network Arcs */}
            <path d="M 380 140 C 330 250, 330 330, 380 430" fill="none" stroke="#E4E4E7" strokeWidth="1" strokeDasharray="3 8" />
            <path d="M 680 140 C 730 250, 730 330, 680 430" fill="none" stroke="#E4E4E7" strokeWidth="1" strokeDasharray="3 8" />
            <path d="M 440 75 C 530 40, 600 40, 620 75" fill="none" stroke="#E4E4E7" strokeWidth="1" strokeDasharray="4 8" />
            <path d="M 440 460 C 530 495, 600 495, 620 460" fill="none" stroke="#E4E4E7" strokeWidth="1" strokeDasharray="4 8" />

            {/* Primary Highways from Central Hub to 8 Nodes */}
            {nodes.map((node) => {
              const isHighlighted = hoveredNode === node.targetId || activeSection === node.targetId;
              return (
                <g key={`wire-group-${node.id}`}>
                  {isHighlighted && (
                    <path
                      d={node.wirePath}
                      fill="none"
                      stroke="#FACC15"
                      strokeWidth="3.5"
                      opacity="0.5"
                      filter="url(#yellowPulseGlow)"
                    />
                  )}
                  <path
                    id={node.pathId}
                    d={node.wirePath}
                    fill="none"
                    stroke={isHighlighted ? '#FACC15' : '#D4D4D8'}
                    strokeWidth={isHighlighted ? '2' : '1.2'}
                    strokeDasharray={isHighlighted ? 'solid' : '4 6'}
                    opacity={isHighlighted ? '1' : '0.6'}
                    className="transition-all duration-300"
                  />
                  {/* Yellow Pulse Particle */}
                  <circle r={isHighlighted ? '4.5' : '3'} fill="#FACC15" filter="url(#yellowPulseGlow)">
                    <animateMotion dur={node.pulseDur} repeatCount="indefinite" path={node.wirePath} />
                  </circle>
                </g>
              );
            })}
          </svg>

          {/* ================= Central Profile Hub (Obsidian Black) ================= */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center justify-center text-center">
            <div className="absolute w-60 h-60 rounded-full border border-dashed border-zinc-300 animate-orbit pointer-events-none" />
            <div className="absolute w-52 h-52 rounded-full border border-dotted border-yellow/60 animate-reverse-orbit pointer-events-none" />

            <div className="relative w-44 h-44 rounded-full bg-obsidian-950 border-2 border-yellow shadow-lg flex flex-col items-center justify-center p-3 text-center cursor-default">
              <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-yellow shadow-md mb-1.5 ring-2 ring-white/20">
                <img
                  src={profileData.avatar}
                  alt={profileData.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <h3 className="font-display font-bold text-white text-sm tracking-tight leading-tight">
                {profileData.shortName}
              </h3>
              <span className="text-[10px] font-mono font-bold text-yellow tracking-wider uppercase mt-0.5">
                AI Orchestrator
              </span>
              <span className="text-[8px] font-mono text-zinc-300 mt-1 uppercase tracking-widest bg-zinc-800/90 px-2 py-0.5 rounded-full border border-zinc-700">
                Human-in-the-Loop
              </span>
            </div>
          </div>

          {/* ================= 8 Clickable Navigation Nodes (Crisp White Cards) ================= */}
          {nodes.map((node) => {
            const IconComponent = node.icon;
            const isActive = activeSection === node.targetId;
            const isHovered = hoveredNode === node.targetId;

            return (
              <a
                key={node.id}
                href={`#${node.targetId}`}
                onClick={(e) => handleNodeClick(e, node.targetId)}
                onMouseEnter={() => setHoveredNode(node.targetId)}
                onMouseLeave={() => setHoveredNode(null)}
                aria-label={`Navigate to ${node.title} section`}
                className={`absolute z-30 w-44 min-h-[105px] rounded-2xl p-3.5 text-left transition-all duration-300 cursor-pointer group focus:outline-none bg-white ${node.positionClass} ${
                  isActive || isHovered
                    ? 'scale-105 border-yellow shadow-md ring-1 ring-yellow/50'
                    : 'border-zinc-200 hover:border-yellow shadow-sm'
                } border`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[9px] tracking-wider text-zinc-400 group-hover:text-black font-bold uppercase">
                    {node.num} // {node.category}
                  </span>
                  <div className="w-6 h-6 rounded-lg bg-black text-yellow flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-sm">
                    <IconComponent className="w-3 h-3" />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-zinc-900 text-xs sm:text-sm tracking-tight group-hover:text-black transition-colors">
                    {node.title}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>

                <p className="text-[10px] text-zinc-500 leading-tight mt-1 group-hover:text-zinc-700">
                  {node.subtitle}
                </p>

                {/* Active Indicator Underline in Electric Yellow */}
                <div className="mt-2.5 w-full h-1 bg-zinc-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      isActive ? 'w-full bg-yellow' : isHovered ? 'w-2/3 bg-yellow' : 'w-0'
                    }`}
                  />
                </div>
              </a>
            );
          })}
        </div>

        {/* ================= MOBILE RESPONSIVE TACTICAL GRID ================= */}
        <div className="lg:hidden relative z-10 flex flex-col gap-3 mt-2">
          <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-black text-white border border-yellow/60 shadow-sm">
            <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-yellow shrink-0">
              <img
                src={profileData.avatar}
                alt={profileData.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div>
              <span className="font-mono text-[10px] text-yellow uppercase tracking-widest font-bold">
                AI Orchestrator Hub
              </span>
              <h3 className="font-display font-bold text-white text-base">{profileData.name}</h3>
              <p className="text-xs text-zinc-300 font-mono">Agentic AI &amp; RAG Engineer</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {nodes.map((node) => {
              const IconComponent = node.icon;
              const isActive = activeSection === node.targetId;

              return (
                <a
                  key={`mobile-${node.id}`}
                  href={`#${node.targetId}`}
                  onClick={(e) => handleNodeClick(e, node.targetId)}
                  className={`p-3 rounded-xl text-left border transition-all duration-200 block bg-white ${
                    isActive
                      ? 'border-yellow shadow-md ring-1 ring-yellow/50'
                      : 'border-zinc-200 active:border-yellow'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[9px] text-zinc-400 font-bold">{node.num}</span>
                    <IconComponent className="w-3.5 h-3.5 text-zinc-800" />
                  </div>
                  <div className="font-bold text-zinc-900 text-xs leading-snug">{node.title}</div>
                  <div className="text-[9px] text-zinc-500 truncate mt-0.5 font-mono">{node.category}</div>
                </a>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
