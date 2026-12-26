import React from 'react';
import { ArrowUp, Mail, Phone, Heart } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './ui/Icons';
import { PERSONAL_INFO, NAV_LINKS } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-14 px-4 sm:px-6 lg:px-8 bg-[#050505] border-t border-[#D4AF37]/15 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Brand identity */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#101010] border border-[#D4AF37]/40 flex items-center justify-center text-transparent bg-clip-text bg-gradient-to-r from-white to-[#D4AF37] font-display font-bold text-xl shadow-[0_0_20px_rgba(212,175,55,0.2)]">
            SY
          </div>
          <div>
            <h3 className="font-display font-bold text-white text-base">
              S.M. YUVARAJ
            </h3>
            <p className="text-xs font-mono text-[#A0A0A0]">
              Full Stack Developer &bull; CSE Engineer
            </p>
          </div>
        </div>

        {/* Quick Nav Anchor links */}
        <div className="flex flex-wrap justify-center gap-6 text-xs font-mono text-[#A0A0A0]">
          {NAV_LINKS.slice(0, 6).map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-[#D4AF37] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Social and Back to Top */}
        <div className="flex items-center gap-3">
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-10 h-10 rounded-xl bg-[#101014] border border-white/10 flex items-center justify-center text-zinc-300 hover:text-[#D4AF37] hover:border-[#D4AF37]/40 transition-all"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-10 h-10 rounded-xl bg-[#101014] border border-white/10 flex items-center justify-center text-zinc-300 hover:text-[#D4AF37] hover:border-[#D4AF37]/40 transition-all"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            aria-label="Email"
            className="w-10 h-10 rounded-xl bg-[#101014] border border-white/10 flex items-center justify-center text-zinc-300 hover:text-[#D4AF37] hover:border-[#D4AF37]/40 transition-all"
          >
            <Mail className="w-4 h-4" />
          </a>

          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all ml-2"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-zinc-500 gap-4 text-center sm:text-left">
        <p>
          &copy; {new Date().getFullYear()} S.M. Yuvaraj. All rights reserved.
        </p>
        <p className="flex items-center justify-center gap-1">
          Designed with cinematic excellence &bull; Black & Gold Edition
        </p>
      </div>
    </footer>
  );
}
