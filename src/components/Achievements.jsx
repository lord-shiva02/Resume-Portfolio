import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, Target, Sparkles, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { ACHIEVEMENTS } from '../data/portfolioData';

const achIcons = {
  Trophy: Trophy,
  Award: Award,
  Target: Target,
};

export default function Achievements() {
  const triggerConfetti = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 45,
      spread: 60,
      origin: { x, y },
      colors: ['#D4AF37', '#F5A623', '#F5DE7A', '#FFFFFF'],
      disableForReducedMotion: true,
    });
  };

  return (
    <section id="achievements" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#050505] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="ambient-glow-gold top-1/2 left-1/3" />
      <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#101010] border border-[#D4AF37]/30 text-xs font-mono text-[#D4AF37] uppercase tracking-widest mb-3"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Honors & Recognitions</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-display font-bold text-white mb-4"
          >
            KEY <span className="gold-gradient-text">ACHIEVEMENTS</span>
          </motion.h2>
          <p className="text-sm sm:text-base text-[#A0A0A0] max-w-xl mx-auto">
            Recognitions in generative AI innovation, corporate ambassadorship, and strategy consulting simulation.
          </p>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-gradient-to-r from-[#D4AF37] to-[#F5A623] mx-auto rounded-full mt-4"
          />
        </div>

        {/* 3 Premium Achievement Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ACHIEVEMENTS.map((item, index) => {
            const IconComponent = achIcons[item.icon] || Trophy;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                onClick={triggerConfetti}
                className="relative rounded-3xl p-8 bg-[#0d0d10] border border-white/10 hover:border-[#D4AF37]/50 shadow-[0_10px_35px_rgba(0,0,0,0.6)] hover:shadow-[0_15px_45px_rgba(212,175,55,0.25)] transition-all duration-500 group flex flex-col justify-between cursor-pointer"
              >
                <div>
                  {/* Top Bar with Icon & Tag */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] group-hover:scale-110 group-hover:bg-[#D4AF37] group-hover:text-black transition-all shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                      <IconComponent className="w-7 h-7" />
                    </div>
                    <span className="text-[11px] font-mono uppercase tracking-widest text-[#F5DE7A] px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/25">
                      {item.tag}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white group-hover:text-[#D4AF37] transition-colors mb-3">
                    {item.title}
                  </h3>

                  {/* Organization & Date */}
                  <div className="flex items-center gap-2 text-xs font-mono text-[#D4AF37] mb-4">
                    <span>{item.organization}</span>
                    <span>&bull;</span>
                    <span className="text-[#A0A0A0]">{item.date}</span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-zinc-300 leading-relaxed mb-6 font-normal">
                    {item.description}
                  </p>
                </div>

                {/* Footer validation pill */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#A0A0A0]">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                    <span>Verified Milestone</span>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500 group-hover:text-[#D4AF37] transition-colors">
                    Click for celebration
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
