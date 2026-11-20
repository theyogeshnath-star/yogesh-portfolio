import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, Send } from 'lucide-react';
import profileData from '../data/profile.json';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Architecture', href: '#system-map' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'RAG Systems', href: '#rag' },
    { name: 'Agentic AI', href: '#agents' },
    { name: 'Academy', href: '#certifications' },
    { name: 'Tech Stack', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-zinc-200 py-3 shadow-sm'
          : 'bg-transparent py-5 border-b border-zinc-200/40'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand mark */}
          <a
            href="#top"
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="relative w-9 h-9 rounded-lg bg-black flex items-center justify-center font-bold text-yellow font-mono text-sm shadow-sm group-hover:scale-105 transition-transform">
              <span>YN</span>
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-yellow rounded-full ring-2 ring-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-black tracking-tight text-base group-hover:text-zinc-700 transition-colors">
                {profileData.name}
              </span>
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                AI Systems Engineer
              </span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-6 text-[13px] font-medium text-zinc-600">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`transition-all duration-200 hover:text-black relative py-1 ${
                    isActive ? 'text-black font-semibold' : 'text-zinc-600'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow rounded-full" />
                  )}
                </a>
              );
            })}
          </div>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="/resume.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono text-zinc-800 bg-white border border-zinc-300 hover:border-black transition-all duration-200 shadow-sm"
            >
              <FileText className="w-3.5 h-3.5 text-zinc-600" />
              <span>Resume ↗</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold text-black bg-yellow hover:bg-yellow-warm transition-all duration-200 shadow-sm font-mono"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Connect</span>
            </a>
          </div>

          {/* Mobile hamburger */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href="/resume.html"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-xs font-mono text-zinc-800 border border-zinc-300 rounded-lg bg-white"
            >
              Resume
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-zinc-700 hover:text-black focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 py-4 px-3 bg-white border border-zinc-200 rounded-xl shadow-lg space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-xs font-mono text-zinc-800 hover:bg-zinc-100 rounded-lg"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2 border-t border-zinc-200">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-center py-2 rounded-lg bg-yellow text-black font-bold text-xs font-mono"
              >
                Connect With Yogesh
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
