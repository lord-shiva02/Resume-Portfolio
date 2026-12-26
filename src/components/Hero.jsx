import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Download, Sparkles, Code, Terminal, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import Crosshair from './ui/Crosshair';
import ElectricBorder from './ui/ElectricBorder';
import StarBorder from './ui/StarBorder';
import { StrokeDrawType } from './ui/stroke-draw-type';
import { LiquidText } from './ui/liquid-text';

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [nameMode, setNameMode] = useState('stroke');
  const ctaContainerRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setNameMode('liquid');
    }, 3200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % PERSONAL_INFO.animatedTitles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const scrollToWork = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background cinematic lighting */}
      <div className="ambient-glow-gold top-10 left-1/4 -translate-x-1/2" />
      <div className="ambient-glow-amber bottom-10 right-10" />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left column: Text & CTA */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Status pill badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#101010]/80 border border-[#D4AF37]/30 shadow-[0_0_15px_rgba(212,175,55,0.15)] mb-6 backdrop-blur-md"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#D4AF37]"></span>
            </span>
            <span className="text-xs font-mono uppercase tracking-widest text-[#F5DE7A]">
              Available for Software Engineering Roles
            </span>
          </motion.div>

          {/* Subheading greeting */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-sm sm:text-base font-mono tracking-[0.25em] uppercase text-[#D4AF37] mb-2"
          >
            HELLO, I'M
          </motion.p>

          {/* Main Name: Combined StrokeDrawType + LiquidText */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="w-full max-w-[600px] mb-4"
          >
            <span className="sr-only">S.M. YUVARAJ</span>
            <div className="relative w-full">
              {nameMode === 'stroke' ? (
                <StrokeDrawType
                  text="S.M. YUVARAJ"
                  trigger="mount"
                  color="#D4AF37"
                  fillColor="#FFFFFF"
                  accentColor="#FFF7D6"
                  strokeWidth={2}
                  duration={1.3}
                  stagger={0.09}
                  delay={0.1}
                  fontSize={76}
                  fontWeight={800}
                  fontFamily="'Syne', sans-serif"
                  letterSpacing={-0.025}
                  tone="dark"
                  drainOnHover
                  className="justify-start"
                />
              ) : (
                <LiquidText
                  text="S.M. YUVARAJ"
                  tone="dark"
                  color="#FFFFFF"
                  highlight="#FFF7D6"
                  accentColor="#D4AF37"
                  fontSize={76}
                  fontWeight={800}
                  fontFamily="'Syne', sans-serif"
                  viscosity={0.55}
                  trailLength={8}
                  autoplay
                  className="w-full"
                />
              )}

              <div className="mt-1 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setNameMode((m) => (m === 'stroke' ? 'liquid' : 'stroke'))}
                  className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-[#101014] border border-[#D4AF37]/30 text-[#D4AF37] hover:bg-[#D4AF37]/15 transition-colors"
                >
                  {nameMode === 'stroke' ? 'Stroke Draw • Switch to Liquid' : 'Liquid Ink • Replay Stroke'}
                </button>
              </div>
            </div>
          </motion.h1>

          {/* Animated dynamic titles */}
          <div className="h-12 sm:h-14 mb-6 flex items-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={titleIndex}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="flex items-center gap-2"
              >
                <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                <span className="text-2xl sm:text-3xl md:text-4xl font-display font-bold gold-gradient-text">
                  {PERSONAL_INFO.animatedTitles[titleIndex]}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base sm:text-lg text-[#A0A0A0] max-w-2xl leading-relaxed mb-8"
          >
            "{PERSONAL_INFO.tagline}"
          </motion.p>

          {/* Action Buttons combining React Bits Crosshair + StarBorder */}
          <motion.div
            ref={ctaContainerRef}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative -mx-5 sm:-mx-6 px-5 sm:px-6 py-7 flex flex-wrap items-center gap-4 w-[calc(100%+2.5rem)] sm:w-auto rounded-2xl overflow-visible"
          >
            <Crosshair
              containerRef={ctaContainerRef}
              color="#D4AF37"
              targetEffect="lock"
              thickness={1}
              opacity={0.85}
              smoothing={0.35}
              showCoordinates
            />

            <StarBorder
              as="button"
              onClick={scrollToWork}
              color="#FFF7D6"
              trailColor="#D4AF37"
              backgroundColor="linear-gradient(135deg, #D4AF37 0%, #F5A623 50%, #D4AF37 100%)"
              textColor="#050505"
              borderColor="rgba(245, 222, 122, 0.5)"
              duration={4}
              direction="clockwise"
              stars={1}
              trailLength={0.3}
              thickness={1}
              radius={12}
              glow={0.6}
              hover="lap"
              sparkle={false}
              clickPulse
              theme="dark"
              className="relative z-10 w-full sm:w-auto px-7 py-3.5 font-semibold text-sm shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:shadow-[0_0_40px_rgba(212,175,55,0.6)] transition-shadow duration-300 group"
            >
              <span>Explore My Work</span>
              <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-1" />
            </StarBorder>

            <StarBorder
              as="a"
              href={PERSONAL_INFO.resumePath}
              download="S.M.Yuvaraj_Resume.pdf"
              color="#D4AF37"
              trailColor="#F5A623"
              backgroundColor="rgba(16, 16, 16, 0.9)"
              textColor="#FFFFFF"
              borderColor="rgba(212, 175, 55, 0.4)"
              duration={4}
              direction="clockwise"
              stars={1}
              trailLength={0.3}
              thickness={1}
              radius={12}
              glow={0.6}
              hover="lap"
              sparkle={false}
              clickPulse
              theme="dark"
              className="relative z-10 w-full sm:w-auto px-7 py-3.5 font-semibold text-sm hover:bg-[#181818] transition-colors duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.4)] group"
            >
              <Download className="w-4 h-4 text-[#D4AF37] transition-transform group-hover:-translate-y-0.5" />
              <span>Download Resume</span>
            </StarBorder>
          </motion.div>

          {/* Quick info badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-10 pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 w-full"
          >
            <div>
              <p className="text-xs text-[#A0A0A0]">Degree</p>
              <p className="text-sm font-semibold text-white font-mono">B.E. CSE (2023-27)</p>
            </div>
            <div>
              <p className="text-xs text-[#A0A0A0]">Internships</p>
              <p className="text-sm font-semibold text-[#D4AF37] font-mono">Dominova & NoviTech</p>
            </div>
            <div>
              <p className="text-xs text-[#A0A0A0]">Projects</p>
              <p className="text-sm font-semibold text-white font-mono">7+ Live Web Apps</p>
            </div>
            <div>
              <p className="text-xs text-[#A0A0A0]">Certifications</p>
              <p className="text-sm font-semibold text-[#F5A623] font-mono">Oracle, Forage, BSE</p>
            </div>
          </motion.div>
        </div>

        {/* Right column: Character Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="lg:col-span-5 flex justify-center items-center relative"
        >
          {/* Golden radial aura behind character */}
          <div className="absolute w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-gradient-to-tr from-[#D4AF37]/25 via-[#F5A623]/20 to-transparent blur-3xl pointer-events-none" />

          {/* Rotating decorative geometric ring */}
          <div className="absolute w-[340px] sm:w-[420px] h-[340px] sm:h-[420px] rounded-full border border-[#D4AF37]/20 border-dashed animate-[spin_40s_linear_infinite] pointer-events-none" />

          {/* Character card container with ElectricBorder */}
          <ElectricBorder
            color="#D4AF37"
            glowColor="#F5A623"
            speed={1}
            chaos={0.5}
            spread={0.6}
            strands={3}
            thickness={1.5}
            borderRadius={24}
            className="w-full max-w-[340px] sm:max-w-[380px]"
          >
            <div className="relative w-full rounded-3xl p-3 bg-gradient-to-b from-[#1a1812]/80 to-[#0a0a0c]/90 border border-[#D4AF37]/40 shadow-[0_0_50px_rgba(212,175,55,0.2)] backdrop-blur-xl group">
              {/* Inner frame matching 2:3 full-body portrait aspect ratio */}
              <div className="relative rounded-2xl overflow-hidden aspect-[2/3] bg-gradient-to-b from-[#121212] to-[#080808]">
                <img
                  src={PERSONAL_INFO.characterImage}
                  alt="S.M. Yuvaraj - Full Stack Developer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  onError={(e) => {
                    // Fallback to about photo if character image fails to load
                    e.target.src = PERSONAL_INFO.aboutPhoto;
                  }}
                />

                {/* Subtle bottom gradient without hiding shoes */}
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#050505]/90 via-[#050505]/30 to-transparent pointer-events-none" />

                {/* Floating tech badge top-right */}
                <div className="absolute top-3.5 right-3.5 px-3 py-1.5 rounded-xl bg-[#050505]/80 border border-[#D4AF37]/40 backdrop-blur-md flex items-center gap-2">
                  <Code className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span className="text-[11px] font-mono text-zinc-200">Full Stack & AI</span>
                </div>
              </div>

              {/* Character info bar below photo so full-body portrait & white sneakers remain unobstructed */}
              <div className="mt-3 p-3.5 rounded-2xl bg-[#101010]/90 border border-white/10 backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-display font-bold text-white text-base">S.M. Yuvaraj</h3>
                    <p className="text-xs text-[#D4AF37] font-mono">B.E. CSE &bull; RRASE College</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[10px] font-mono text-[#F5DE7A]">
                    Verified
                  </span>
                </div>
              </div>
            </div>
          </ElectricBorder>
        </motion.div>
      </div>

      {/* Scroll indicator chevron */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-70 hover:opacity-100 transition-opacity">
        <span className="text-[10px] font-mono tracking-widest text-[#A0A0A0] uppercase">Scroll</span>
        <ArrowDown className="w-4 h-4 text-[#D4AF37] animate-bounce" />
      </div>
    </section>
  );
}
