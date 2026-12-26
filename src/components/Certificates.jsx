import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  Sparkles,
  ExternalLink,
  Download,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  ChevronLeft,
  ChevronRight,
  X,
  FileCheck,
  RotateCcw
} from 'lucide-react';
import { CERTIFICATES } from '../data/portfolioData';

export default function Certificates() {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [activeCertIndex, setActiveCertIndex] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const categories = [
    'ALL',
    'Cloud',
    'Programming',
    'Development',
    'Internship',
    'Design',
    'Consulting',
    'Finance',
    'AI & Innovation'
  ];

  const filteredCerts =
    selectedCategory === 'ALL'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === selectedCategory);

  const activeCert =
    activeCertIndex !== null ? CERTIFICATES[activeCertIndex] : null;

  // Open modal
  const openModal = (certId) => {
    const idx = CERTIFICATES.findIndex((c) => c.id === certId);
    if (idx !== -1) {
      setActiveCertIndex(idx);
      setZoomLevel(1);
    }
  };

  // Close modal
  const closeModal = () => {
    setActiveCertIndex(null);
    setZoomLevel(1);
    setIsFullscreen(false);
  };

  // Next / Previous
  const nextCert = useCallback(() => {
    if (activeCertIndex === null) return;
    setActiveCertIndex((prev) => (prev + 1) % CERTIFICATES.length);
    setZoomLevel(1);
  }, [activeCertIndex]);

  const prevCert = useCallback(() => {
    if (activeCertIndex === null) return;
    setActiveCertIndex(
      (prev) => (prev - 1 + CERTIFICATES.length) % CERTIFICATES.length
    );
    setZoomLevel(1);
  }, [activeCertIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activeCertIndex === null) return;
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowRight') nextCert();
      if (e.key === 'ArrowLeft') prevCert();
      if (e.key === '+' || e.key === '=') setZoomLevel((z) => Math.min(z + 0.25, 3));
      if (e.key === '-') setZoomLevel((z) => Math.max(z - 0.25, 0.5));
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeCertIndex, nextCert, prevCert]);

  // Fullscreen toggle
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      setIsFullscreen(false);
    }
  };

  return (
    <section id="certificates" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0a0a0c] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="ambient-glow-amber top-1/2 left-0" />
      <div className="ambient-glow-gold bottom-0 right-10" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#101010] border border-[#D4AF37]/30 text-xs font-mono text-[#D4AF37] uppercase tracking-widest mb-3"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Verified Credentials</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-display font-bold text-white mb-4"
          >
            CERTIFICATE <span className="gold-gradient-text">GALLERY</span>
          </motion.h2>
          <p className="text-sm sm:text-base text-[#A0A0A0] max-w-xl mx-auto">
            12 authentic verified certificates spanning cloud computing, full stack & MERN engineering, UI/UX design, and AI innovation.
          </p>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-gradient-to-r from-[#D4AF37] to-[#F5A623] mx-auto rounded-full mt-4"
          />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-medium tracking-wide transition-all duration-300 font-mono ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#F5A623] text-black font-semibold shadow-[0_0_20px_rgba(212,175,55,0.4)]'
                    : 'bg-[#101010] text-[#A0A0A0] border border-white/5 hover:border-[#D4AF37]/30 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Certificate Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCerts.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              onClick={() => openModal(cert.id)}
              className="group cursor-pointer rounded-3xl p-4 bg-[#101014] border border-white/10 hover:border-[#D4AF37]/50 shadow-[0_8px_30px_rgba(0,0,0,0.5)] hover:shadow-[0_12px_40px_rgba(212,175,55,0.2)] transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image Preview Container */}
              <div className="relative rounded-2xl overflow-hidden aspect-[16/11] bg-black/80 mb-4 border border-white/5">
                <img
                  src={cert.previewUrl}
                  alt={cert.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                {/* Fallback placeholder if preview file missing */}
                <div className="hidden absolute inset-0 items-center justify-center flex-col bg-[#141418] p-4 text-center">
                  <FileCheck className="w-10 h-10 text-[#D4AF37] mb-2" />
                  <span className="text-xs font-mono text-zinc-300">Original Document Available</span>
                </div>

                {/* Overlay with zoom hint */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-xs">
                  <span className="px-3 py-1.5 rounded-xl bg-[#D4AF37] text-black font-semibold text-xs flex items-center gap-1.5 shadow-lg">
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>View Certificate</span>
                  </span>
                </div>

                {/* Category badge */}
                <span className="absolute top-3 left-3 text-[10px] font-mono px-2.5 py-1 rounded-md bg-[#050505]/85 border border-[#D4AF37]/30 text-[#F5DE7A] backdrop-blur-md">
                  {cert.category}
                </span>
              </div>

              {/* Title & Metadata */}
              <div>
                <h3 className="font-display font-bold text-base text-white group-hover:text-[#D4AF37] transition-colors line-clamp-2 mb-2">
                  {cert.title}
                </h3>
                <div className="flex items-center justify-between text-xs font-mono text-[#A0A0A0] pt-2 border-t border-white/5">
                  <span className="truncate max-w-[180px]">{cert.issuer}</span>
                  <span className="text-[#D4AF37]">{cert.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interactive Certificate Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-xl"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeModal();
            }}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-5xl max-h-[92vh] rounded-3xl bg-[#0e0e12] border border-[#D4AF37]/40 shadow-[0_0_60px_rgba(212,175,55,0.25)] flex flex-col overflow-hidden"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#14141a]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm sm:text-base text-white truncate max-w-xs sm:max-w-lg">
                      {activeCert.title}
                    </h4>
                    <p className="text-xs font-mono text-[#A0A0A0]">
                      {activeCert.issuer} &bull; {activeCert.date}
                    </p>
                  </div>
                </div>

                {/* Action Controls */}
                <div className="flex items-center gap-2">
                  <a
                    href={activeCert.fileUrl}
                    download
                    className="p-2 rounded-xl bg-[#1a1a24] text-zinc-300 hover:text-white hover:bg-[#D4AF37] hover:text-black transition-colors"
                    title="Download Original File"
                  >
                    <Download className="w-4 h-4" />
                  </a>

                  <button
                    onClick={toggleFullscreen}
                    className="hidden sm:block p-2 rounded-xl bg-[#1a1a24] text-zinc-300 hover:text-white transition-colors"
                    title="Toggle Fullscreen"
                  >
                    {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                  </button>

                  <button
                    onClick={closeModal}
                    className="p-2 rounded-xl bg-[#1a1a24] text-zinc-300 hover:text-red-400 transition-colors"
                    title="Close (Esc)"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Modal Body: Certificate View with Zoom & Navigation */}
              <div className="relative flex-1 min-h-[300px] sm:min-h-[500px] max-h-[70vh] bg-black/80 flex items-center justify-center overflow-auto p-4 select-none">
                {/* Prev Navigation Button */}
                <button
                  onClick={prevCert}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-[#101010]/80 border border-white/20 text-white hover:bg-[#D4AF37] hover:text-black transition-all shadow-lg"
                  title="Previous Certificate (Left Arrow)"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Certificate Display */}
                <div
                  className="transition-transform duration-200 flex items-center justify-center"
                  style={{ transform: `scale(${zoomLevel})` }}
                >
                  <img
                    src={activeCert.previewUrl}
                    alt={activeCert.title}
                    className="max-h-[62vh] max-w-full rounded-xl object-contain shadow-2xl border border-white/10"
                  />
                </div>

                {/* Next Navigation Button */}
                <button
                  onClick={nextCert}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-[#101010]/80 border border-white/20 text-white hover:bg-[#D4AF37] hover:text-black transition-all shadow-lg"
                  title="Next Certificate (Right Arrow)"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              {/* Modal Bottom Bar with Zoom & Index Info */}
              <div className="flex flex-wrap items-center justify-between px-6 py-3 border-t border-white/10 bg-[#14141a] text-xs font-mono">
                <span className="text-[#A0A0A0]">
                  Certificate {activeCertIndex + 1} of {CERTIFICATES.length}
                </span>

                {/* Zoom Controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setZoomLevel((z) => Math.max(z - 0.25, 0.5))}
                    className="p-1.5 rounded-lg bg-[#20202c] hover:bg-[#D4AF37] hover:text-black transition-colors"
                    title="Zoom Out (-)"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <span className="px-2 py-1 text-zinc-300">
                    {Math.round(zoomLevel * 100)}%
                  </span>
                  <button
                    onClick={() => setZoomLevel((z) => Math.min(z + 0.25, 3))}
                    className="p-1.5 rounded-lg bg-[#20202c] hover:bg-[#D4AF37] hover:text-black transition-colors"
                    title="Zoom In (+)"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setZoomLevel(1)}
                    className="p-1.5 rounded-lg bg-[#20202c] hover:bg-[#D4AF37] hover:text-black transition-colors"
                    title="Reset Zoom"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>

                {/* Original File Link */}
                <a
                  href={activeCert.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[#D4AF37] hover:underline"
                >
                  <span>Open Raw File</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
