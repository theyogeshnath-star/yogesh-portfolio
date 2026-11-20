import React, { useState } from 'react';
import {
  Bot,
  Database,
  HardDrive,
  Cpu,
  Server,
  Code,
  Cloud,
  CheckCircle2,
  Terminal,
  Layers,
  TrendingUp,
  Search,
  Sparkles,
} from 'lucide-react';
import { motion } from 'framer-motion';
import skillsData from '../data/skills.json';

const iconMap: Record<string, React.ElementType> = {
  Bot,
  Database,
  HardDrive,
  Cpu,
  Server,
  Code,
  Cloud,
  CheckCircle2,
  Terminal,
  Layers,
  TrendingUp,
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
};

export const TechStackSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const categories = skillsData.categories;

  const filteredCategories = categories
    .filter((cat) => selectedCategory === 'all' || cat.id === selectedCategory)
    .map((cat) => {
      if (!searchTerm.trim()) return cat;
      const lower = searchTerm.toLowerCase();
      const matchingSkills = cat.skills.filter((s) => s.name.toLowerCase().includes(lower));
      return { ...cat, skills: matchingSkills };
    })
    .filter((cat) => cat.skills.length > 0);

  const totalSkillsCount = categories.reduce((acc, cat) => acc + cat.skills.length, 0);

  return (
    <section id="skills" className="py-24 border-t border-zinc-200 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header with 1-Line Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
        >
          <div>
            <div className="flex items-center gap-2 text-zinc-900 font-mono text-xs tracking-widest uppercase mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow" />
              <span className="font-bold">07 / TECHNICAL TOOLCHAIN</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-black tracking-tight">
              Production toolchain <br className="hidden sm:inline" />
              <span className="relative inline-block text-black">
                verified across {categories.length} domains.
                <span className="absolute bottom-1 left-0 w-full h-[3px] bg-yellow -z-0" />
              </span>
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-zinc-600 leading-relaxed font-mono">
            Verified toolkit spanning agent orchestration, retrieval, backends, and cloud.
          </p>
        </motion.div>

        {/* Filter & Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8"
        >
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter skills (e.g. LangGraph, ChromaDB)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs text-zinc-950 placeholder-zinc-400 focus:outline-none focus:border-yellow transition-colors"
            />
          </div>

          <div className="text-xs font-mono text-zinc-600 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-black" />
            <span>{totalSkillsCount} Production Competencies</span>
          </div>
        </motion.div>

        {/* Category Pill Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="flex flex-wrap items-center gap-2 mb-10"
        >
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-colors ${
              selectedCategory === 'all'
                ? 'bg-yellow text-black font-bold shadow-xs'
                : 'bg-zinc-100 text-zinc-700 border border-zinc-200 hover:border-zinc-300'
            }`}
          >
            All Toolchains ({categories.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-yellow text-black font-bold shadow-xs'
                  : 'bg-zinc-100 text-zinc-700 border border-zinc-200 hover:border-zinc-300 hover:text-black'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </motion.div>

        {/* Skill Groups Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-5%' }}
        >
          {filteredCategories.map((group) => {
            const IconComponent = iconMap[group.icon] || Terminal;
            let cardEl: HTMLDivElement | null = null;

            return (
              <motion.div
                key={group.id}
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
                className="p-5 rounded-2xl bg-[#FAFAFA] border border-zinc-200 hover:border-yellow transition-colors duration-200 shadow-xs flex flex-col justify-between group cursor-default"
                style={{ transition: 'transform 0.15s ease-out, box-shadow 0.15s ease-out, border-color 0.2s', transformStyle: 'preserve-3d', willChange: 'transform' }}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono text-black px-2 py-0.5 rounded bg-yellow/20 border border-yellow/50 font-bold">
                      {group.badge}
                    </span>
                    <IconComponent className="w-4 h-4 text-black" />
                  </div>

                  <h3 className="font-display font-bold text-base text-zinc-950 mb-3">
                    {group.title}
                  </h3>

                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill, skillIdx) => (
                      <motion.span
                        key={skill.name}
                        animate={{ y: [0, -2, 0] }}
                        transition={{
                          duration: 2.2,
                          delay: skillIdx * 0.15,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          repeatType: 'loop',
                        }}
                        className={`text-xs font-mono px-2.5 py-1 rounded-md border transition-all ${
                          skill.highlight
                            ? 'bg-yellow/20 border-yellow/60 text-black font-bold shadow-xs'
                            : 'bg-white border-zinc-200 text-zinc-700 hover:border-zinc-300'
                        }`}
                      >
                        {skill.name}
                      </motion.span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-200 flex items-center justify-between text-[10px] font-mono text-zinc-500">
                  <span>{group.skills.length} Capabilities</span>
                  <span className="text-black font-bold">Production Ready</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};