import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [cursorType, setCursorType] = useState('default'); // 'default' | 'hover' | 'play' | 'input'

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 35, stiffness: 350, mass: 0.5 };
  const ringX = useSpring(cursorX, springConfig);
  const ringY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    const updateHoverListeners = () => {
      const interactives = document.querySelectorAll('a, button, [role="button"], .interactive-target');
      const textInputs = document.querySelectorAll('input, textarea');
      const playZones = document.querySelectorAll('.avatar-play-trigger');

      interactives.forEach((el) => {
        el.addEventListener('mouseenter', () => setCursorType('hover'));
        el.addEventListener('mouseleave', () => setCursorType('default'));
      });

      textInputs.forEach((el) => {
        el.addEventListener('mouseenter', () => setCursorType('input'));
        el.addEventListener('mouseleave', () => setCursorType('default'));
      });

      playZones.forEach((el) => {
        el.addEventListener('mouseenter', () => setCursorType('play'));
        el.addEventListener('mouseleave', () => setCursorType('default'));
      });
    };

    // Attach listeners and watch for dynamic changes in the DOM
    updateHoverListeners();
    const observer = new MutationObserver(updateHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      observer.disconnect();
    };
  }, [isVisible, cursorX, cursorY]);

  if (!isVisible) return null;

  return (
    <>
      {/* 1. Precise Laser Center Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-neon-purple rounded-full pointer-events-none z-[99999] mix-blend-screen -translate-x-1/2 -translate-y-1/2 hidden md:block"
        style={{ x: cursorX, y: cursorY }}
      />

      {/* 2. Fluid Magnetic Outer Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[99998] -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center justify-center font-sans font-bold text-[9px] uppercase tracking-[0.2em] text-white"
        style={{
          x: ringX,
          y: ringY,
          width: cursorType === 'hover' ? 60 : cursorType === 'play' ? 75 : cursorType === 'input' ? 12 : 32,
          height: cursorType === 'hover' ? 60 : cursorType === 'play' ? 75 : cursorType === 'input' ? 40 : 32,
          borderRadius: cursorType === 'input' ? '4px' : '9999px',
          backgroundColor: cursorType === 'hover' 
            ? 'rgba(6, 182, 212, 0.12)' 
            : cursorType === 'play' 
              ? 'rgba(168, 85, 247, 0.85)' 
              : cursorType === 'input'
                ? 'rgba(255, 255, 255, 0.1)'
                : 'transparent',
          border: cursorType === 'play' 
            ? 'none' 
            : cursorType === 'hover' 
              ? '1.5px solid rgba(6, 182, 212, 0.6)' 
              : cursorType === 'input'
                ? '1px solid rgba(255, 255, 255, 0.3)'
                : '1.5px solid rgba(168, 85, 247, 0.45)',
          boxShadow: cursorType === 'hover' 
            ? '0 0 25px rgba(6, 182, 212, 0.25)' 
            : cursorType === 'play' 
              ? '0 0 30px rgba(168, 85, 247, 0.45)' 
              : 'none',
          transition: 'width 0.3s cubic-bezier(0.16, 1, 0.3, 1), height 0.3s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.3s ease, border 0.3s ease, border-radius 0.3s ease, box-shadow 0.3s ease',
        }}
      >
        {cursorType === 'play' && (
          <span className="text-black text-[10px] tracking-widest font-black animate-pulse drop-shadow-sm select-none">
            TALK
          </span>
        )}
      </motion.div>
    </>
  );
}
