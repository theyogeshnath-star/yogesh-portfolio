import React from 'react';
import { Award, GraduationCap, ArrowUpRight } from 'lucide-react';
import skillsData from '../data/skills.json';
import certificationsData from '../data/certifications.json';
import educationData from '../data/education.json';

interface CertRecord {
  id: string;
  name: string;
  type?: string;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  verifyUrl?: string;
  bullet?: string;
}

export const ExpertiseSection: React.FC = () => {
  const certs = (certificationsData as CertRecord[]).filter((c) => c.type === 'certification');
  const learning = (certificationsData as CertRecord[]).filter((c) => c.type === 'learning');

  return (
    <section id="expertise" className="py-24 bg-[#F8F7F4] border-t border-[#E2DFD7]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Technical Expertise Matrix */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#D97706] font-semibold mb-3">
              04 / Technical Expertise
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#0E1015] leading-[1.08]">
              Engineering capabilities &amp; stack.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#3D424D] leading-relaxed">
            Primary focus on production engineering capabilities — safety, reliability, orchestration, and retrieval — supported by verified languages, frameworks, and cloud tooling.
          </p>
        </div>

        {/* Core Engineering Capabilities */}
        <div className="mb-10">
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0E1015] font-semibold mb-4">
            Core Engineering Capabilities
          </div>
          <div className="divide-y divide-[#E2DFD7] border-t border-b border-[#E2DFD7]">
            {skillsData.categories
              .filter((cat) => (cat as { group?: string }).group !== 'supporting')
              .map((cat) => (
                <div
                  key={cat.id}
                  className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
                >
                  <div className="md:col-span-4">
                    <h3 className="text-sm font-bold text-[#0E1015]">{cat.title}</h3>
                    <div className="text-[11px] font-mono text-[#6B7280] mt-0.5">{cat.badge}</div>
                  </div>
                  <div className="md:col-span-8 flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className={`px-3 py-1 rounded-full text-xs font-mono border ${
                          skill.highlight
                            ? 'bg-[#0E1015] text-[#F8F7F4] border-[#0E1015]'
                            : 'bg-white text-[#3D424D] border-[#E2DFD7]'
                        }`}
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Supporting Technology Stack */}
        <div className="mb-20">
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#6B7280] font-semibold mb-4">
            Supporting Technology Stack
          </div>
          <div className="divide-y divide-[#E2DFD7] border-t border-b border-[#E2DFD7]">
            {skillsData.categories
              .filter((cat) => (cat as { group?: string }).group === 'supporting')
              .map((cat) => (
                <div
                  key={cat.id}
                  className="py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
                >
                  <div className="md:col-span-4">
                    <h3 className="text-sm font-semibold text-[#3D424D]">{cat.title}</h3>
                    <div className="text-[11px] font-mono text-[#6B7280] mt-0.5">{cat.badge}</div>
                  </div>
                  <div className="md:col-span-8 flex flex-wrap gap-1.5">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-mono border bg-white text-[#3D424D] border-[#E2DFD7]"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Certifications & Education */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#D97706] font-semibold mb-5">
              <Award className="w-4 h-4" />
              <span>Certifications &amp; Applied Research</span>
            </div>
            <div className="space-y-3">
              {[...certs, ...learning].map((item) => (
                <div
                  key={item.id}
                  className="p-5 rounded-xl bg-white border border-[#E2DFD7] flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                >
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#6B7280]">
                      {item.issuer} · {item.issueDate}
                    </div>
                    <h3 className="text-sm font-bold text-[#0E1015] mt-1">{item.name}</h3>
                    {item.bullet && (
                      <p className="text-xs text-[#3D424D] mt-1.5 leading-relaxed">{item.bullet}</p>
                    )}
                  </div>
                  {item.verifyUrl && item.verifyUrl !== 'https://github.com' && (
                    <a
                      href={item.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-[#0E1015] hover:text-[#D97706] shrink-0"
                    >
                      <span>Reference</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#D97706] font-semibold mb-5">
              <GraduationCap className="w-4 h-4" />
              <span>Education</span>
            </div>
            {educationData.map((edu, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white border border-[#E2DFD7]">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#6B7280]">
                  Graduated {edu.graduationDate}
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#0E1015] mt-1.5 leading-snug">
                  {edu.degree}
                </h3>
                <div className="text-sm font-semibold text-[#3D424D] mt-1">{edu.institution}</div>
                <div className="text-xs font-mono text-[#6B7280] mt-0.5">{edu.location}</div>
                <div className="inline-block mt-4 px-3 py-1 rounded-full bg-[#F0EEE9] text-xs font-mono font-semibold text-[#0E1015]">
                  {edu.grade}
                </div>
                <ul className="mt-4 pt-4 border-t border-[#E2DFD7] space-y-2">
                  {edu.highlights.map((h, hi) => (
                    <li key={hi} className="text-xs text-[#3D424D] leading-relaxed">
                      — {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
