import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0a0a0c] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="ambient-glow-amber top-1/2 right-1/4" />
      <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#101010] border border-[#D4AF37]/30 text-xs font-mono text-[#D4AF37] uppercase tracking-widest mb-3"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-display font-bold text-white mb-4"
          >
            ACADEMIC <span className="gold-gradient-text">EDUCATION</span>
          </motion.h2>
          <p className="text-sm sm:text-base text-[#A0A0A0] max-w-xl mx-auto">
            Formal engineering foundation in Computer Science, software engineering fundamentals, and emerging computational technologies.
          </p>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-gradient-to-r from-[#D4AF37] to-[#F5A623] mx-auto rounded-full mt-4"
          />
        </div>

        {/* Education Timeline Entry */}
        <div className="space-y-8">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-3xl p-8 sm:p-10 bg-[#0d0d10] border border-white/10 hover:border-[#D4AF37]/40 shadow-[0_10px_35px_rgba(0,0,0,0.6)] transition-all duration-300"
            >
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                    <GraduationCap className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-semibold text-[#D4AF37] mt-0.5">
                      {edu.institution}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#121216] border border-white/10 text-xs font-mono text-[#F5DE7A]">
                  <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{edu.period}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6 font-normal">
                {edu.description}
              </p>

              {/* Highlights */}
              <div className="pt-6 border-t border-white/5 space-y-2.5">
                <span className="text-xs font-mono uppercase tracking-wider text-[#A0A0A0] block mb-3">
                  Academic Focus & Highlights:
                </span>
                {edu.highlights.map((item, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-3 text-xs sm:text-sm text-zinc-300 font-sans">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
