import React from 'react';
import { Award, GraduationCap, ArrowUpRight } from 'lucide-react';
import skillsData from '../data/skills.json';
import certificationsData from '../data/certifications.json';
import educationData from '../data/education.json';

interface CertRecord {
  id: string;
  name: string;
  issuer: string;
  verifyUrl: string;
}

export const ExpertiseSection: React.FC = () => {
  const certs = certificationsData as CertRecord[];

  return (
    <section id="expertise" className="py-24 bg-[#F7F6F2] text-[#141518] border-t border-[#DDD9CE]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Technical Expertise Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C58A28] font-semibold mb-3">
              05 / Technical Expertise
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.03em] leading-[1.02]">
              Engineering depth <span className="font-serif italic font-normal text-[#C58A28]">&amp; stack.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#3D414A] leading-relaxed">
            Primary focus on production engineering capabilities — safety, reliability, orchestration, and retrieval — supported by verified languages, frameworks, and cloud tooling.
          </p>
        </div>

        {/* Core Engineering Capabilities */}
        <div className="mb-12">
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#141518] font-semibold mb-4">
            Core Engineering Capabilities
          </div>
          <div className="divide-y divide-[#DDD9CE] border-t border-b border-[#DDD9CE]">
            {skillsData.categories
              .filter((cat) => (cat as { group?: string }).group !== 'supporting')
              .map((cat) => (
                <div
                  key={cat.id}
                  className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
                >
                  <div className="md:col-span-4">
                    <h3 className="text-sm font-bold text-[#141518]">{cat.title}</h3>
                    <div className="text-[11px] font-mono text-[#5C616B] mt-0.5">{cat.badge}</div>
                  </div>
                  <div className="md:col-span-8 flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className={`px-3 py-1 rounded-full text-xs font-mono border transition-colors ${
                          skill.highlight
                            ? 'bg-[#141518] text-[#F7F6F2] border-[#141518] hover:bg-[#C58A28] hover:border-[#C58A28]'
                            : 'bg-white text-[#3D414A] border-[#DDD9CE] hover:border-[#141518]'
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
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#5C616B] font-semibold mb-4">
            Supporting Technology Stack
          </div>
          <div className="divide-y divide-[#DDD9CE] border-t border-b border-[#DDD9CE]">
            {skillsData.categories
              .filter((cat) => (cat as { group?: string }).group === 'supporting')
              .map((cat) => (
                <div
                  key={cat.id}
                  className="py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
                >
                  <div className="md:col-span-4">
                    <h3 className="text-sm font-semibold text-[#3D414A]">{cat.title}</h3>
                    <div className="text-[11px] font-mono text-[#5C616B] mt-0.5">{cat.badge}</div>
                  </div>
                  <div className="md:col-span-8 flex flex-wrap gap-1.5">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-mono border bg-white text-[#3D414A] border-[#DDD9CE]"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Professional Certifications (Exact 10 Verified LinkedIn Entries) & Education */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div id="certifications" className="lg:col-span-8 scroll-mt-24">
            <div className="flex items-center justify-between gap-2 mb-5">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#C58A28] font-semibold">
                <Award className="w-4 h-4" />
                <span>Professional Certifications</span>
              </div>
              <span className="text-[11px] font-mono text-[#5C616B]">{certs.length} Verified</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {certs.map((item) => (
                <div
                  key={item.id}
                  className="p-5 rounded-2xl bg-white border border-[#DDD9CE] hover:border-[#C58A28] hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#5C616B]">
                      {item.issuer}
                    </div>
                    <h3 className="text-sm font-bold text-[#141518] mt-1 leading-snug">
                      {item.name}
                    </h3>
                  </div>
                  <a
                    href={item.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-[#141518] hover:text-[#C58A28] transition-colors w-fit"
                  >
                    <span>Verify credential</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#C58A28] font-semibold mb-5">
              <GraduationCap className="w-4 h-4" />
              <span>Education</span>
            </div>
            {educationData.map((edu, i) => (
              <div key={i} className="p-7 rounded-2xl bg-white border border-[#DDD9CE]">
                <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#5C616B]">
                  Graduated {edu.graduationDate}
                </div>
                <h3 className="font-display font-bold text-2xl text-[#141518] mt-2 leading-snug">
                  {edu.degree}
                </h3>
                <div className="text-sm font-semibold text-[#3D414A] mt-1">{edu.institution}</div>
                <div className="text-xs font-mono text-[#5C616B] mt-0.5">{edu.location}</div>
                <div className="inline-block mt-4 px-3 py-1 rounded-full bg-[#F5E9D3] text-[#7E510F] text-xs font-mono font-semibold">
                  {edu.grade}
                </div>
                <ul className="mt-4 pt-4 border-t border-[#DDD9CE] space-y-2">
                  {edu.highlights.map((h, hi) => (
                    <li key={hi} className="text-xs text-[#3D414A] leading-relaxed">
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
