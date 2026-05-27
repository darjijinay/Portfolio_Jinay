import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Server, Globe, Sparkles, Cpu, Link } from 'lucide-react';

const services = [
  {
    title: 'FRONTEND DEVELOPMENT',
    desc: 'Crafting responsive, high-performance web structures with frame-perfect layouts. Specialized in advanced canvas systems, GSAP triggers, and Framer Motion logic.',
    icon: Layers,
    color: 'from-cyan-500 to-blue-600',
    glowColor: 'rgba(6, 182, 212, 0.35)'
  },
  {
    title: 'BACKEND SYSTEMS',
    desc: 'Engineering scalable backend systems, clustered database structures, and high-performance server runtimes. Absolute priority on clean data flow and protection protocols.',
    icon: Server,
    color: 'from-purple-500 to-indigo-600',
    glowColor: 'rgba(168, 85, 247, 0.35)'
  },
  {
    title: 'FULL STACK APPLICATIONS',
    desc: 'Structuring complete production-ready platforms from end to end. Linking dynamic frontend interfaces to cloud servers and automated pipelines seamlessly.',
    icon: Globe,
    color: 'from-pink-500 to-rose-600',
    glowColor: 'rgba(236, 72, 153, 0.35)'
  },
  {
    title: 'UI/UX MOTION DESIGN',
    desc: 'Designing creative interface structures and spatial transitions. Fusing luxury grid designs with rich motion palettes to maximize user retention and engagement.',
    icon: Cpu,
    color: 'from-emerald-500 to-teal-600',
    glowColor: 'rgba(16, 185, 129, 0.35)'
  },
  {
    title: 'AI INTEGRATIONS',
    desc: 'Integrating cognitive tools, neural network queries, vector databases, and real-time processing capabilities directly into standard website configurations.',
    icon: Sparkles,
    color: 'from-amber-500 to-orange-600',
    glowColor: 'rgba(245, 158, 11, 0.35)'
  },
  {
    title: 'API DEVELOPMENTS',
    desc: 'Designing standardized GraphQL systems, RESTful API hooks, and live WebSocket links. Built for instant responses, data caching, and strict authorization levels.',
    icon: Link,
    color: 'from-blue-500 to-indigo-600',
    glowColor: 'rgba(59, 130, 246, 0.35)'
  }
];

export default function Services() {
  return (
    <section 
      id="services" 
      className="py-28 px-6 md:px-12 w-full bg-dark-bg relative overflow-hidden border-t border-white/5"
    >
      {/* Decorative background gradients */}
      <div className="absolute left-[20%] top-[25%] w-[450px] h-[450px] rounded-full bg-neon-blue/5 blur-[120px] pointer-events-none" />
      <div className="absolute right-[10%] bottom-[10%] w-[500px] h-[500px] rounded-full bg-neon-purple/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col mb-20 text-left">
          <span className="text-xs font-mono tracking-[0.4em] text-neon-purple font-bold uppercase mb-3 flex items-center gap-2">
            <Sparkles size={12} className="animate-pulse" /> SYSTEM CAPABILITIES
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-black tracking-tight uppercase text-white">
            SERVICES LANDSCAPE
          </h2>
          <div className="w-20 h-[3px] bg-gradient-to-r from-neon-purple to-neon-blue mt-4 rounded-full" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((svc, idx) => {
            const Icon = svc.icon;
            
            return (
              <motion.div
                key={idx}
                className="interactive-target relative rounded-3xl p-[1px] group transition-all duration-500 cursor-default bg-zinc-900/50 hover:bg-gradient-to-tr hover:from-neon-purple hover:to-neon-blue"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                style={{
                  '--glow-color': svc.glowColor
                }}
              >
                {/* Internal card wrapper */}
                <div className="relative h-full w-full bg-cyber-dark hover:bg-zinc-950/80 rounded-[23px] p-8 md:p-10 flex flex-col justify-between transition-colors duration-500 overflow-hidden min-h-[340px]">
                  
                  {/* Subtle inner card floating gradient glow */}
                  <div 
                    className="absolute -right-20 -top-20 w-44 h-44 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                    style={{
                      backgroundColor: svc.glowColor
                    }}
                  />

                  {/* Top content */}
                  <div>
                    {/* Icon frame */}
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300 group-hover:scale-110 group-hover:text-white transition-all duration-500 mb-8 relative">
                      <Icon size={20} className="group-hover:rotate-12 transition-transform duration-500" />
                      {/* Pulsing ring */}
                      <span className="absolute inset-0 rounded-2xl border border-white/0 group-hover:border-white/10 group-hover:scale-125 transition-all duration-500" />
                    </div>

                    {/* Service Name */}
                    <h3 className="text-lg font-heading font-black tracking-wide text-zinc-100 mb-4 group-hover:text-white transition-colors duration-300">
                      {svc.title}
                    </h3>

                    {/* Description */}
                    <p className="text-zinc-400 text-xs leading-relaxed tracking-wide">
                      {svc.desc}
                    </p>
                  </div>

                  {/* Bottom Technical Tag */}
                  <div className="flex items-center justify-between mt-8 text-[9px] font-mono tracking-widest text-zinc-600 group-hover:text-zinc-400 transition-colors duration-500 select-none">
                    <span>CAPABILITY.0{idx + 1}</span>
                    <span className="w-5 h-[1px] bg-zinc-800 group-hover:w-10 group-hover:bg-white/20 transition-all duration-500" />
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
