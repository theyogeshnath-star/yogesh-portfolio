import React, { useState } from 'react';
import { Mail, Phone, MapPin, Copy, Check, ArrowUpRight, FileText, Linkedin, ArrowUp } from 'lucide-react';
import profileData from '../data/profile.json';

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
    <section id="contact" className="pt-24 pb-12 bg-[#111318] text-[#F8F7F4] border-t border-[#272C37]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#272C37]">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#F59E0B] font-semibold mb-3">
                05 / Contact
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight leading-[1.08]">
                Let’s build reliable AI systems.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed max-w-lg">
                Open to AI Engineer, Agentic AI Engineer, Generative AI Engineer, and LLM Application Engineer roles.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between p-4 rounded-xl bg-[#191C24] border border-[#272C37]">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#F59E0B]" />
                  <div>
                    <div className="text-[10px] font-mono uppercase text-zinc-500">Email</div>
                    <a
                      href={`mailto:${profileData.email}`}
                      className="text-sm font-mono text-white hover:text-[#F59E0B] transition-colors"
                    >
                      {profileData.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(profileData.email, 'email')}
                  className="p-2 rounded-lg bg-[#111318] border border-[#272C37] text-zinc-300 hover:text-white"
                  aria-label="Copy email address"
                >
                  {copied === 'email' ? <Check className="w-4 h-4 text-[#F59E0B]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-[#191C24] border border-[#272C37]">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#F59E0B]" />
                  <div>
                    <div className="text-[10px] font-mono uppercase text-zinc-500">Phone</div>
                    <a
                      href={`tel:${profileData.phone.replace(/\s+/g, '')}`}
                      className="text-sm font-mono text-white hover:text-[#F59E0B] transition-colors"
                    >
                      {profileData.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(profileData.phone, 'phone')}
                  className="p-2 rounded-lg bg-[#111318] border border-[#272C37] text-zinc-300 hover:text-white"
                  aria-label="Copy phone number"
                >
                  {copied === 'phone' ? <Check className="w-4 h-4 text-[#F59E0B]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-xl bg-[#191C24] border border-[#272C37]">
                <MapPin className="w-4 h-4 text-[#F59E0B]" />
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
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F59E0B] text-[#0E1015] text-xs font-mono font-semibold hover:bg-amber-400 transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Open Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#272C37] bg-[#191C24] text-zinc-200 text-xs font-mono hover:border-zinc-400 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>LinkedIn Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Direct Email Client Composer (no fake simulation) */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleMailto}
              className="p-7 rounded-2xl bg-[#191C24] border border-[#272C37] space-y-4"
            >
              <div>
                <h3 className="font-serif text-2xl font-medium text-white">Send an email</h3>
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
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#111318] border border-[#272C37] text-sm text-white focus:outline-none focus:border-[#F59E0B]"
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
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#111318] border border-[#272C37] text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#F59E0B]"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-white text-[#0E1015] text-xs font-mono font-semibold hover:bg-[#F59E0B] transition-colors"
              >
                Compose Email in Mail Client ↗
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <footer className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <div>
            © {new Date().getFullYear()} {profileData.name} · AI Engineer · {profileData.location}
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </footer>
      </div>
    </section>
  );
};
