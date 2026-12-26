import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Award, CheckCircle2, Sparkles, GraduationCap } from 'lucide-react';
import { PERSONAL_INFO, ABOUT_TEXT, HIGHLIGHT_STATS } from '../data/portfolioData';
import GlyphMoundVoiceInput from './ui/glyph-mound-voice-input';

export default function About() {
  return (
    <section id="about" className="relative py-28 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#0a0a0c]">
      {/* Ambient background glow */}
      <div className="ambient-glow-gold top-1/3 -left-48" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#101010] border border-[#D4AF37]/30 text-xs font-mono text-[#D4AF37] uppercase tracking-widest mb-3"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Discover My Journey</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-display font-bold text-white mb-4"
          >
            ABOUT <span className="gold-gradient-text">ME</span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-gradient-to-r from-[#D4AF37] to-[#F5A623] mx-auto rounded-full"
          />
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Column 1: Photos & Media Showcase */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="relative w-full max-w-sm">
              {/* Outer decorative card */}
              <div className="relative rounded-3xl p-3 bg-gradient-to-b from-[#1c1a14] to-[#0f0e0c] border border-[#D4AF37]/40 shadow-[0_15px_40px_rgba(0,0,0,0.6)] backdrop-blur-xl">
                <div className="relative rounded-2xl overflow-hidden aspect-[2/3] bg-[#121212]">
                  <img
                    src={PERSONAL_INFO.characterImage}
                    alt="S.M. Yuvaraj portrait"
                    className="w-full h-full object-cover object-center hover:scale-[1.03] transition-transform duration-700"
                    onError={(e) => {
                      e.target.src = PERSONAL_INFO.aboutPhoto;
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#050505]/85 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Overlay badge below photo so full suit & white sneakers remain visible */}
                <div className="mt-3 p-3.5 rounded-2xl bg-[#101010]/90 border border-[#D4AF37]/30 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] shrink-0">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-white text-xs font-semibold">RRASE College of Engineering</p>
                      <p className="text-[#A0A0A0] text-[11px] font-mono">B.E. Computer Science & Eng. (2023–2027)</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating secondary badge */}
              <div className="absolute -bottom-5 -right-5 hidden sm:flex items-center gap-2 p-3.5 rounded-2xl bg-[#151410] border border-[#D4AF37]/50 shadow-[0_10px_25px_rgba(212,175,55,0.25)] backdrop-blur-md">
                <Award className="w-5 h-5 text-[#D4AF37]" />
                <div>
                  <p className="text-xs font-bold text-white">Dominova & NoviTech</p>
                  <p className="text-[10px] text-[#D4AF37] font-mono">4 Internships Completed</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Column 2: Verbatim Bio & Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <div className="space-y-4 text-base sm:text-lg text-zinc-300 leading-relaxed font-normal">
              <div className="border-l-2 border-[#D4AF37] pl-4 py-1 bg-[#D4AF37]/5 rounded-r-xl">
                <GlyphMoundVoiceInput
                  variant="glyph"
                  phrase={ABOUT_TEXT.paragraph1}
                  placeholder="Tap the key to hear S.M. Yuvaraj's intro"
                  listeningLabel="Dictating bio…"
                  autoPlay
                  height="auto"
                  maxWidth="100%"
                  className="!bg-transparent !px-0 !justify-start"
                />
              </div>
              <p>
                {ABOUT_TEXT.paragraph2}
              </p>
              <p>
                {ABOUT_TEXT.paragraph3}
              </p>
              <p className="text-[#F5DE7A] font-medium">
                {ABOUT_TEXT.paragraph4}
              </p>
            </div>

            {/* Statistics grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              {HIGHLIGHT_STATS.map((stat, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-[#121214] border border-white/5 hover:border-[#D4AF37]/30 transition-all text-center group"
                >
                  <span className="block text-2xl sm:text-3xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-[#D4AF37] to-[#F5A623] group-hover:scale-105 transition-transform">
                    {stat.value}
                  </span>
                  <span className="text-xs text-[#A0A0A0] mt-1 block font-mono">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Direct Contact info cards */}
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#121214] border border-white/10 hover:border-[#D4AF37]/40 text-xs font-mono text-zinc-300 hover:text-white transition-all"
              >
                <Mail className="w-4 h-4 text-[#D4AF37]" />
                <span>{PERSONAL_INFO.email}</span>
              </a>

              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#121214] border border-white/10 hover:border-[#D4AF37]/40 text-xs font-mono text-zinc-300 hover:text-white transition-all"
              >
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                <span>{PERSONAL_INFO.phone}</span>
              </a>

              <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#121214] border border-white/10 text-xs font-mono text-zinc-300">
                <MapPin className="w-4 h-4 text-[#D4AF37]" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
