import React, { useState } from 'react';
import { Award, Brain, ExternalLink, Search, Sparkles, ShieldCheck } from 'lucide-react';
import certificationsData from '../data/certifications.json';
import { CertificationItem, AcademyType } from '../types';

export const CertificationsSection: React.FC = () => {
  const [activeSubsection, setActiveSubsection] = useState<'all' | AcademyType>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const items = certificationsData as CertificationItem[];

  // Subsections — Certifications and Learning & Research only
  const subsections: { id: 'all' | AcademyType; label: string; icon: React.ElementType }[] = [
    { id: 'all', label: 'All Records', icon: Sparkles },
    { id: 'certification', label: 'Certifications', icon: Award },
    { id: 'learning', label: 'Learning & Research', icon: Brain },
  ];

  const filteredRecords = items.filter((item) => {
    const matchesSubsection = activeSubsection === 'all' || item.type === activeSubsection;
    if (!matchesSubsection) return false;
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return (
      item.name.toLowerCase().includes(query) ||
      item.issuer.toLowerCase().includes(query) ||
      (item.skills && item.skills.some((s) => s.toLowerCase().includes(query))) ||
      (item.credentialId && item.credentialId.toLowerCase().includes(query))
    );
  });

  return (
    <section id="certifications" className="py-24 border-t border-zinc-200 bg-[#FAFAFA] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header with 1-Line Subtitle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 text-zinc-900 font-mono text-xs tracking-widest uppercase mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow" />
              <span className="font-bold">06 / ACADEMY &amp; CREDENTIALS</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-black tracking-tight">
              Continuous learning <br className="hidden sm:inline" />
              <span className="relative inline-block text-black">
                &amp; professional credentials.
                <span className="absolute bottom-1 left-0 w-full h-[3px] bg-yellow -z-0" />
              </span>
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-zinc-600 leading-relaxed font-mono">
            Verified credentials and continuous applied research in production AI.
          </p>
        </div>

        {/* Tab Navigator */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {subsections.map((sub) => {
            const Icon = sub.icon;
            const count = sub.id === 'all'
              ? items.length
              : items.filter((i) => i.type === sub.id).length;

            return (
              <button
                key={sub.id}
                onClick={() => setActiveSubsection(sub.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono transition-all duration-200 ${
                  activeSubsection === sub.id
                    ? 'bg-yellow text-black font-bold shadow-xs'
                    : 'bg-white text-zinc-700 border border-zinc-200 hover:border-zinc-300 hover:text-black'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{sub.label}</span>
                <span className={`px-1.5 rounded text-[10px] ${
                  activeSubsection === sub.id ? 'bg-black text-yellow font-bold' : 'bg-zinc-100 text-zinc-600'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search & Counter */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter by skill, issuer, or title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-white border border-zinc-200 text-xs text-zinc-950 placeholder-zinc-400 focus:outline-none focus:border-yellow transition-colors"
            />
          </div>
          <div className="text-xs font-mono text-zinc-600 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-black" />
            <span>Displaying {filteredRecords.length} records</span>
          </div>
        </div>

        {/* Ultra-Minimal Bullet Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredRecords.map((record) => {
            const isCert = record.type === 'certification';

            return (
              <div
                key={record.id}
                className="p-5 rounded-2xl bg-white border border-zinc-200 hover:border-zinc-400 transition-all duration-200 flex flex-col gap-3 group shadow-xs"
              >
                {/* Row 1: Badge + Year */}
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-zinc-900">
                    <span className={`w-1.5 h-1.5 rounded-full ${isCert ? 'bg-yellow' : 'bg-zinc-400'}`} />
                    {isCert ? 'Certification' : 'Learning & Research'}
                  </span>
                  <span className="text-[10px] font-mono text-zinc-500">{record.issueDate}</span>
                </div>

                {/* Row 2: Issuer */}
                <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider leading-none">
                  {record.issuer}
                </div>

                {/* Row 3: Title */}
                <h3 className="font-display font-bold text-sm text-zinc-950 leading-snug">
                  {record.name}
                </h3>

                {/* Row 4: Bullet or Skill Tags */}
                {(record as any).bullet ? (
                  <p className="text-xs text-zinc-600 leading-relaxed border-l-2 border-yellow pl-2.5">
                    {(record as any).bullet}
                  </p>
                ) : record.skills && record.skills.length > 0 ? (
                  <div className="flex flex-wrap gap-1">
                    {record.skills.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : null}

                {/* Row 5: Credential ID + Verify Link */}
                <div className="mt-auto pt-3 border-t border-zinc-100 flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono text-zinc-500 truncate">
                    {record.credentialId ? `ID: ${record.credentialId}` : 'Research Record'}
                  </span>
                  {record.verifyUrl && (
                    <a
                      href={record.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] font-mono text-zinc-950 font-bold hover:text-yellow-700 transition-colors whitespace-nowrap"
                    >
                      <span>Verify</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};