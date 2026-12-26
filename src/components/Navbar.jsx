import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ArrowUpRight,
  Download,
} from 'lucide-react';
import {
  IoHomeOutline,
  IoPersonOutline,
  IoCodeSlashOutline,
  IoLayersOutline,
  IoBriefcaseOutline,
  IoRibbonOutline,
  IoTrophyOutline,
  IoSchoolOutline,
  IoDocumentTextOutline,
  IoMailOutline,
  IoDownloadOutline,
  IoChatbubblesOutline,
} from 'react-icons/io5';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';
import TechText from './ui/TechText';
import GradientMenu from './ui/gradient-menu';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Determine active section
      const sections = NAV_LINKS.map((link) => link.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'py-3 bg-[#050505]/80 backdrop-blur-xl border-b border-[#D4AF37]/15 shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              aria-label="S.M. Yuvaraj — Home"
              className="block w-[180px] sm:w-[220px] h-[50px] shrink-0"
            >
              <TechText
                text="S.M. YUVARAJ"
                fontFamily="'Syne', sans-serif"
                fontWeight={700}
                fontSize={22}
                letterSpacing={-0.02}
                align="left"
                color="#FFFFFF"
                accentColor="#D4AF37"
                reveal="letter"
                dashLength={4}
                dashGap={2}
                specks={15}
                labels={false}
                intro="none"
                introDuration={2}
                clickKick
                guides={false}
              />
            </a>

            {/* Desktop Gradient Menu (10 sections + Resume Download + Let's Talk) */}
            <div className="hidden lg:flex items-center">
              <GradientMenu
                compact
                items={[
                  {
                    title: 'Home',
                    href: '#home',
                    icon: <IoHomeOutline />,
                    gradientFrom: '#D4AF37',
                    gradientTo: '#F5A623',
                    active: activeSection === 'home',
                  },
                  {
                    title: 'About',
                    href: '#about',
                    icon: <IoPersonOutline />,
                    gradientFrom: '#F5DE7A',
                    gradientTo: '#D4AF37',
                    active: activeSection === 'about',
                  },
                  {
                    title: 'Skills',
                    href: '#skills',
                    icon: <IoCodeSlashOutline />,
                    gradientFrom: '#D4AF37',
                    gradientTo: '#F5A623',
                    active: activeSection === 'skills',
                  },
                  {
                    title: 'Projects',
                    href: '#projects',
                    icon: <IoLayersOutline />,
                    gradientFrom: '#F5A623',
                    gradientTo: '#FFF7D6',
                    active: activeSection === 'projects',
                  },
                  {
                    title: 'Experience',
                    href: '#experience',
                    icon: <IoBriefcaseOutline />,
                    gradientFrom: '#D4AF37',
                    gradientTo: '#F5A623',
                    active: activeSection === 'experience',
                  },
                  {
                    title: 'Certificates',
                    href: '#certificates',
                    icon: <IoRibbonOutline />,
                    gradientFrom: '#F5DE7A',
                    gradientTo: '#F5A623',
                    active: activeSection === 'certificates',
                  },
                  {
                    title: 'Achievements',
                    href: '#achievements',
                    icon: <IoTrophyOutline />,
                    gradientFrom: '#D4AF37',
                    gradientTo: '#FFF7D6',
                    active: activeSection === 'achievements',
                  },
                  {
                    title: 'Education',
                    href: '#education',
                    icon: <IoSchoolOutline />,
                    gradientFrom: '#F5A623',
                    gradientTo: '#D4AF37',
                    active: activeSection === 'education',
                  },
                  {
                    title: 'Resume',
                    href: '#resume',
                    icon: <IoDocumentTextOutline />,
                    gradientFrom: '#D4AF37',
                    gradientTo: '#F5DE7A',
                    active: activeSection === 'resume',
                  },
                  {
                    title: 'Contact',
                    href: '#contact',
                    icon: <IoMailOutline />,
                    gradientFrom: '#F5A623',
                    gradientTo: '#D4AF37',
                    active: activeSection === 'contact',
                  },
                  {
                    title: 'Resume PDF',
                    href: PERSONAL_INFO.resumePath,
                    download: 'S.M.Yuvaraj_Resume.pdf',
                    icon: <IoDownloadOutline />,
                    gradientFrom: '#FFF7D6',
                    gradientTo: '#D4AF37',
                  },
                  {
                    title: "Let's Talk",
                    href: '#contact',
                    icon: <IoChatbubblesOutline />,
                    gradientFrom: '#D4AF37',
                    gradientTo: '#F5A623',
                  },
                ]}
                onItemClick={(e, item) => {
                  if (item.href && item.href.startsWith('#')) {
                    handleLinkClick(e, item.href);
                  }
                }}
              />
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
                className="p-2.5 rounded-xl bg-[#101010] border border-[#D4AF37]/30 text-white hover:text-[#D4AF37] transition-colors"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[70px] z-30 p-4 bg-[#0a0a0c]/95 border-b border-[#D4AF37]/20 backdrop-blur-2xl lg:hidden shadow-2xl"
          >
            <div className="flex flex-col gap-2 max-h-[75vh] overflow-y-auto py-2">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/40'
                        : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-50" />
                  </a>
                );
              })}

              <div className="pt-4 border-t border-zinc-800 flex flex-col gap-2 mt-2">
                <a
                  href={PERSONAL_INFO.resumePath}
                  download="S.M.Yuvaraj_Resume.pdf"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold border border-[#D4AF37]/40 text-[#D4AF37] bg-[#101010]"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume PDF</span>
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, '#contact')}
                  className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#D4AF37] to-[#F5A623] text-black"
                >
                  <span>Get in Touch</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
