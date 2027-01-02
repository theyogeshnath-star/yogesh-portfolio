import React, { useState } from 'react';
import { Mail, Phone, MapPin, Copy, Check, ArrowUpRight, FileText, Linkedin, ArrowUp } from 'lucide-react';
import profileData from '../data/profile.json';
import { MagneticButton } from './MagneticButton';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null);
  const [subject, setSubject] = useState('AI Engineer Opportunity');
  const [body, setBody] = useState('');

  const handleCopy = (val: string, kind: 'email' | 'phone') => {
    navigator.clipboard?.writeText(val);
    setCopied(kind);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleMailto = (e: React.FormEvent) => {
    e.preventDefault();
    const url = `mailto:${profileData.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = url;
  };

  return (
    <section id="contact" className="pt-28 pb-12 bg-[#141518] text-[#F7F6F2] border-t border-[#2C3039] relative overflow-hidden">
      <div className="absolute inset-0 charcoal-grid opacity-50 pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Giant Closing Headline */}
        <div className="mb-16">
          <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C58A28] font-semibold mb-4">
            06 / Connect
          </div>
          <h2
            className="font-poster uppercase tracking-[-0.02em] leading-[0.86] text-[#F7F6F2]"
            style={{ fontSize: 'clamp(3rem, 9.8vw, 9rem)' }}
          >
            LET&apos;S BUILD
            <br />
            <span className="text-stroke-amber">INTELLIGENCE.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#2C3039]">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-lg">
              Open to AI Engineer, Agentic AI Engineer, Generative AI Engineer, and LLM Application Engineer roles.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between p-4 rounded-xl bg-[#1B1D22] border border-[#2C3039]">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#C58A28]" />
                  <div>
                    <div className="text-[10px] font-mono uppercase text-zinc-500">Email</div>
                    <a
                      href={`mailto:${profileData.email}`}
                      className="text-sm font-mono text-white hover:text-[#E3B058] transition-colors"
                    >
                      {profileData.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(profileData.email, 'email')}
                  className="p-2 rounded-lg bg-[#141518] border border-[#2C3039] text-zinc-300 hover:text-white"
                  aria-label="Copy email address"
                >
                  {copied === 'email' ? <Check className="w-4 h-4 text-[#C58A28]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-[#1B1D22] border border-[#2C3039]">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#C58A28]" />
                  <div>
                    <div className="text-[10px] font-mono uppercase text-zinc-500">Phone</div>
                    <a
                      href={`tel:${profileData.phone.replace(/\s+/g, '')}`}
                      className="text-sm font-mono text-white hover:text-[#E3B058] transition-colors"
                    >
                      {profileData.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(profileData.phone, 'phone')}
                  className="p-2 rounded-lg bg-[#141518] border border-[#2C3039] text-zinc-300 hover:text-white"
                  aria-label="Copy phone number"
                >
                  {copied === 'phone' ? <Check className="w-4 h-4 text-[#C58A28]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-xl bg-[#1B1D22] border border-[#2C3039]">
                <MapPin className="w-4 h-4 text-[#C58A28]" />
                <div>
                  <div className="text-[10px] font-mono uppercase text-zinc-500">Location</div>
                  <div className="text-sm font-mono text-white">{profileData.location}</div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={profileData.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C58A28] text-[#141518] text-xs font-mono uppercase tracking-[0.1em] font-semibold hover:bg-[#E3B058] transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Open Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#2C3039] bg-[#1B1D22] text-zinc-200 text-xs font-mono uppercase tracking-[0.1em] hover:border-[#C58A28] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#C58A28]" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <form
              onSubmit={handleMailto}
              className="p-7 sm:p-8 rounded-2xl bg-[#1B1D22] border border-[#2C3039] space-y-4"
            >
              <div>
                <h3 className="font-display font-bold text-2xl text-white">Send an email</h3>
                <p className="text-xs font-mono text-zinc-400 mt-1">
                  Opens your default email client pre-addressed to {profileData.email}.
                </p>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#141518] border border-[#2C3039] text-sm text-white focus:outline-none focus:border-[#C58A28]"
                  required
                />
              </div>

              <div>
                <label htmlFor="contact-body" className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-body"
                  rows={5}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="Share role details, team focus, or project context..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#141518] border border-[#2C3039] text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#C58A28]"
                  required
                />
              </div>

              <MagneticButton
                type="submit"
                strength={0.14}
                className="w-full py-3 rounded-full bg-[#F7F6F2] text-[#141518] text-xs font-mono uppercase tracking-[0.12em] font-semibold hover:bg-[#C58A28] hover:text-[#141518] transition-colors"
              >
                Compose Email in Mail Client ↗
              </MagneticButton>
            </form>
          </div>
        </div>

        <footer className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <div>
            © {new Date().getFullYear()} {profileData.name} · AI Engineer · {profileData.location}
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-[#C58A28] transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </footer>
      </div>
    </section>
  );
};
