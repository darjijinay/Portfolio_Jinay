import React from 'react';
import { ArrowUp, Sparkles } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    const el = document.getElementById('hero');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="py-12 px-6 md:px-12 w-full bg-dark-bg relative overflow-hidden border-t border-white/5 select-none">
      
      {/* Visual top accent */}
      <div className="absolute top-0 left-1/3 w-1/3 h-[1px] bg-gradient-to-r from-transparent via-neon-purple/30 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10 text-center sm:text-left">
        
        {/* Left Side: Branding */}
        <div className="flex flex-col gap-1.5 font-mono text-[9px] tracking-[0.2em] text-zinc-500">
          <div className="text-zinc-400 font-heading font-black text-sm tracking-[0.15em] flex items-center justify-center sm:justify-start gap-1 mb-1">
            JINAY<span className="text-neon-blue font-light">.DEV</span>
          </div>
          <span>DESIGNED & ENGINEERED BY JINAY</span>
          <span>© {new Date().getFullYear()} ALL RIGS RESERVED.</span>
        </div>

        {/* Middle: Technical quote */}
        <div className="hidden md:flex items-center gap-1.5 font-mono text-[8px] tracking-[0.25em] text-zinc-600">
          <Sparkles size={8} className="text-neon-purple animate-pulse" />
          <span>ESTABLISHING MODERN DIGITAL STANDARDS</span>
        </div>

        {/* Right Side: Back to top trigger */}
        <button
          onClick={scrollToTop}
          className="interactive-target flex items-center justify-center w-10 h-10 rounded-full glass-panel border border-white/10 text-zinc-400 hover:text-white hover:border-white/20 transition-all duration-300 hover:-translate-y-1 active:translate-y-0 group cursor-pointer"
          title="Scroll to Top"
        >
          <ArrowUp size={16} className="group-hover:animate-bounce" />
        </button>

      </div>
    </footer>
  );
}
