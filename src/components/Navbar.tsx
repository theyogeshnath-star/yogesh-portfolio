import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import profileData from '../data/profile.json';

interface NavbarProps {
  onNavigateHome: (sectionId?: string) => void;
  isCaseStudy: boolean;
}

const NAV_ITEMS = [
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Architecture', id: 'architecture' },
  { label: 'Expertise', id: 'expertise' },
  { label: 'Contact', id: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigateHome, isCaseStudy }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id?: string) => {
    setMenuOpen(false);
    onNavigateHome(id);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || isCaseStudy
          ? 'bg-[#F8F7F4]/95 backdrop-blur-md border-b border-[#E2DFD7]'
          : 'bg-[#F8F7F4]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <button
          type="button"
          onClick={() => handleNav('top')}
          className="flex items-center gap-3 text-left focus:outline-none group"
        >
          <span className="w-8 h-8 rounded-full bg-[#0E1015] text-[#F8F7F4] font-mono text-xs font-semibold flex items-center justify-center tracking-tight group-hover:bg-[#D97706] transition-colors">
            YN
          </span>
          <div className="leading-tight">
            <div className="text-sm font-bold tracking-tight text-[#0E1015]">
              {profileData.name}
            </div>
            <div className="text-[11px] font-mono text-[#6B7280]">
              {profileData.role}
            </div>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className="text-[13px] font-medium text-[#3D424D] hover:text-[#0E1015] transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={profileData.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#0E1015] text-[12px] font-mono font-medium text-[#0E1015] hover:bg-[#0E1015] hover:text-[#F8F7F4] transition-colors"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden p-2 rounded-lg text-[#0E1015] hover:bg-[#F0EEE9] transition-colors"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#F8F7F4] border-t border-[#E2DFD7] px-5 py-4 space-y-1 shadow-lg">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#0E1015] hover:bg-[#F0EEE9]"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3 mt-2 border-t border-[#E2DFD7]">
            <a
              href={profileData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#0E1015] text-[#F8F7F4] text-xs font-mono font-medium"
            >
              <span>Download / Print Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
