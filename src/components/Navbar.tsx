import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import profileData from '../data/profile.json';

interface NavbarProps {
  onNavigateHome: (sectionId?: string) => void;
  isCaseStudy: boolean;
}

const NAV_ITEMS = [
  { label: 'Architecture', id: 'architecture' },
  { label: 'Projects', id: 'projects' },
  { label: 'Command Centre', id: 'command-centre' },
  { label: 'Experience', id: 'experience' },
  { label: 'Expertise', id: 'expertise' },
  { label: 'Contact', id: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigateHome, isCaseStudy }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id?: string) => {
    setMenuOpen(false);
    onNavigateHome(id);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || isCaseStudy
          ? 'bg-[#F7F6F2]/92 backdrop-blur-md border-b border-[#DDD9CE]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between">
        <button
          type="button"
          onClick={() => handleNav('top')}
          className="flex items-center gap-3 text-left focus:outline-none group"
        >
          <span className="w-8 h-8 rounded-full bg-[#141518] text-[#F7F6F2] font-mono text-xs font-semibold flex items-center justify-center tracking-tight group-hover:bg-[#C58A28] transition-colors">
            YN
          </span>
          <div className="leading-tight hidden sm:block">
            <div className="text-[13px] font-bold tracking-tight text-[#141518]">
              {profileData.name}
            </div>
            <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#5C616B]">
              {profileData.role}
            </div>
          </div>
        </button>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className="text-[12px] font-mono uppercase tracking-[0.08em] text-[#3D414A] hover:text-[#C58A28] transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[12px] font-mono uppercase tracking-[0.08em] text-[#3D414A] hover:text-[#141518] transition-colors px-2"
          >
            LinkedIn
          </a>
          <a
            href={profileData.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#141518] text-[#F7F6F2] text-[11px] font-mono uppercase tracking-[0.1em] hover:bg-[#C58A28] transition-colors"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="lg:hidden p-2 rounded-full border border-[#DDD9CE] bg-[#F7F6F2]/90 text-[#141518] hover:border-[#141518] transition-colors"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-[#F7F6F2] border-t border-[#DDD9CE] px-6 py-5 space-y-1.5 shadow-xl">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-mono uppercase tracking-[0.08em] text-[#141518] hover:bg-[#ECEAE2]"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-4 mt-2 border-t border-[#DDD9CE] flex flex-wrap gap-3">
            <a
              href={profileData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#141518] text-[#F7F6F2] text-xs font-mono uppercase tracking-wider"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#141518] text-[#141518] text-xs font-mono uppercase tracking-wider"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
