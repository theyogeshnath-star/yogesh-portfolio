import React from 'react';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';
import educationData from '../data/education.json';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-20 border-t border-zinc-200 bg-[#FAFAFA] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with 1-Line Subtitle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 text-zinc-900 font-mono text-xs tracking-widest uppercase mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow" />
              <span className="font-bold">ACADEMIC FOUNDATION</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-black tracking-tight">
              Academic <span className="relative inline-block text-black">
                Foundation.
                <span className="absolute bottom-1 left-0 w-full h-[3px] bg-yellow -z-0" />
              </span>
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm font-mono text-zinc-600">
            Education credentials as officially recorded in my current resume.
          </p>
        </div>

        {/* Education Item Card */}
        <div className="space-y-4">
          {educationData.map((edu, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white border border-zinc-200 hover:border-zinc-300 transition-colors shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-black">
                  <GraduationCap className="w-5 h-5 text-black" />
                  <span className="font-mono text-xs uppercase tracking-wider font-bold">{edu.degree}</span>
                </div>
                <h3 className="font-display font-bold text-xl text-zinc-950">
                  {edu.institution}
                </h3>
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-600">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-black" />
                    {edu.location}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-black" />
                    Graduated: {edu.graduationDate}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 self-start md:self-center">
                <div className="p-3.5 rounded-xl bg-zinc-100 border border-zinc-200 text-center min-w-[120px]">
                  <div className="text-[10px] font-mono text-zinc-500 uppercase">Academic Score</div>
                  <div className="text-base font-bold font-mono text-black">{edu.grade}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};