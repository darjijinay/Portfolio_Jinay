import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Cpu, Terminal, Compass, Briefcase, Award, Zap } from 'lucide-react';

// Viewport-aware Count Up Component
function Counter({ value, suffix = '', duration = 1.6 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;
    
    let start = 0;
    const end = parseInt(value, 10);
    if (start === end) return;

    const totalMs = duration * 1000;
    const incrementTime = Math.max(Math.floor(totalMs / end), 16);
    
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function About() {
  const containerRef = useRef(null);
  const isContainerInView = useInView(containerRef, { once: true, margin: '-100px' });

  // Custom 3D Tilt handler
  const handleCardMouseMove = (e, cardRef) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    
    // Tilt calculations
    const angleX = (yc - y) / 12; // Controls vertical tilt degree
    const angleY = (x - xc) / 12; // Controls horizontal tilt degree
    
    card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) scale3d(1.02, 1.02, 1.02)`;

    // Position light spot
    const glow = card.querySelector('.card-hover-glow');
    if (glow) {
      glow.style.left = `${x}px`;
      glow.style.top = `${y}px`;
      glow.style.opacity = '0.12';
    }
  };

  const handleCardMouseLeave = (cardRef) => {
    const card = cardRef.current;
    if (!card) return;

    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    
    const glow = card.querySelector('.card-hover-glow');
    if (glow) {
      glow.style.opacity = '0';
    }
  };

  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const card3Ref = useRef(null);

  const skillCategories = [
    {
      title: 'FRONTEND STACK',
      skills: ['React.js', 'Next.js', 'Vite', 'Tailwind CSS', 'Framer Motion', 'GSAP', 'Three.js / WebGL', 'Redux toolkit'],
      color: 'from-cyan-500/25 to-blue-500/5'
    },
    {
      title: 'BACKEND SYSTEM',
      skills: ['Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'GraphQL', 'REST APIs', 'WebSockets', 'RESTful Architectures'],
      color: 'from-purple-500/25 to-pink-500/5'
    },
    {
      title: 'DEVELOPER DEVOPS',
      skills: ['Git / GitHub', 'Docker', 'AWS Clouds', 'Nginx', 'Vercel / Netlify', 'Linux CLI', 'CI/CD Pipelines', 'Figma UX'],
      color: 'from-emerald-500/25 to-teal-500/5'
    }
  ];

  const journeyTimeline = [
    {
      year: '2025 - PRESENT',
      role: 'Full Stack Engineering Intern',
      company: 'Tech Innovators Corp',
      desc: 'Developing scalable React dashboards and Node.js microservices. Integrated OpenAI endpoints for automated data modeling workflows.'
    },
    {
      year: '2024 - 2025',
      role: 'Creative Web Developer',
      company: 'Freelance & Contract',
      desc: 'Partnered with premium clients to craft Awwwards-worthy interactive landing pages. Optimized UI structures resulting in 40%+ faster render rates.'
    },
    {
      year: '2023 - 2024',
      role: 'UI Developer / Contributor',
      company: 'Open Source Community',
      desc: 'Pioneered custom CSS-motion frameworks. Investigated GPU canvas acceleration and Web Audio systems.'
    }
  ];

  return (
    <section 
      id="about" 
      ref={containerRef}
      className="py-28 px-6 md:px-12 w-full bg-cyber-dark relative overflow-hidden border-t border-white/5"
    >
      {/* Background neon elements */}
      <div className="absolute right-[-100px] top-[10%] w-[350px] h-[350px] rounded-full bg-neon-purple/5 blur-[100px] pointer-events-none" />
      <div className="absolute left-[-100px] bottom-[15%] w-[400px] h-[400px] rounded-full bg-neon-blue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-20 text-left">
          <span className="text-xs font-mono tracking-[0.4em] text-neon-blue font-bold uppercase mb-3 flex items-center gap-2">
            <Cpu size={12} className="animate-pulse" /> CORE COGNITION
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-black tracking-tight uppercase text-white">
            UNRAVELING THE STORY
          </h2>
          <div className="w-20 h-[3px] bg-gradient-to-r from-neon-blue to-neon-purple mt-4 rounded-full" />
        </div>

        {/* 3D Glass Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          
          {/* Card 1: Core Design Philosophy */}
          <div 
            ref={card1Ref}
            onMouseMove={(e) => handleCardMouseMove(e, card1Ref)}
            onMouseLeave={() => handleCardMouseLeave(card1Ref)}
            className="glass-card relative overflow-hidden p-8 flex flex-col justify-between min-h-[300px] border border-white/5 transition-all duration-300 shadow-xl cursor-default"
          >
            {/* Spotlight hover effect */}
            <div className="card-hover-glow absolute pointer-events-none w-52 h-52 -translate-x-1/2 -translate-y-1/2 bg-neon-blue/40 rounded-full blur-3xl opacity-0 transition-opacity duration-500 z-0" />
            
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-neon-blue border border-cyan-500/20 mb-6">
                <Compass size={20} />
              </div>
              <h3 className="text-xl font-heading font-black text-white tracking-wide mb-3 uppercase">CREATIVE SCOUT</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                I believe coding is a cinematic art form. I combine clean mathematical animations with rich visuals to create highly memorable digital journeys.
              </p>
            </div>
            <div className="text-[10px] font-mono tracking-widest text-zinc-600 mt-6 relative z-10">
              PHILOSOPHY.01
            </div>
          </div>

          {/* Card 2: Technical Approach */}
          <div 
            ref={card2Ref}
            onMouseMove={(e) => handleCardMouseMove(e, card2Ref)}
            onMouseLeave={() => handleCardMouseLeave(card2Ref)}
            className="glass-card relative overflow-hidden p-8 flex flex-col justify-between min-h-[300px] border border-white/5 transition-all duration-300 shadow-xl cursor-default"
          >
            <div className="card-hover-glow absolute pointer-events-none w-52 h-52 -translate-x-1/2 -translate-y-1/2 bg-neon-purple/40 rounded-full blur-3xl opacity-0 transition-opacity duration-500 z-0" />
            
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center text-neon-purple border border-purple-500/20 mb-6">
                <Terminal size={20} />
              </div>
              <h3 className="text-xl font-heading font-black text-white tracking-wide mb-3 uppercase">SYSTEMS MINDSET</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Visual aesthetics are nothing without underlying stability. I structure database configurations and server routing models with absolute precision.
              </p>
            </div>
            <div className="text-[10px] font-mono tracking-widest text-zinc-600 mt-6 relative z-10">
              ENGINEERING.02
            </div>
          </div>

          {/* Card 3: Continuous Growth */}
          <div 
            ref={card3Ref}
            onMouseMove={(e) => handleCardMouseMove(e, card3Ref)}
            onMouseLeave={() => handleCardMouseLeave(card3Ref)}
            className="glass-card relative overflow-hidden p-8 flex flex-col justify-between min-h-[300px] border border-white/5 transition-all duration-300 shadow-xl cursor-default"
          >
            <div className="card-hover-glow absolute pointer-events-none w-52 h-52 -translate-x-1/2 -translate-y-1/2 bg-neon-pink/40 rounded-full blur-3xl opacity-0 transition-opacity duration-500 z-0" />
            
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-pink-500/10 flex items-center justify-center text-neon-pink border border-pink-500/20 mb-6">
                <Zap size={20} />
              </div>
              <h3 className="text-xl font-heading font-black text-white tracking-wide mb-3 uppercase">AI INTEGRATIONS</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                By synthesizing AI cognition systems (LLMs, neural structures) with standard frontend widgets, I construct smart systems ready for tomorrow.
              </p>
            </div>
            <div className="text-[10px] font-mono tracking-widest text-zinc-600 mt-6 relative z-10">
              EVOLUTION.03
            </div>
          </div>

        </div>

        {/* Animated Counters Dashboard */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 glass-panel border border-white/5 rounded-3xl p-8 md:p-12 mb-20 shadow-2xl relative">
          
          {/* Decorative neon linear beam */}
          <div className="absolute top-0 left-1/4 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-neon-blue to-transparent z-10" />

          {/* Stat 1: Completed Projects */}
          <div className="flex flex-col items-center justify-center text-center p-4 border-b sm:border-b-0 sm:border-r border-white/5">
            <h4 className="text-5xl md:text-6xl font-heading font-black text-white tracking-tight flex items-center select-none mb-2">
              <Counter value="25" suffix="+" />
            </h4>
            <span className="text-[10px] font-mono tracking-[0.25em] text-zinc-500 uppercase flex items-center gap-1.5">
              <Award size={10} /> PROJECTS COMPLETED
            </span>
          </div>

          {/* Stat 2: Tech Used */}
          <div className="flex flex-col items-center justify-center text-center p-4 border-b sm:border-b-0 sm:border-r border-white/5">
            <h4 className="text-5xl md:text-6xl font-heading font-black text-white tracking-tight flex items-center select-none mb-2">
              <Counter value="15" suffix="+" />
            </h4>
            <span className="text-[10px] font-mono tracking-[0.25em] text-zinc-500 uppercase flex items-center gap-1.5">
              <Cpu size={10} /> TECHNOLOGIES USED
            </span>
          </div>

          {/* Stat 3: Months Internship */}
          <div className="flex flex-col items-center justify-center text-center p-4">
            <h4 className="text-5xl md:text-6xl font-heading font-black text-white tracking-tight flex items-center select-none mb-2">
              <Counter value="12" suffix="+" />
            </h4>
            <span className="text-[10px] font-mono tracking-[0.25em] text-zinc-500 uppercase flex items-center gap-1.5">
              <Briefcase size={10} /> MONTHS INTERNSHIP
            </span>
          </div>

        </div>

        {/* Modular Grid: Skills and Timeline Journey */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
          
          {/* Left Grid: Skill badges (col 5) */}
          <div className="lg:col-span-5 flex flex-col">
            <h3 className="text-lg font-heading font-black text-white tracking-widest uppercase mb-8 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-neon-purple inline-block" /> SKILLS LANDSCAPE
            </h3>

            <div className="flex flex-col gap-6">
              {skillCategories.map((cat, idx) => (
                <div key={idx} className="glass-panel border border-white/5 rounded-2xl p-6 relative overflow-hidden group">
                  <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-40 pointer-events-none`} />
                  <h4 className="text-xs font-mono font-bold tracking-[0.2em] text-zinc-300 mb-4 uppercase">{cat.title}</h4>
                  <div className="flex flex-wrap gap-2 relative z-10">
                    {cat.skills.map((skill, sIdx) => (
                      <span 
                        key={sIdx}
                        className="interactive-target text-[9px] font-mono tracking-wider font-semibold uppercase px-2.5 py-1.5 rounded bg-zinc-950/80 text-zinc-400 hover:text-white hover:bg-zinc-900 border border-white/5 hover:border-white/10 transition-all duration-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Grid: Journey Timeline cards (col 7) */}
          <div className="lg:col-span-7 flex flex-col">
            <h3 className="text-lg font-heading font-black text-white tracking-widest uppercase mb-8 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-neon-blue inline-block" /> TIMELINE JOURNEY
            </h3>

            <div className="flex flex-col gap-8 relative border-l border-white/5 pl-6 ml-3">
              {journeyTimeline.map((item, idx) => (
                <div 
                  key={idx} 
                  className="relative group text-left"
                >
                  {/* Pulsing indicator node */}
                  <span className="absolute left-[-31px] top-1.5 w-2.5 h-2.5 rounded-full bg-zinc-800 border-2 border-zinc-950 group-hover:bg-neon-blue group-hover:scale-125 transition-all duration-300" />
                  
                  <div className="glass-panel border border-white/5 hover:border-white/10 rounded-2xl p-6 transition-colors duration-300 relative">
                    {/* Year badge floating */}
                    <div className="text-[9px] font-mono tracking-[0.2em] text-neon-blue font-bold mb-2">
                      {item.year}
                    </div>
                    
                    <h4 className="text-base font-heading font-bold text-white uppercase tracking-wide">
                      {item.role}
                    </h4>
                    
                    <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block mb-4">
                      {item.company}
                    </span>
                    
                    <p className="text-zinc-500 text-xs leading-relaxed max-w-xl">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
