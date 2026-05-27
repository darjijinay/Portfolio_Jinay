import React, { useRef, useEffect, useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronDown, Download, Sparkles } from 'lucide-react';
import AvatarScene from './avatar/AvatarScene';
import VoicePlayer from './avatar/VoicePlayer';
import HologramUI from './avatar/HologramUI';

export default function Hero({ soundOn, toggleSound }) {
  const heroRef = useRef(null);

  // 1. R3F RPM Humanoid Avatar Audio-LipSync State Controllers
  const [activeFrequency, setActiveFrequency] = useState(0);
  const [speechProgress, setSpeechProgress] = useState(0);
  const [avatarSpeaking, setAvatarSpeaking] = useState(false);

  // Hook ElevenLabs sound context player
  const { isPlaying, handlePlayToggle } = VoicePlayer({
    soundOn,
    onSpeakStateChange: (speaking) => setAvatarSpeaking(speaking),
    onFrequencyChange: (freq) => setActiveFrequency(freq),
    onProgressChange: (pct) => setSpeechProgress(pct),
  });

  // Parallax coordinates for interactive mouse tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 40, stiffness: 250, mass: 0.8 };
  const parallaxX = useSpring(mouseX, springConfig);
  const parallaxY = useSpring(mouseY, springConfig);

  // Background shifts
  const bgTranslateX = useTransform(parallaxX, [-1, 1], [-30, 30]);
  const bgTranslateY = useTransform(parallaxY, [-1, 1], [-30, 30]);
  
  // Cyber grid rotation
  const gridRotateX = useTransform(parallaxY, [-1, 1], [15, 5]);
  const gridRotateY = useTransform(parallaxX, [-1, 1], [-5, 5]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth) * 2 - 1;
      const y = (clientY / window.innerHeight) * 2 - 1;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Text letter revealing utility
  const textRevealVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
        delay: 1.2 + i * 0.15,
      },
    }),
  };

  return (
    <section 
      id="hero" 
      ref={heroRef}
      className="min-h-screen w-full relative flex items-center justify-center overflow-hidden py-24 px-6 md:px-12 select-none bg-dark-bg"
    >
      {/* 1. CINEMATIC BACKDROP LAYERS */}
      {/* Radial neon glow rings */}
      <motion.div 
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-neon-purple/10 blur-[120px] pointer-events-none"
        style={{ x: bgTranslateX, y: bgTranslateY }}
      />
      <motion.div 
        className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-neon-blue/8 blur-[150px] pointer-events-none"
        style={{ x: useTransform(bgTranslateX, (val) => -val), y: useTransform(bgTranslateY, (val) => -val) }}
      />

      {/* Cyber 3D perspective scroll grid */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center z-0">
        <motion.div 
          className="w-[140vw] h-[140vh] cyber-grid opacity-30 origin-center"
          style={{ 
            rotateX: gridRotateX, 
            rotateY: gridRotateY,
            z: -100,
            perspective: 800
          }}
        />
      </div>

      {/* Floating Sparkles & Tech Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {Array.from({ length: 25 }).map((_, i) => {
          const size = Math.random() * 3 + 1;
          const left = Math.random() * 100;
          const top = Math.random() * 100;
          const delay = Math.random() * 5;
          const duration = Math.random() * 10 + 10;
          
          return (
            <span
              key={i}
              className="absolute bg-white rounded-full opacity-30 animate-pulse"
              style={{
                width: `${size}px`,
                height: `${size}px`,
                left: `${left}%`,
                top: `${top}%`,
                animationDelay: `${delay}s`,
                animationDuration: `${duration}s`
              }}
            />
          );
        })}
      </div>

      {/* 2. MAIN LAYOUT GRID */}
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 items-center relative z-10">
        
        {/* Left Side: Developer Info Speech Panel */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Availability badge */}
          <motion.div 
            className="flex items-center gap-2 glass-panel border border-white/10 rounded-full px-4 py-1.5 text-[9px] font-mono tracking-[0.25em] text-zinc-300 uppercase mb-8 cursor-pointer select-none hover:border-neon-blue/30 transition-all duration-300"
            variants={textRevealVariants}
            custom={0}
            initial="hidden"
            animate="visible"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-blue opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-blue" />
            </span>
            AVAILABLE FOR CONTRACTS & COLLABS
          </motion.div>

          {/* Subtitle concept text */}
          <motion.h4 
            className="text-xs md:text-sm font-mono tracking-[0.35em] text-neon-purple uppercase font-bold mb-4"
            variants={textRevealVariants}
            custom={1}
            initial="hidden"
            animate="visible"
          >
            CREATING DIGITAL COGNITION
          </motion.h4>

          {/* Massive Main Header */}
          <motion.h1 
            className="text-5xl sm:text-7xl md:text-8xl font-heading font-black tracking-tighter text-white leading-[0.9] mb-6 uppercase"
            variants={textRevealVariants}
            custom={2}
            initial="hidden"
            animate="visible"
          >
            JINAY<span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-200 via-neon-purple to-neon-blue font-light">.OS</span>
          </motion.h1>

          {/* Professional Hook sentence */}
          <motion.p 
            className="text-zinc-400 font-sans text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mb-10 tracking-wide"
            variants={textRevealVariants}
            custom={3}
            initial="hidden"
            animate="visible"
          >
            I am a <strong className="text-zinc-200 font-semibold">Creative Full Stack Developer</strong> specializing in building highly customized, premium web applications, advanced motion graphics, and audio-reactive digital systems that push boundaries.
          </motion.p>

          {/* CTAs */}
          <motion.div 
            className="flex flex-wrap items-center gap-4 sm:gap-6 z-20"
            variants={textRevealVariants}
            custom={4}
            initial="hidden"
            animate="visible"
          >
            {/* CTA 1: View Projects */}
            <button
              onClick={() => handleScrollTo('projects')}
              className="interactive-target relative px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white text-black font-semibold text-xs tracking-widest uppercase hover:scale-105 transition-transform duration-300 flex items-center gap-2 group shadow-xl cursor-pointer"
            >
              <span>View Projects</span>
              <ArrowRight size={13} className="group-hover:translate-x-1.5 transition-transform duration-300" />
            </button>

            {/* CTA 2: Contact Me */}
            <button
              onClick={() => handleScrollTo('contact')}
              className="interactive-target px-6 sm:px-8 py-3.5 sm:py-4 rounded-full glass-panel border border-white/10 text-white font-semibold text-xs tracking-widest uppercase hover:bg-white/5 hover:border-white/20 transition-all duration-300 flex items-center gap-2 cursor-pointer"
            >
              Contact Me
            </button>

            {/* CTA 3: Download resume (visual button) */}
            <a
              href="#resume"
              onClick={(e) => {
                e.preventDefault();
                alert("Download Resume initialized.");
              }}
              className="interactive-target text-zinc-500 hover:text-zinc-300 font-mono text-[10px] tracking-widest uppercase flex items-center gap-1.5 py-2 transition-colors duration-300"
            >
              <Download size={12} />
              RESUME.PDF
            </a>
          </motion.div>
        </div>

        {/* Right Side: Speak-Reactive 3D Avatar */}
        <div className="lg:col-span-5 flex items-center justify-center relative">
          
          {/* Scanning tech line */}
          <AnimatePresence>
            {avatarSpeaking && (
              <motion.div 
                className="absolute left-[-20px] top-[15%] w-[calc(100%+40px)] h-[1px] bg-gradient-to-r from-transparent via-neon-pink to-transparent z-20 pointer-events-none"
                initial={{ y: 0, opacity: 0 }}
                animate={{ y: 350, opacity: [0, 1, 1, 0], transition: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' } }}
                exit={{ opacity: 0 }}
              />
            )}
          </AnimatePresence>

          {/* Glowing AI console labels */}
          <div className="absolute top-[5%] left-[5%] text-[8px] font-mono text-cyan-500/40 tracking-[0.2em] uppercase hidden sm:block">
            <Sparkles size={8} className="inline mr-1" /> CORE NEURAL COGNITION SYSTEM
          </div>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 1 }}
            className="w-full h-full min-h-[350px] flex justify-center items-center relative"
          >
            {/* 3D Humanoid Avatar Scene inside R3F Canvas */}
            <AvatarScene 
              isPlaying={isPlaying} 
              activeFrequency={activeFrequency} 
            />

            {/* Iron Man / Jarvis HUD Dashboard overlaid below */}
            <HologramUI 
              isPlaying={isPlaying}
              handlePlayToggle={handlePlayToggle}
              progress={speechProgress}
              activeFrequency={activeFrequency}
            />
          </motion.div>
        </div>
      </div>

      {/* 3. SCROLL DOWN CHEVRON INDICATOR */}
      <motion.div 
        className="absolute bottom-6 flex flex-col items-center justify-center text-zinc-500 font-mono text-[9px] tracking-[0.3em] gap-2 cursor-pointer z-10 hover:text-zinc-300 transition-colors duration-300"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        onClick={() => handleScrollTo('about')}
      >
        <span>SCROLL DOWN</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={14} />
        </motion.div>
      </motion.div>
    </section>
  );
}
