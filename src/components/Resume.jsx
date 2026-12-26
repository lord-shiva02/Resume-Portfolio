import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Download,
  Eye,
  Sparkles,
  CheckCircle,
  ExternalLink,
  X,
  FileCheck2,
  Calendar,
  Briefcase
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Resume() {
  const [showPdfModal, setShowPdfModal] = useState(false);

  return (
    <section id="resume" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#050505] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="ambient-glow-gold top-1/4 left-1/4" />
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
            <span>Curriculum Vitae</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-display font-bold text-white mb-4"
          >
            MY PROFESSIONAL <span className="gold-gradient-text">RESUME</span>
          </motion.h2>
          <p className="text-base sm:text-lg text-[#A0A0A0] max-w-2xl mx-auto">
            Explore my educational background, technical skills, projects, internship experience and certifications.
          </p>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-gradient-to-r from-[#D4AF37] to-[#F5A623] mx-auto rounded-full mt-4"
          />
        </div>

        {/* Resume Feature Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl p-8 sm:p-12 bg-gradient-to-b from-[#121216] to-[#0a0a0c] border border-[#D4AF37]/30 shadow-[0_15px_50px_rgba(0,0,0,0.6)] backdrop-blur-xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Left preview icon representation */}
            <div className="md:col-span-4 flex flex-col items-center justify-center p-8 rounded-2xl bg-[#070709] border border-white/5 text-center">
              <div className="w-20 h-20 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] mb-4 shadow-[0_0_25px_rgba(212,175,55,0.25)]">
                <FileText className="w-10 h-10" />
              </div>
              <h3 className="font-display font-bold text-lg text-white">S.M. Yuvaraj</h3>
              <p className="text-xs font-mono text-[#D4AF37] mt-1">Official Resume PDF</p>
              <div className="mt-4 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Verified & Ready</span>
              </div>
            </div>

            {/* Right Summary & Action Buttons */}
            <div className="md:col-span-8 flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#F5DE7A] block mb-2">
                  Document Overview
                </span>
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-4">
                  Full Stack Developer Curriculum Vitae
                </h3>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6">
                  Comprehensive professional document detailing B.E. Computer Science degree at RRASE College of Engineering, four internships at Dominova & NoviTech R&D, seven deployed web applications, and twelve verified credentials.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
                  <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                    <p className="text-[11px] text-[#A0A0A0] font-mono">Format</p>
                    <p className="text-xs font-semibold text-white">Adobe PDF</p>
                  </div>
                  <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                    <p className="text-[11px] text-[#A0A0A0] font-mono">Last Updated</p>
                    <p className="text-xs font-semibold text-[#D4AF37]">Current Edition</p>
                  </div>
                  <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                    <p className="text-[11px] text-[#A0A0A0] font-mono">Status</p>
                    <p className="text-xs font-semibold text-emerald-400">Available</p>
                  </div>
                </div>
              </div>

              {/* Strict Buttons: View Resume and Download Resume */}
              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={() => setShowPdfModal(true)}
                  className="flex-1 sm:flex-none px-7 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-[#D4AF37] to-[#F5A623] text-black hover:opacity-95 transition-all duration-300 shadow-[0_0_25px_rgba(212,175,55,0.35)] flex items-center justify-center gap-2 group"
                >
                  <Eye className="w-4 h-4" />
                  <span>View Resume</span>
                </button>

                <a
                  href={PERSONAL_INFO.resumePath}
                  download="S.M.Yuvaraj_Resume.pdf"
                  className="flex-1 sm:flex-none px-7 py-3.5 rounded-xl font-semibold text-sm bg-[#181820] text-white border border-[#D4AF37]/40 hover:bg-[#D4AF37] hover:text-black hover:border-transparent transition-all duration-300 flex items-center justify-center gap-2 group shadow-md"
                >
                  <Download className="w-4 h-4 text-[#D4AF37] group-hover:text-black transition-colors" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Fullscreen PDF Preview Modal */}
      <AnimatePresence>
        {showPdfModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-xl"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowPdfModal(false);
            }}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-4xl h-[90vh] rounded-3xl bg-[#0e0e12] border border-[#D4AF37]/40 shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#14141a]">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-[#D4AF37]" />
                  <span className="font-display font-bold text-white text-base">
                    S.M. Yuvaraj &bull; Resume Viewer
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={PERSONAL_INFO.resumePath}
                    download="S.M.Yuvaraj_Resume.pdf"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#D4AF37] text-black font-semibold text-xs"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>
                  <button
                    onClick={() => setShowPdfModal(false)}
                    className="p-1.5 rounded-lg bg-zinc-800 text-zinc-300 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* PDF Embed Object */}
              <div className="flex-1 w-full bg-zinc-900">
                <object
                  data={`${PERSONAL_INFO.resumePath}#toolbar=1`}
                  type="application/pdf"
                  className="w-full h-full"
                >
                  <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                    <p className="text-zinc-300 mb-4">
                      Direct PDF preview is supported. You can also download it directly:
                    </p>
                    <a
                      href={PERSONAL_INFO.resumePath}
                      download="S.M.Yuvaraj_Resume.pdf"
                      className="px-6 py-3 rounded-xl bg-[#D4AF37] text-black font-semibold text-sm"
                    >
                      Download Resume PDF
                    </a>
                  </div>
                </object>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
