import React, { useState } from 'react';
import { 
  Mail, 
  Linkedin, 
  FileText, 
  Copy, 
  Check, 
  Send, 
  Phone, 
  MapPin, 
  Sparkles
} from 'lucide-react';
import profileData from '../data/profile.json';

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [formMessage, setFormMessage] = useState('');

  const copyToClipboard = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2500);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formMessage.trim()) return;
    setFormSent(true);
    setTimeout(() => {
      setFormSent(false);
      setFormMessage('');
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 border-t border-zinc-800 bg-[#0A0A0A] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with 1-Line Subtitle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div>
            <div className="flex items-center gap-2 text-yellow font-mono text-xs tracking-widest uppercase mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow animate-pulse" />
              <span>08 / CONNECT &amp; ENGAGE</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight">
              Let’s build something <br className="hidden sm:inline" />
              <span className="text-yellow">genuinely useful.</span>
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm font-mono text-zinc-400 leading-relaxed">
            Direct touchpoints for senior AI engineering roles and collaborations.
          </p>
        </div>

        {/* Contact Container */}
        <div className="rounded-3xl p-6 sm:p-10 bg-[#121212] border border-zinc-800 shadow-2xl relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left: Contact Info */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-mono text-yellow uppercase tracking-wider font-bold">
                  Direct Inquiries
                </span>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mt-1">
                  Ready to deploy intelligent agents in your stack?
                </h3>
                <p className="text-sm text-zinc-300 mt-2 leading-relaxed">
                  Available for senior AI engineering roles, multi-agent systems, and production RAG architecture discussions.
                </p>
              </div>

              {/* Direct Touchpoints */}
              <div className="space-y-3 pt-2">
                
                {/* Email card */}
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-yellow/15 border border-yellow/30 flex items-center justify-center text-yellow">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-zinc-400 uppercase">Email Address</div>
                      <a href={`mailto:${profileData.email}`} className="text-xs sm:text-sm font-mono text-white hover:text-yellow font-medium transition-colors">
                        {profileData.email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => copyToClipboard(profileData.email, 'email')}
                    className="p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-300 transition-colors"
                    title="Copy Email"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-yellow" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Phone card */}
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-yellow/15 border border-yellow/30 flex items-center justify-center text-yellow">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-zinc-400 uppercase">Telephone / WhatsApp</div>
                      <a href={`tel:${profileData.phone}`} className="text-xs sm:text-sm font-mono text-white hover:text-yellow font-medium transition-colors">
                        {profileData.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => copyToClipboard(profileData.phone, 'phone')}
                    className="p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-300 transition-colors"
                    title="Copy Phone"
                  >
                    {copiedPhone ? <Check className="w-4 h-4 text-yellow" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Location card */}
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-zinc-900 border border-zinc-800">
                  <div className="w-9 h-9 rounded-lg bg-yellow/15 border border-yellow/30 flex items-center justify-center text-yellow">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-zinc-400 uppercase">Base Location</div>
                    <div className="text-xs sm:text-sm font-mono text-white font-medium">
                      {profileData.location}
                    </div>
                  </div>
                </div>

              </div>

              {/* Action Buttons Row */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="/resume.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-yellow hover:bg-yellow-400 text-black font-bold font-mono text-xs transition-colors shadow-xs"
                >
                  <FileText className="w-4 h-4" />
                  <span>View Official Resume ↗</span>
                </a>

                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 font-mono text-xs transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-yellow" />
                  <span>LinkedIn Profile ↗</span>
                </a>
              </div>

            </div>

            {/* Right Quick Note Card */}
            <div className="lg:col-span-5 flex flex-col justify-between p-6 rounded-2xl bg-[#0A0A0A] border border-zinc-800">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-yellow uppercase tracking-wider mb-2 font-bold">
                  <Sparkles className="w-4 h-4" />
                  <span>Direct Message</span>
                </div>
                <h4 className="font-display font-bold text-white text-lg mb-1">
                  Send a Quick Note
                </h4>
                <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                  Have an open role or architecture problem? Write to me directly.
                </p>

                <form onSubmit={handleSubmit} className="space-y-3">
                  <div>
                    <textarea
                      rows={4}
                      value={formMessage}
                      onChange={(e) => setFormMessage(e.target.value)}
                      placeholder="Hi Yogesh, I'd like to discuss an Agentic AI role or RAG project..."
                      className="w-full p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-yellow transition-colors"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-yellow hover:bg-yellow-400 text-black font-bold font-mono text-xs flex items-center justify-center gap-2 transition-all shadow-xs"
                  >
                    <Send className="w-3.5 h-3.5 fill-black" />
                    <span>Send Message</span>
                  </button>
                </form>

                {formSent && (
                  <div className="mt-3 p-3 rounded-xl bg-zinc-900 border border-yellow/40 text-yellow text-xs font-mono flex items-center gap-2">
                    <Check className="w-4 h-4 shrink-0 text-yellow" />
                    <span>Thank you! Your note has been received. I'll get back to you shortly.</span>
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-800 text-[11px] font-mono text-zinc-400 flex items-center justify-between">
                <span>Response Time: &lt; 24h</span>
                <span className="text-zinc-300 flex items-center gap-1 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Actively Monitoring
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};