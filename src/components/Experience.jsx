import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Calendar, Briefcase, Award, Zap, Code } from 'lucide-react';

const experiences = [
  {
    id: 1,
    role: 'FULL STACK INTERN',
    company: 'Tech Innovators Corp',
    duration: 'JAN 2025 - PRESENT',
    desc: 'Architecting dynamic React dashboards and Node.js microservices. Pioneered structural workflows integrating OpenAI endpoints for secure, high-efficiency data modeling pipelines.',
    tech: ['React.js', 'Node.js', 'Express', 'MongoDB', 'OpenAI API'],
    icon: Zap
  },
  {
    id: 2,
    role: 'CREATIVE DEV / FREELANCER',
    company: 'Jinay.Dev Studio',
    duration: 'JUN 2024 - DEC 2024',
    desc: 'Partnered with startup brands to build custom digital portfolios and landing pages. Integrated advanced GSAP, ScrollTrigger, and custom Web Audio systems to deliver cinematic client experiences.',
    tech: ['React', 'GSAP', 'Lenis Scroll', 'Web Audio API', 'Figma'],
    icon: Code
  },
  {
    id: 3,
    role: 'OPEN SOURCE CONTRIBUTOR',
    company: 'Web UI Community',
    duration: 'SEP 2023 - MAY 2024',
    desc: 'Contributed to open source motion kits and canvas plugins. Explored WebGL shader rendering pipelines, GPU accelerations, and procedural layout logic.',
    tech: ['JavaScript', 'Three.js / WebGL', 'Tailwind CSS', 'Git', 'Linux'],
    icon: Award
  }
];

export default function Experience() {
  const containerRef = useRef(null);

  // 1. Hook scroll progress of this container relative to viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center']
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 25,
    restDelta: 0.001
  });

  return (
    <section 
      id="experience" 
      ref={containerRef}
      className="py-28 px-6 md:px-12 w-full bg-dark-bg relative overflow-hidden border-t border-white/5"
    >
      {/* Background neon glows */}
      <div className="absolute right-[15%] top-[15%] w-[400px] h-[400px] rounded-full bg-neon-purple/5 blur-[120px] pointer-events-none" />
      <div className="absolute left-[15%] bottom-[15%] w-[350px] h-[350px] rounded-full bg-neon-blue/5 blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-24 text-center items-center select-none">
          <span className="text-xs font-mono tracking-[0.4em] text-neon-blue font-bold uppercase mb-3 flex items-center gap-2">
            <Calendar size={12} className="animate-pulse" /> EVOLUTION LOG
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-black tracking-tight uppercase text-white">
            JOURNEY TIMELINE
          </h2>
          <div className="w-20 h-[3px] bg-gradient-to-r from-neon-blue to-neon-purple mt-4 rounded-full" />
        </div>

        {/* Timeline body wrapper */}
        <div className="relative pl-6 sm:pl-16 ml-3 sm:ml-12 border-l border-white/5 pb-8">
          
          {/* 2. DYNAMIC SCROLL-FILL NEON PROGRESS LINE */}
          <motion.div 
            className="absolute left-[-1.5px] top-0 w-[3px] h-full bg-gradient-to-b from-neon-blue via-neon-pink to-neon-purple origin-top shadow-[0_0_10px_rgba(168,85,247,0.4)]"
            style={{ scaleY }}
          />

          {/* Timeline Cards */}
          <div className="flex flex-col gap-16">
            {experiences.map((exp, idx) => {
              const Icon = exp.icon;
              
              return (
                <div 
                  key={exp.id}
                  className="relative group text-left"
                >
                  {/* Glowing timeline node anchor */}
                  <span className="absolute left-[-32.5px] sm:left-[-72.5px] top-2.5 w-[15px] h-[15px] rounded-full bg-[#08080a] border-[3px] border-zinc-800 group-hover:border-neon-blue group-hover:scale-125 transition-all duration-500 shadow-md flex items-center justify-center">
                    {/* Tiny pulsing core dot */}
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-700 group-hover:bg-neon-blue transition-colors duration-500" />
                  </span>

                  {/* Card panel */}
                  <motion.div
                    className="glass-panel border border-white/5 hover:border-white/10 rounded-3xl p-8 transition-colors duration-500 relative shadow-xl"
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8, delay: idx * 0.15 }}
                  >
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                      <div>
                        {/* Company & Role */}
                        <h3 className="text-xl font-heading font-black tracking-wide text-zinc-100 uppercase flex items-center gap-2">
                          <Icon size={18} className="text-neon-purple inline-block" /> {exp.role}
                        </h3>
                        <span className="text-xs font-mono tracking-widest text-neon-blue font-bold uppercase block mt-1">
                          {exp.company}
                        </span>
                      </div>
                      
                      {/* Duration stamp */}
                      <span className="px-3.5 py-1.5 rounded-full bg-zinc-950/80 border border-white/5 text-[9px] font-mono font-medium tracking-widest text-zinc-400 self-start sm:self-center select-none">
                        {exp.duration}
                      </span>
                    </div>

                    {/* Desc */}
                    <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed tracking-wide font-sans mb-8">
                      {exp.desc}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((t, tIdx) => (
                        <span 
                          key={tIdx}
                          className="interactive-target text-[9px] font-mono tracking-widest font-semibold uppercase px-2.5 py-1.5 rounded bg-zinc-950 text-zinc-500 border border-white/5 hover:text-white hover:border-white/10 transition-colors duration-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                  </motion.div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
