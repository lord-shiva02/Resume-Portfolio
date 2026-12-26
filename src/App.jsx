import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Preloader from './components/ui/Preloader';
import CustomCursor from './components/ui/CustomCursor';
import GoldenCanvas from './components/3d/GoldenCanvas';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certificates from './components/Certificates';
import Achievements from './components/Achievements';
import Education from './components/Education';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Refresh scrolltrigger after loading completes
    if (!loading) {
      setTimeout(() => {
        ScrollTrigger.refresh();
      }, 500);
    }
  }, [loading]);

  return (
    <div className="relative min-h-screen bg-[#050505] text-white selection:bg-[#D4AF37]/30 selection:text-[#F5DE7A] overflow-x-hidden font-sans">
      {/* Cinematic Preloader */}
      <AnimatePresence mode="wait">
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {/* Interactive Custom Cursor */}
      <CustomCursor />

      {/* Dynamic 3D Particle Ambient Canvas */}
      <GoldenCanvas />

      {/* Navigation Header */}
      <Navbar />

      {/* Main Portfolio Sections */}
      <main className="relative z-10 flex flex-col">
        {/* 1. Home / Hero */}
        <Hero />

        {/* 2. About Me */}
        <About />

        {/* 3. Technical Skills */}
        <Skills />

        {/* 4. Projects Showcase (7 Projects) */}
        <Projects />

        {/* 5. Internship Experience (4 Timeline Entries) */}
        <Experience />

        {/* 6. Certificate Gallery (12 Certificates + Modal) */}
        <Certificates />

        {/* 7. Achievements */}
        <Achievements />

        {/* 8. Education */}
        <Education />

        {/* 9. Professional Resume */}
        <Resume />

        {/* 10. Contact Section */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
