import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Sparkles, Activity, Layers, ShoppingBag, MessageSquare } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: 'NEXUS AI SAAS PLATFORM',
    tagline: 'Enterprise Machine Learning Dashboard',
    desc: 'An automated model training and analytics cockpit. Features live neural node mapping, training graphs, and real-time inference monitoring.',
    tech: ['React', 'Three.js', 'Node.js', 'PyTorch', 'Tailwind CSS'],
    live: '#live',
    github: '#github',
    icon: Sparkles,
    color: 'from-purple-500/20 via-indigo-500/10 to-transparent',
    glow: 'rgba(168, 85, 247, 0.3)',
    // Rendered high-fidelity custom interactive CSS graphic
    graphic: (
      <div className="w-full h-full relative rounded-2xl overflow-hidden bg-[#0c0c0f] border border-white/5 p-5 flex flex-col justify-between">
        <div className="flex justify-between items-center text-[8px] font-mono text-zinc-500">
          <span>SERVER: ACTIVE // NEURAL_NET_12</span>
          <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> ONLINE</span>
        </div>
        <div className="flex-grow flex items-center justify-center relative">
          {/* Custom graphic: glowing nodes and chart */}
          <div className="w-[85%] h-[60%] flex flex-col gap-3 justify-between">
            <div className="flex gap-2 justify-between">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="flex-grow flex flex-col items-center">
                  <div className="w-full bg-zinc-900 rounded-full h-12 relative overflow-hidden">
                    <span 
                      className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-neon-purple to-neon-blue rounded-full animate-pulse" 
                      style={{ height: `${[45, 80, 60, 95, 30, 75][idx]}%` }}
                    />
                  </div>
                  <span className="text-[6px] font-mono text-zinc-600 mt-1">E_0{idx}</span>
                </div>
              ))}
            </div>
            {/* Holographic matrix circles */}
            <div className="flex items-center justify-between text-[7px] font-mono text-zinc-400 bg-white/2 rounded p-1 border border-white/5">
              <span>ACCURACY: <strong className="text-neon-blue">98.92%</strong></span>
              <span>LOSS: <strong className="text-neon-purple">0.0012</strong></span>
            </div>
          </div>
        </div>
        <div className="text-[7px] font-mono text-zinc-600 flex justify-between">
          <span>MODEL: LLaMA-v3-FINE-TUNED</span>
          <span>SPEED: 48 tokens/sec</span>
        </div>
      </div>
    )
  },
  {
    id: 2,
    title: 'AURA FIT CYBER-GYM',
    tagline: 'Audio-Reactive Fitness Visualizer',
    desc: 'Premium progress calendar and physical metrics visualizer. Tracks real-time heart rate envelopes and calorie depletion rates dynamically.',
    tech: ['React', 'Web Audio API', 'Tailwind', 'Framer Motion'],
    live: '#live',
    github: '#github',
    icon: Activity,
    color: 'from-cyan-500/20 via-blue-500/10 to-transparent',
    glow: 'rgba(6, 182, 212, 0.3)',
    graphic: (
      <div className="w-full h-full relative rounded-2xl overflow-hidden bg-[#0c0c0f] border border-white/5 p-5 flex flex-col justify-between">
        <div className="flex justify-between items-center text-[8px] font-mono text-zinc-500">
          <span>USER PROFILE: ACTIVE // JINAY_FIT</span>
          <span className="text-neon-blue animate-pulse">HEART_RATE: 124 BPM</span>
        </div>
        <div className="flex-grow flex items-center justify-center">
          {/* Heart Beat Waveform Canvas replica */}
          <div className="w-full h-[60%] relative flex items-end justify-center px-4">
            <svg viewBox="0 0 100 40" className="w-full h-full overflow-visible">
              <path 
                d="M0,20 L10,20 L15,10 L18,30 L22,20 L40,20 L45,5 L50,35 L55,20 L75,20 L80,15 L83,25 L86,20 L100,20" 
                fill="none" 
                stroke="url(#wave-gradient)" 
                strokeWidth="1.5" 
                className="animate-[dash_2s_linear_infinite]"
                strokeDasharray="100"
                strokeDashoffset="0"
              />
              <defs>
                <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="50%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
        <div className="text-[7px] font-mono text-zinc-500 flex justify-between bg-zinc-950/40 p-1 rounded">
          <span>CALORIES: 540 KCAL</span>
          <span>PERFORMANCE: EXCELLENT</span>
        </div>
      </div>
    )
  },
  {
    id: 3,
    title: 'MORPHIC FORM BUILDER',
    tagline: 'High-Fidelity Drag-&-Drop Form Engine',
    desc: 'Creative drag-and-drop form building dashboard. Users construct complex layouts with automatic React-code generators.',
    tech: ['React', 'TypeScript', 'Tailwind', 'Redux Toolkit'],
    live: '#live',
    github: '#github',
    icon: Layers,
    color: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    glow: 'rgba(16, 185, 129, 0.3)',
    graphic: (
      <div className="w-full h-full relative rounded-2xl overflow-hidden bg-[#0c0c0f] border border-white/5 p-4 flex flex-col justify-between">
        <div className="flex justify-between items-center text-[8px] font-mono text-zinc-500">
          <span>MORPHIC WORKSPACE</span>
          <span className="text-zinc-500">FORM_GEN_v1.0</span>
        </div>
        {/* Visual blocks grid */}
        <div className="flex-grow flex gap-3 items-center justify-center">
          <div className="w-1/3 flex flex-col gap-2">
            <div className="h-5 rounded bg-zinc-900 border border-dashed border-white/5 flex items-center justify-center text-[6px] font-mono text-zinc-500">INPUT</div>
            <div className="h-5 rounded bg-zinc-900 border border-dashed border-white/5 flex items-center justify-center text-[6px] font-mono text-zinc-500">BUTTON</div>
            <div className="h-5 rounded bg-zinc-900 border border-dashed border-white/5 flex items-center justify-center text-[6px] font-mono text-zinc-500">SELECT</div>
          </div>
          <div className="w-2/3 h-full rounded border border-white/10 bg-zinc-950/50 p-2 flex flex-col gap-1.5 justify-center">
            <div className="w-full h-3 rounded bg-zinc-900 border border-white/5 flex items-center px-1 text-[5px] text-zinc-400">First Name</div>
            <div className="w-full h-3 rounded bg-zinc-900 border border-white/5 flex items-center px-1 text-[5px] text-zinc-400">Email Address</div>
            <div className="w-full h-4 rounded bg-gradient-to-r from-neon-purple to-neon-blue flex items-center justify-center text-[6px] font-mono font-bold text-white uppercase select-none">SUBMIT</div>
          </div>
        </div>
        <div className="text-[6px] font-mono text-zinc-600">
          EXPORT ACTIVE: morphic_form.jsx
        </div>
      </div>
    )
  },
  {
    id: 4,
    title: 'APEX DIGITAL STORES',
    tagline: 'High-End E-Commerce Portal',
    desc: 'Premium fashion e-commerce storefront with high-end transition visuals and standard transaction processing structures.',
    tech: ['React', 'Next.js', 'PostgreSQL', 'Stripe', 'Tailwind'],
    live: '#live',
    github: '#github',
    icon: ShoppingBag,
    color: 'from-pink-500/20 via-rose-500/10 to-transparent',
    glow: 'rgba(236, 72, 153, 0.3)',
    graphic: (
      <div className="w-full h-full relative rounded-2xl overflow-hidden bg-[#0c0c0f] border border-white/5 p-4 flex flex-col justify-between">
        <div className="flex justify-between items-center text-[8px] font-mono text-zinc-500">
          <span>APEX CLOTHIERS</span>
          <span className="text-neon-pink">BAG: (2) ITEMS</span>
        </div>
        <div className="flex-grow flex gap-3 items-center justify-center">
          {/* Ecom product card mimic */}
          <div className="w-[50%] h-[90%] bg-zinc-950 rounded-xl border border-white/5 p-1.5 flex flex-col justify-between">
            <div className="flex-grow rounded-lg bg-zinc-900/50 flex items-center justify-center overflow-hidden">
              <span className="text-2xl filter drop-shadow-[0_0_10px_rgba(236,72,153,0.3)] select-none">👟</span>
            </div>
            <div className="mt-1">
              <div className="text-[6px] font-heading font-bold text-white uppercase">APEX NEON RUNNER</div>
              <div className="text-[5px] text-zinc-500 font-mono">$249.00</div>
            </div>
          </div>
          <div className="w-[45%] flex flex-col gap-2 font-mono text-[7px] text-zinc-400">
            <div>CHECKOUT SECURE:</div>
            <div className="p-1 rounded bg-zinc-900/60 border border-white/5 text-[5px]">
              CARD: **** **** **** 8820
            </div>
            <button className="w-full py-1.5 rounded-lg bg-neon-pink text-white font-bold text-[6px] tracking-widest uppercase shadow-md select-none">
              PURCHASE
            </button>
          </div>
        </div>
        <div className="text-[6px] font-mono text-zinc-600">
          TRANSACTIONS ENCRYPTED VIA STRIPE
        </div>
      </div>
    )
  },
  {
    id: 5,
    title: 'COGNEX CHAT INTERFACE',
    tagline: 'Futuristic AI Chat Environment',
    desc: 'Real-time AI conversational portal. Features customized context boundaries, active typing visualizers, and code syntaxes.',
    tech: ['React', 'OpenAI API', 'Nginx', 'Docker', 'WebSockets'],
    live: '#live',
    github: '#github',
    icon: MessageSquare,
    color: 'from-amber-500/20 via-orange-500/10 to-transparent',
    glow: 'rgba(245, 158, 11, 0.3)',
    graphic: (
      <div className="w-full h-full relative rounded-2xl overflow-hidden bg-[#0c0c0f] border border-white/5 p-4 flex flex-col justify-between">
        <div className="flex justify-between items-center text-[8px] font-mono text-zinc-500">
          <span>COGNEX CORE</span>
          <span className="text-zinc-500">AI: CONNECTED</span>
        </div>
        {/* Chat feeds */}
        <div className="flex-grow flex flex-col justify-center gap-2 px-1">
          <div className="self-end max-w-[80%] rounded bg-zinc-900 border border-white/5 p-1.5 text-[6px] text-zinc-400">
            Create an implementation plan for my portfolio.
          </div>
          <div className="self-start max-w-[90%] rounded bg-amber-500/10 border border-amber-500/20 p-1.5 text-[6px] text-amber-200">
            <span className="font-bold text-amber-400 block mb-1">COGNEX AI:</span>
            Certainly! I have generated the requested structural artifacts for Jinay.OS.
          </div>
        </div>
        <div className="h-4 bg-zinc-950 rounded border border-white/5 flex items-center px-2 text-[5px] text-zinc-500 justify-between select-none">
          <span>Write a message...</span>
          <span className="text-[7px] text-amber-500 font-bold">SEND ⚡</span>
        </div>
      </div>
    )
  }
];

export default function Projects() {
  const triggerRef = useRef(null);
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    // 1. GSAP ScrollTrigger Horizontal Pin-Scroll
    const container = scrollContainerRef.current;
    
    const pinScroll = gsap.fromTo(
      container,
      { x: 0 },
      {
        x: () => -(container.scrollWidth - window.innerWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: triggerRef.current,
          pin: true,
          scrub: 1,
          start: 'top top',
          end: () => `+=${container.scrollWidth - window.innerWidth}`,
          invalidateOnRefresh: true,
        }
      }
    );

    return () => {
      pinScroll.kill();
    };
  }, []);

  // Card Mouse Parallax Transform handlers (Stable outer-rect tracking to prevent 3D jitter feedback)
  const handleCardMouseMove = (e, cardId) => {
    const outer = e.currentTarget;
    const card = document.getElementById(`proj-card-${cardId}`);
    if (!card) return;

    const rect = outer.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    
    const rotateX = (yc - y) / 18; // Soft tilt ratio
    const rotateY = (x - xc) / 18;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

    const glow = card.querySelector('.project-glow-spot');
    if (glow) {
      glow.style.left = `${x}px`;
      glow.style.top = `${y}px`;
      glow.style.opacity = '0.15';
    }
  };

  const handleCardMouseLeave = (cardId) => {
    const card = document.getElementById(`proj-card-${cardId}`);
    if (!card) return;

    card.style.transform = 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    
    const glow = card.querySelector('.project-glow-spot');
    if (glow) {
      glow.style.opacity = '0';
    }
  };

  return (
    <div 
      ref={triggerRef} 
      id="projects" 
      className="relative overflow-hidden bg-cyber-dark w-full border-t border-white/5"
    >
      {/* Dynamic Background Neon Blobs */}
      <div className="absolute left-[30%] bottom-[-5%] w-[450px] h-[450px] rounded-full bg-neon-purple/5 blur-[120px] pointer-events-none" />
      <div className="absolute right-[20%] top-[-5%] w-[500px] h-[500px] rounded-full bg-neon-blue/5 blur-[150px] pointer-events-none" />

      {/* HORIZONTAL WRAPPER */}
      <div 
        ref={scrollContainerRef} 
        className="flex flex-row h-screen items-center px-12 md:px-24 gap-12 w-fit relative z-10"
      >
        
        {/* Intro Slide Panel */}
        <div className="min-w-[80vw] sm:min-w-[40vw] shrink-0 flex flex-col justify-center items-start text-left select-none pr-8">
          <span className="text-xs font-mono tracking-[0.4em] text-neon-blue font-bold uppercase mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-neon-blue animate-ping" /> CORE PORTFOLIO
          </span>
          <h2 className="text-5xl sm:text-7xl font-heading font-black tracking-tight uppercase leading-[0.9] text-white">
            CREATIVE
            <br />
            SHOWCASE
          </h2>
          <div className="w-20 h-[3px] bg-gradient-to-r from-neon-blue to-neon-purple mt-6 mb-8 rounded-full" />
          <p className="text-zinc-400 font-sans text-sm md:text-base leading-relaxed max-w-sm">
            Slide horizontally to explore five core custom platforms that integrate dynamic interfaces, machine learning models, and standard e-commerce networks.
          </p>
        </div>

        {/* Dynamic Project Showcase Cards */}
        {projects.map((proj) => {
          const Icon = proj.icon;
          
          return (
            <div
              key={proj.id}
              className="w-[90vw] sm:w-[70vw] lg:w-[50vw] aspect-[16/10] sm:aspect-[1.55] shrink-0 relative"
              onMouseMove={(e) => handleCardMouseMove(e, proj.id)}
              onMouseLeave={() => handleCardMouseLeave(proj.id)}
              style={{ perspective: 1000 }}
            >
              {/* This inner card tilts smoothly while its parent rect remains completely static */}
              <div
                id={`proj-card-${proj.id}`}
                className="w-full h-full glass-card border border-white/5 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row gap-6 justify-between items-center transition-all duration-300 shadow-3xl relative overflow-hidden group select-none cursor-default bg-zinc-950/40"
                style={{
                  transformStyle: 'preserve-3d',
                  transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.4s, border-color 0.4s, box-shadow 0.4s'
                }}
              >
              {/* Dynamic light spot */}
              <div className="project-glow-spot absolute pointer-events-none w-64 h-64 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl opacity-0 transition-opacity duration-500" 
                style={{ backgroundColor: proj.glow }}
              />

              {/* Background gradient mask */}
              <div className={`absolute inset-0 bg-gradient-to-br ${proj.color} opacity-40 pointer-events-none z-0`} />

              {/* Left Column: Descriptions (col 60%) */}
              <div className="w-full md:w-[50%] flex flex-col justify-between h-full relative z-10 text-left order-2 md:order-1">
                
                {/* Header */}
                <div>
                  <div className="flex items-center gap-2 mb-2 font-mono text-[9px] font-bold tracking-[0.2em] text-neon-blue uppercase">
                    <Icon size={11} className="text-neon-blue group-hover:rotate-12 transition-transform duration-500" />
                    {proj.tagline}
                  </div>
                  
                  <h3 className="text-xl sm:text-2xl font-heading font-black tracking-wide text-white uppercase mb-3">
                    {proj.title}
                  </h3>
                  
                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed tracking-wide font-sans mb-4 sm:mb-6">
                    {proj.desc}
                  </p>

                  {/* Tech badging */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {proj.tech.map((t, idx) => (
                      <span 
                        key={idx} 
                        className="text-[8px] font-mono tracking-wider font-semibold uppercase px-2 py-1 rounded bg-black/60 text-zinc-400 border border-white/5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4">
                  {/* Demo Button */}
                  <a
                    href={proj.live}
                    onClick={(e) => {
                      e.preventDefault();
                      alert(`Initiating Live Demo for: ${proj.title}`);
                    }}
                    className="interactive-target relative px-5 py-2.5 rounded-full bg-white text-black font-bold text-[9px] tracking-widest uppercase hover:scale-105 transition-transform duration-300 flex items-center gap-1.5 shadow-md cursor-pointer select-none"
                  >
                    <span>LIVE DEMO</span>
                    <ExternalLink size={10} />
                  </a>

                  {/* GitHub button */}
                  <a
                    href={proj.github}
                    onClick={(e) => {
                      e.preventDefault();
                      alert(`Opening GitHub Repository for: ${proj.title}`);
                    }}
                    className="interactive-target w-9 h-9 rounded-full glass-panel border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white hover:border-white/20 transition-all duration-300 hover:scale-105 cursor-pointer"
                    title="Source Code"
                  >
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="inline-block"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                  </a>
                </div>

              </div>

              {/* Right Column: Live Mockup Graphic (col 50%) */}
              <div className="w-full md:w-[48%] aspect-[1.4] sm:h-full relative z-10 flex items-center justify-center order-1 md:order-2 group-hover:scale-[1.02] transition-transform duration-500 ease-out">
                {proj.graphic}
              </div>

              </div>
            </div>
          );
        })}

      </div>
    </div>
  );
}
