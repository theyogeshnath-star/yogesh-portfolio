import React, { useRef } from 'react';
import { Bot, Database, Cpu, Cloud, CheckCircle, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import profileData from '../data/profile.json';

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const cardVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export const AboutSection: React.FC = () => {
  const photoRef = useRef<HTMLDivElement>(null);

  const pillars = [
    { 
      icon: Bot, 
      title: 'Agentic AI & LangGraph', 
      desc: 'Architecting supervisor-worker DAGs with human-in-the-loop approval checkpoints.'
    },
    { 
      icon: Database, 
      title: 'Enterprise RAG Systems', 
      desc: 'High-recall ChromaDB and FAISS retrieval with hybrid search and reranking.'
    },
    { 
      icon: Cpu, 
      title: 'Production LLMs', 
      desc: 'Structured outputs and guardrails across GPT-4o, Claude, and Llama 3.'
    },
    { 
      icon: Cloud, 
      title: 'Backend & Cloud', 
      desc: 'FastAPI microservices, Docker, PostgreSQL, and scalable AWS deployment.'
    },
  ];

  return (
    <section id="about" className="py-24 border-t border-zinc-200 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with 1-Line Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16"
        >
          <div>
            <div className="flex items-center gap-2 text-zinc-900 font-mono text-xs tracking-widest uppercase mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow" />
              <span className="font-bold">01 / ABOUT ME</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-black tracking-tight">
              Building AI that does <br className="hidden sm:inline" />
              <span className="relative inline-block text-black">
                the actual work.
                <span className="absolute bottom-1 left-0 w-full h-[3px] bg-yellow -z-0" />
              </span>
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm font-mono text-zinc-600 leading-relaxed">
            4 years engineering production AI systems across FinTech, Healthcare, and E-commerce.
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Professional Photograph Card with 3D Tilt */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-5%' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative group w-full max-w-sm"
              ref={photoRef}
              onMouseMove={(e) => {
                const el = photoRef.current;
                if (!el) return;
                const rect = el.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                el.style.transform = `perspective(800px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) scale3d(1.02,1.02,1.02)`;
                el.style.boxShadow = '0 20px 40px -12px rgba(0,0,0,0.12)';
              }}
              onMouseLeave={() => {
                const el = photoRef.current;
                if (!el) return;
                el.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
                el.style.boxShadow = 'none';
              }}
              style={{ transition: 'transform 0.15s ease-out, box-shadow 0.15s ease-out', transformStyle: 'preserve-3d', willChange: 'transform' }}
            >
              <div className="relative rounded-2xl overflow-hidden bg-white border border-zinc-200 shadow-md">
                <img
                  src={profileData.avatar}
                  alt={profileData.name}
                  className="w-full h-[440px] object-cover object-top transition duration-500 group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0 p-5 z-20 bg-white/95 backdrop-blur-md border-t border-zinc-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-display font-bold text-zinc-950 text-lg">{profileData.name}</h3>
                      <p className="text-xs font-mono text-zinc-600">Agentic AI &amp; RAG Engineer</p>
                    </div>
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-yellow text-black text-[10px] font-mono font-bold shadow-xs">
                      <Shield className="w-3 h-3 text-black" />
                      <span>Verified Resume</span>
                    </div>
                  </div>
                  <div className="mt-2 text-[11px] text-zinc-500 flex items-center gap-2 font-mono">
                    <span>📍 Chennai, India</span>
                    <span>•</span>
                    <span className="text-emerald-700 font-semibold">Available for Opportunities</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Crisp Bio & 4 Core Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-5%' }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-6 rounded-2xl bg-[#FAFAFA] border border-zinc-200 shadow-xs"
            >
              <h3 className="font-display font-bold text-lg text-zinc-950 mb-2">
                Engineering Approach
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                I build reliable AI systems that solve real workflow bottlenecks — connecting LLMs to enterprise data via high-recall RAG pipelines, stateful LangGraph agents, and deterministic compliance guardrails.
              </p>
            </motion.div>

            {/* 4 Crisp Capability Cards */}
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              variants={container}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-5%' }}
            >
              {pillars.map((pillar, idx) => {
                const IconComponent = pillar.icon;
                let cardEl: HTMLDivElement | null = null;
                return (
                  <motion.div
                    key={idx}
                    variants={cardVariant}
                    ref={(el) => { cardEl = el; }}
                    onMouseMove={(e) => {
                      if (!cardEl) return;
                      const rect = cardEl.getBoundingClientRect();
                      const x = (e.clientX - rect.left) / rect.width - 0.5;
                      const y = (e.clientY - rect.top) / rect.height - 0.5;
                      cardEl.style.transform = `perspective(800px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) scale3d(1.02,1.02,1.02)`;
                      cardEl.style.boxShadow = '0 12px 24px -8px rgba(0,0,0,0.08)';
                    }}
                    onMouseLeave={() => {
                      if (!cardEl) return;
                      cardEl.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
                      cardEl.style.boxShadow = 'none';
                    }}
                    className="p-4 rounded-xl bg-white border border-zinc-200 hover:border-yellow transition-colors cursor-default shadow-xs"
                    style={{ transition: 'transform 0.15s ease-out, box-shadow 0.15s ease-out, border-color 0.2s', transformStyle: 'preserve-3d', willChange: 'transform' }}
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 bg-yellow/15 border border-yellow/40 text-black">
                        <IconComponent className="w-3.5 h-3.5" />
                      </div>
                      <h4 className="font-semibold text-zinc-950 text-sm">{pillar.title}</h4>
                    </div>
                    <p className="text-xs text-zinc-600 leading-relaxed font-normal">{pillar.desc}</p>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Sharp 1-Line Principle Callout */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="p-3.5 rounded-xl bg-yellow/10 border-l-4 border-yellow text-xs text-zinc-900 font-mono flex items-center gap-2.5"
            >
              <CheckCircle className="w-4 h-4 text-black shrink-0" />
              <span>Multi-agent intelligence coupled with deterministic guardrails and authorized human sign-offs.</span>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};