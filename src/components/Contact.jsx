import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Sparkles, Clock } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [focusedField, setFocusedField] = useState({ name: false, email: false, message: false });
  const [currentTime, setCurrentTime] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Dynamic timezone clock for visual luxury
  useEffect(() => {
    const updateTime = () => {
      const options = {
        timeZone: 'Asia/Kolkata', // Set to Indian Standard Time (matching developer context)
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      };
      const formatter = new Intl.DateTimeFormat([], options);
      setCurrentTime(formatter.format(new Date()));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleFocus = (field) => {
    setFocusedField((prev) => ({ ...prev, [field]: true }));
  };

  const handleBlur = (field) => {
    setFocusedField((prev) => ({ ...prev, [field]: false }));
  };

  const handleChange = (e, field) => {
    setFormState((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      alert("Please fill in all standard fields.");
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      alert(`Message successfully dispatched! Thank you, ${formState.name}.`);
      setFormState({ name: '', email: '', message: '' });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <section 
      id="contact" 
      className="py-28 px-6 md:px-12 w-full bg-cyber-dark relative overflow-hidden border-t border-white/5"
    >
      {/* Background gradients */}
      <div className="absolute right-[-10%] top-[20%] w-[450px] h-[450px] rounded-full bg-neon-blue/5 blur-[120px] pointer-events-none" />
      <div className="absolute left-[-5%] bottom-[-10%] w-[500px] h-[500px] rounded-full bg-neon-purple/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-20 text-left select-none">
          <span className="text-xs font-mono tracking-[0.4em] text-neon-blue font-bold uppercase mb-3 flex items-center gap-2">
            <Mail size={12} className="animate-pulse" /> INTAKE NODE
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-black tracking-tight uppercase text-white">
            ESTABLISH CONNECTION
          </h2>
          <div className="w-20 h-[3px] bg-gradient-to-r from-neon-blue to-neon-purple mt-4 rounded-full" />
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-stretch">
          
          {/* Left Column: Tech coordinates (col 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between p-8 glass-panel border border-white/5 rounded-3xl relative shadow-2xl overflow-hidden min-h-[400px] text-left">
            {/* Top background accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-neon-purple/5 rounded-full blur-[50px] pointer-events-none" />
            
            <div className="relative z-10">
              {/* Availability */}
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-950 border border-white/5 text-[9px] font-mono tracking-widest text-emerald-400 uppercase self-start w-fit select-none mb-8">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                AVAILABLE FOR HIRE NOW
              </div>

              <h3 className="text-2xl font-heading font-black text-white tracking-wide uppercase mb-4 leading-tight">
                LET'S SHAPE
                <br />
                THE NEXT EPOCH.
              </h3>

              <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed max-w-sm mb-8">
                Have an ambitious vision, custom system designs, or standard contracting workflows? Reach out to establish a pipeline.
              </p>

              {/* Direct Links */}
              <div className="flex flex-col gap-4 font-mono text-xs text-zinc-300">
                <a 
                  href="mailto:jinay@portfolio.dev"
                  onClick={(e) => { e.preventDefault(); alert("Copying email destination..."); }}
                  className="interactive-target flex items-center gap-3 hover:text-white transition-colors duration-300 w-fit"
                >
                  <Mail size={14} className="text-neon-blue" />
                  <span>jinay@portfolio.dev</span>
                </a>
                
                <div className="flex items-center gap-3 select-none">
                  <MapPin size={14} className="text-neon-purple" />
                  <span>Gujarat, India</span>
                </div>

                {/* Local timezone Clock */}
                <div className="flex items-center gap-3 select-none text-[10px] text-zinc-500">
                  <Clock size={14} className="text-zinc-600" />
                  <span>TIMEZONE (IST): {currentTime || '00:00:00 AM'}</span>
                </div>
              </div>
            </div>

            {/* Social Dock */}
            <div className="mt-12 pt-6 border-t border-white/5 flex gap-4">
              {[
                { 
                  icon: (props) => (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                  ), 
                  link: 'https://github.', 
                  name: 'GitHub' 
                },
                { 
                  icon: (props) => (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                  ), 
                  link: 'https://linkedin.', 
                  name: 'LinkedIn' 
                },
                { 
                  icon: (props) => (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
                  ), 
                  link: 'https://twitter.', 
                  name: 'Twitter' 
                }
              ].map((soc, idx) => {
                const SocIcon = soc.icon;
                return (
                  <a
                    key={idx}
                    href={soc.link}
                    onClick={(e) => { e.preventDefault(); alert(`Redirecting to ${soc.name}...`); }}
                    className="interactive-target w-9 h-9 rounded-full glass-panel border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white/20 transition-all duration-300 hover:scale-110 cursor-pointer"
                    title={soc.name}
                  >
                    <SocIcon className="w-3.5 h-3.5" />
                  </a>
                );
              })}
            </div>

          </div>

          {/* Right Column: Interactive Form (col 7) */}
          <div className="lg:col-span-7 glass-panel border border-white/5 rounded-3xl p-8 md:p-12 shadow-2xl relative">
            <form onSubmit={handleSubmit} className="flex flex-col gap-8 text-left">
              
              {/* Form Input: Name */}
              <div className="relative w-full">
                <input
                  type="text"
                  id="form-name"
                  value={formState.name}
                  onChange={(e) => handleChange(e, 'name')}
                  onFocus={() => handleFocus('name')}
                  onBlur={() => handleBlur('name')}
                  className="w-full bg-transparent border-b border-zinc-800 focus:border-neon-blue py-3 font-mono text-sm text-white focus:outline-none transition-colors duration-300"
                  required
                />
                <label
                  htmlFor="form-name"
                  className={`absolute left-0 pointer-events-none transition-all duration-300 font-mono text-xs uppercase tracking-widest ${
                    focusedField.name || formState.name 
                      ? 'top-[-10px] text-[9px] text-neon-blue font-bold' 
                      : 'top-3.5 text-zinc-500'
                  }`}
                >
                  FULL NAME *
                </label>
              </div>

              {/* Form Input: Email */}
              <div className="relative w-full">
                <input
                  type="email"
                  id="form-email"
                  value={formState.email}
                  onChange={(e) => handleChange(e, 'email')}
                  onFocus={() => handleFocus('email')}
                  onBlur={() => handleBlur('email')}
                  className="w-full bg-transparent border-b border-zinc-800 focus:border-neon-purple py-3 font-mono text-sm text-white focus:outline-none transition-colors duration-300"
                  required
                />
                <label
                  htmlFor="form-email"
                  className={`absolute left-0 pointer-events-none transition-all duration-300 font-mono text-xs uppercase tracking-widest ${
                    focusedField.email || formState.email 
                      ? 'top-[-10px] text-[9px] text-neon-purple font-bold' 
                      : 'top-3.5 text-zinc-500'
                  }`}
                >
                  EMAIL ADDRESS *
                </label>
              </div>

              {/* Form Input: Message */}
              <div className="relative w-full">
                <textarea
                  id="form-message"
                  value={formState.message}
                  onChange={(e) => handleChange(e, 'message')}
                  onFocus={() => handleFocus('message')}
                  onBlur={() => handleBlur('message')}
                  rows={4}
                  className="w-full bg-transparent border-b border-zinc-800 focus:border-neon-pink py-3 font-mono text-sm text-white focus:outline-none transition-colors duration-300 resize-none"
                  required
                />
                <label
                  htmlFor="form-message"
                  className={`absolute left-0 pointer-events-none transition-all duration-300 font-mono text-xs uppercase tracking-widest ${
                    focusedField.message || formState.message 
                      ? 'top-[-10px] text-[9px] text-neon-pink font-bold' 
                      : 'top-3.5 text-zinc-500'
                  }`}
                >
                  MESSAGE CORRESPONDENCE *
                </label>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="interactive-target relative w-full sm:w-fit py-4 px-8 rounded-full bg-white text-black font-bold text-xs tracking-widest uppercase hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 group self-start shadow-xl cursor-pointer disabled:opacity-50"
              >
                <span>{isSubmitting ? 'DISPATCHING...' : 'DISPATCH MESSAGE'}</span>
                {!isSubmitting && <Send size={12} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />}
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
