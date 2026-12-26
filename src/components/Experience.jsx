import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, Clock, Award, Sparkles, CheckCircle2 } from 'lucide-react';
import { INTERNSHIP_EXPERIENCE } from '../data/portfolioData';
import TearButton from './ui/kokonut-tear-button';

const CERTIFICATE_FILES = {
  'intern-1': '/certificates/SMYUVARAJ.pdf',
  'intern-2': '/certificates/SMYUVARAJ (mern st).pdf',
  'intern-3': '/certificates/S.M.YUVARAJ.pdf',
  'intern-4': '/certificates/SMYUVARAJ (2).pdf',
};

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#050505] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="ambient-glow-gold top-1/3 right-0" />
      <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#101010] border border-[#D4AF37]/30 text-xs font-mono text-[#D4AF37] uppercase tracking-widest mb-3"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Professional Career History</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-display font-bold text-white mb-4"
          >
            INTERNSHIP <span className="gold-gradient-text">EXPERIENCE</span>
          </motion.h2>
          <p className="text-sm sm:text-base text-[#A0A0A0] max-w-xl mx-auto">
            Practical industry exposure across Full Stack Engineering, MERN Stack Development, and UI/UX Architecture.
          </p>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-gradient-to-r from-[#D4AF37] to-[#F5A623] mx-auto rounded-full mt-4"
          />
        </div>

        {/* Timeline Container */}
        <div className="relative pl-6 sm:pl-10 border-l-2 border-[#D4AF37]/25 space-y-12 ml-2 sm:ml-6">
          {INTERNSHIP_EXPERIENCE.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative group"
            >
              {/* Timeline Node Icon */}
              <div className="absolute -left-[35px] sm:-left-[51px] top-1.5 w-8 sm:w-10 h-8 sm:h-10 rounded-full bg-[#101010] border-2 border-[#D4AF37] flex items-center justify-center text-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.4)] group-hover:scale-110 transition-transform">
                <Briefcase className="w-4 h-4" />
              </div>

              {/* Experience Card */}
              <div className="rounded-3xl p-6 sm:p-8 bg-[#0d0d10] border border-white/10 hover:border-[#D4AF37]/40 shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all duration-300">
                {/* Header row: Company and Badge */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <span className="text-xs sm:text-sm font-mono tracking-widest text-[#F5DE7A] uppercase px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30">
                    {item.company}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#D4AF37]">
                    <Award className="w-3.5 h-3.5" />
                    <span>{item.badge}</span>
                  </div>
                </div>

                {/* Role Title */}
                <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-3 group-hover:text-[#D4AF37] transition-colors">
                  {item.role}
                </h3>

                {/* Duration & Date Metadata */}
                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#A0A0A0] mb-5">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>{item.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#F5A623]" />
                    <span className="text-white">{item.dates}</span>
                  </div>
                </div>

                {/* Role Description */}
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6 font-normal">
                  {item.description}
                </p>

                {/* Skills tags + Kokonut TearButton Certificate Ticket */}
                <div className="flex flex-wrap items-center justify-between gap-6">
                  <div className="flex flex-wrap gap-2">
                    {item.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-xs font-mono px-3 py-1 rounded-lg bg-[#141418] text-zinc-300 border border-white/5"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="max-w-full overflow-x-auto py-1">
                    <TearButton
                      tone="gold"
                      icon={<Award className="size-4" />}
                      label={item.badge}
                      description="Tear stub to view certificate"
                      stubLabel="Tear"
                      confirmedLabel="Certificate Ready"
                      confirmedDescription={item.dates}
                      onConfirm={() => {
                        const fileUrl = CERTIFICATE_FILES[item.id];
                        if (fileUrl) {
                          window.open(fileUrl, '_blank', 'noopener,noreferrer');
                        }
                      }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
