import React from 'react';
import { Play, Pause, Cpu, Sparkles } from 'lucide-react';

export default function HologramUI({ 
  isPlaying, 
  handlePlayToggle, 
  progress, 
  activeFrequency 
}) {
  return (
    <div className="absolute bottom-[-15px] left-1/2 -translate-x-1/2 z-20 w-[92%] sm:w-[85%] glass-panel rounded-2xl px-4 py-3.5 border border-white/10 flex items-center justify-between gap-4 shadow-2xl relative">
      
      {/* 1. Play/Pause Trigger */}
      <button
        onClick={handlePlayToggle}
        className="interactive-target flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-neon-purple to-neon-blue text-white shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 relative group/btn cursor-pointer shrink-0"
        title={isPlaying ? 'Pause AI Voice' : 'Commence AI Voice'}
      >
        {isPlaying ? (
          <Pause size={14} fill="white" />
        ) : (
          <Play size={14} fill="white" className="translate-x-[1.5px]" />
        )}
        <span className="absolute -top-10 scale-0 group-hover/btn:scale-100 bg-zinc-950 text-white border border-white/10 rounded px-2.5 py-1 text-[8px] font-mono tracking-widest transition-all duration-300 uppercase whitespace-nowrap">
          {isPlaying ? 'PAUSE AI VOICE' : 'COMMENCE AI VOICE'}
        </span>
      </button>

      {/* 2. Audio Waveform and Tech Logs */}
      <div className="flex-grow font-mono text-[9px] tracking-wider text-zinc-400 overflow-hidden">
        <div className="flex justify-between text-zinc-500 mb-1 select-none text-[8px]">
          <span>ELEVENLABS VOICE FEED</span>
          <span className="text-neon-blue font-bold">{isPlaying ? 'TRANSMITTING' : 'STANDBY'}</span>
        </div>

        {/* Real-Time Waveform Bars Container */}
        <div className="h-6 bg-black/40 rounded-lg flex items-end px-2.5 py-1.5 gap-[2px] relative overflow-hidden border border-white/5">
          {isPlaying ? (
            // Audio-Reactive visualizer
            Array.from({ length: 28 }).map((_, idx) => {
              // Create clean parabolic amplitude curve
              const centerDist = Math.abs(idx - 14) / 14;
              const multiplier = 1.0 - centerDist;
              
              // Map frequency data directly to vertical height
              const heightPct = Math.max(
                12, 
                Math.min(100, (activeFrequency / 255.0) * 100 * multiplier * (Math.sin(idx * 0.4) + 1.3))
              );
              
              return (
                <span 
                  key={idx}
                  className="flex-grow bg-gradient-to-t from-neon-purple to-neon-blue rounded-full origin-bottom"
                  style={{ 
                    height: `${heightPct}%`,
                    transition: 'height 0.08s ease'
                  }}
                />
              );
            })
          ) : (
            // Standby visualizer
            <div className="w-full flex items-center justify-center text-[7px] text-zinc-600 gap-1.5 tracking-widest uppercase select-none font-bold">
              <Cpu size={9} className="animate-spin-slow text-zinc-700" /> ACTIVATE RPM NEURAL COGNITION SYSTEM
            </div>
          )}
        </div>
      </div>

      {/* 3. Status Telemetry Metrics */}
      <div className="flex flex-col items-end font-mono text-[8px] tracking-[0.15em] text-zinc-500 min-w-[65px] select-none text-right shrink-0">
        <span>SYNC: {isPlaying ? 'ACTIVE' : 'READY'}</span>
        <span className="text-zinc-400 font-bold mt-0.5">PCT: {progress}%</span>
        <span className={`h-1.5 w-1.5 rounded-full mt-1.5 ${
          isPlaying 
            ? 'bg-neon-pink animate-pulse shadow-[0_0_10px_#ec4899]' 
            : 'bg-zinc-800'
        }`} />
      </div>

    </div>
  );
}
