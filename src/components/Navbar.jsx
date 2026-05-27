import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Menu, X } from 'lucide-react';

const navItems = [
  { id: 'hero', name: 'Home' },
  { id: 'about', name: 'About' },
  { id: 'services', name: 'Services' },
  { id: 'projects', name: 'Projects' },
  { id: 'experience', name: 'Experience' },
  { id: 'contact', name: 'Contact' },
];

export default function Navbar({ soundOn, toggleSound }) {
  const [activeSection, setActiveSection] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // 1. Detect scroll depth to adjust navbar compactness
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    // 2. Setup Intersection Observer for active section tracking
    const observers = [];
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // Center-focused trigger window
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    navItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) {
        observer.observe(el);
        observers.push(el);
      }
    });

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observers.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      {/* Navbar Container */}
      <motion.header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 flex items-center justify-between px-6 md:px-12 py-4 ${
          isScrolled 
            ? 'bg-dark-bg/60 backdrop-blur-md border-b border-white/5 py-3' 
            : 'bg-transparent py-6'
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1 }}
      >
        {/* Futuristic Tech Logo */}
        <div 
          onClick={() => scrollToSection('hero')} 
          className="flex items-center gap-2 cursor-pointer group text-zinc-100 font-heading font-black text-lg tracking-[0.15em] select-none"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-neon-purple to-neon-blue group-hover:scale-125 transition-transform duration-300 neon-glow-purple" />
          JINAY<span className="text-neon-blue font-light">.DEV</span>
        </div>

        {/* Floating Desktop Menu Dock */}
        <nav className="hidden md:flex items-center glass-panel rounded-full px-1.5 py-1 border border-white/5 shadow-2xl relative">
          <div className="flex gap-1 relative z-10">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="interactive-target relative px-4 py-2 text-xs font-mono font-medium tracking-widest transition-colors duration-300 uppercase rounded-full select-none"
                  style={{ color: isActive ? '#ffffff' : '#a1a1aa' }}
                >
                  <span className="relative z-10">{item.name}</span>
                  {isActive && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-neon-purple/20 to-neon-blue/20 rounded-full border border-white/10"
                      layoutId="activeIndicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Right Side: Sound Toggle + Mobile Hamburger */}
        <div className="flex items-center gap-4">
          {/* Audio Console Controller */}
          <button
            onClick={toggleSound}
            className="interactive-target flex items-center justify-center w-9 h-9 rounded-full glass-panel border border-white/10 text-zinc-300 hover:text-white transition-all duration-300 hover:scale-105 active:scale-95 group relative overflow-hidden"
            title={soundOn ? 'Disable Cinematic Audio' : 'Enable Cinematic Audio'}
          >
            <AnimatePresence mode="wait">
              {soundOn ? (
                <motion.div
                  key="sound-on"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="flex items-center gap-[2px] h-3"
                >
                  {/* Procedural glowing visualizer bars */}
                  <span className="w-[2px] h-full bg-neon-purple rounded-full animate-[bounce_0.8s_infinite_100ms] origin-bottom" />
                  <span className="w-[2px] h-2 bg-neon-blue rounded-full animate-[bounce_0.8s_infinite_300ms] origin-bottom" />
                  <span className="w-[2px] h-full bg-neon-purple rounded-full animate-[bounce_0.8s_infinite_200ms] origin-bottom" />
                </motion.div>
              ) : (
                <motion.div
                  key="sound-off"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                >
                  <VolumeX size={15} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>

          {/* Mobile Hamburg Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-full glass-panel border border-white/10 text-zinc-300 hover:text-white"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Glass Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-dark-bg/95 backdrop-blur-2xl md:hidden flex flex-col items-center justify-center p-8 gap-8"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            {/* Visual background accents */}
            <div className="absolute inset-0 glow-gradient-radial pointer-events-none opacity-30" />
            <div className="absolute top-10 right-10">
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-10 h-10 rounded-full glass-panel border border-white/10 flex items-center justify-center text-zinc-300"
              >
                <X size={20} />
              </button>
            </div>

            {/* Menu Links */}
            <nav className="flex flex-col gap-6 text-center z-10">
              {navItems.map((item, idx) => (
                <motion.button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-2xl font-heading font-black tracking-widest text-zinc-400 hover:text-white transition-colors duration-300 uppercase"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08 }}
                >
                  {item.name}
                </motion.button>
              ))}
            </nav>

            {/* Dynamic Sound status log inside drawer */}
            <div className="absolute bottom-12 flex flex-col items-center gap-2 text-[10px] font-mono text-zinc-500 tracking-[0.2em]">
              <span>AUDIO HARDWARE: {soundOn ? 'ENHANCED' : 'MUTED'}</span>
              <div className="flex gap-2">
                <span className={`w-1.5 h-1.5 rounded-full ${soundOn ? 'bg-neon-blue' : 'bg-zinc-800'}`} />
                <span className={`w-1.5 h-1.5 rounded-full ${soundOn ? 'bg-neon-purple' : 'bg-zinc-800'}`} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
