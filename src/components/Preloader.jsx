import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('BOOTING SYSTEM...');
  const [isExiting, setIsExiting] = useState(false);

  const techPhrases = [
    'BOOTING SYSTEM CORP...',
    'COMPILING WEBGL PARTICLE SHADERS...',
    'ESTABLISHING AUDIO CONTEXT PIPELINE...',
    'BUILDING HOLOGRAPHIC NEURAL MESH...',
    'HOOKING GSAP TICKER & SMOOTH SCROLL...',
    'RENDERING PRODUCTION GRAPHIC ASSETS...',
    'SYSTEM READY.'
  ];

  useEffect(() => {
    let animationFrameId;
    const startTime = Date.now();
    const duration = 2500; // Cinematic 2.5 seconds boot time

    const updateProgress = () => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      
      setProgress(pct);

      // Select phrasing dynamically according to index
      const phraseIndex = Math.min(
        techPhrases.length - 1,
        Math.floor((pct / 100) * techPhrases.length)
      );
      setLoadingText(techPhrases[phraseIndex]);

      if (pct < 100) {
        animationFrameId = requestAnimationFrame(updateProgress);
      } else {
        setIsExiting(true);
        setTimeout(() => {
          onComplete();
        }, 1200); // Delay for visual slide-up to complete
      }
    };

    animationFrameId = requestAnimationFrame(updateProgress);

    return () => cancelAnimationFrame(animationFrameId);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[99999] bg-dark-bg flex flex-col justify-between p-8 md:p-16 select-none scanlines"
      initial={{ y: 0 }}
      animate={{ y: isExiting ? '-100%' : 0 }}
      transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
    >
      {/* Background radial glow */}
      <div className="absolute inset-0 glow-gradient-radial pointer-events-none opacity-40" />

      {/* Top Bar Info */}
      <div className="flex justify-between items-start text-[10px] font-mono tracking-[0.25em] text-zinc-500 relative z-20">
        <div>
          <span className="text-neon-purple font-extrabold">JINAY.OS v4.2.1</span>
          <span className="mx-2">|</span>
          <span className="animate-pulse">COGNITIVE ENGAGEMENT TERMINAL</span>
        </div>
        <div className="text-right hidden sm:block">
          <span>LAT: 22.3039° N</span>
          <br />
          <span>LNG: 70.8021° E</span>
        </div>
      </div>

      {/* Middle Core Panel (Cinematic Title & Percentage Bar) */}
      <div className="flex flex-col items-center justify-center flex-grow text-center relative z-20">
        <motion.div 
          className="text-8xl md:text-[11rem] font-heading font-black text-transparent bg-clip-text bg-gradient-to-r from-neon-purple via-zinc-100 to-neon-blue tracking-tighter select-none"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {progress}%
        </motion.div>

        {/* Loading Progress Bar */}
        <div className="w-56 md:w-80 h-[3px] bg-zinc-900 rounded-full mt-4 overflow-hidden relative border border-white/5">
          <motion.div
            className="h-full bg-gradient-to-r from-neon-purple via-neon-pink to-neon-blue"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Bottom Status Logs */}
      <div className="flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono tracking-[0.2em] text-zinc-400 relative z-20 gap-4">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-neon-blue animate-ping" />
          <span className="uppercase text-zinc-100 font-bold">{loadingText}</span>
        </div>
        <div className="text-zinc-600">
          © {new Date().getFullYear()} JINAY. COGNITION AT SCALE.
        </div>
      </div>
    </motion.div>
  );
}
