import React, { useState, useEffect, useRef } from 'react';

// Core Framework & Helpers
import ScrollProvider from './components/ScrollProvider';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';

// Portfolio Page Sections
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [soundOn, setSoundOn] = useState(false);

  // Web Audio Context refs for ambient synth pad
  const synthCtxRef = useRef(null);
  const synthGainRef = useRef(null);
  const osc1Ref = useRef(null);
  const osc2Ref = useRef(null);
  const osc3Ref = useRef(null);
  const lfoRef = useRef(null);

  // --- 1. PROCEDURAL CINEMATIC ATMOSPHERE SYNTHESIZER ---
  const initializeAmbientSynth = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      synthCtxRef.current = ctx;

      // 1. Establish Master Gain
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0, ctx.currentTime); // Start muted, fade-in below
      synthGainRef.current = masterGain;

      // 2. Establish Low-Pass filters for warm cinematic tone
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(140, ctx.currentTime); // Shave off harsh treble
      filter.Q.setValueAtTime(2.0, ctx.currentTime); // Slight resonance hum

      // 3. Create sub-bass oscillator 1: 55Hz (A1)
      const osc1 = ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(55, ctx.currentTime);
      const gain1 = ctx.createGain();
      gain1.gain.setValueAtTime(0.012, ctx.currentTime);

      // 4. Create warm mid oscillator 2: 110Hz (A2)
      const osc2 = ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(110, ctx.currentTime);
      const gain2 = ctx.createGain();
      gain2.gain.setValueAtTime(0.006, ctx.currentTime);

      // 5. Create structural fifth oscillator 3: 165Hz (E3)
      const osc3 = ctx.createOscillator();
      osc3.type = 'sine';
      osc3.frequency.setValueAtTime(165, ctx.currentTime);
      const gain3 = ctx.createGain();
      gain3.gain.setValueAtTime(0.008, ctx.currentTime);

      // 6. Connect audio nodes
      osc1.connect(gain1).connect(filter);
      osc2.connect(gain2).connect(filter);
      osc3.connect(gain3).connect(filter);

      filter.connect(masterGain).connect(ctx.destination);

      // 7. Setup breathing Low Frequency Oscillator (LFO at 0.12Hz)
      const lfo = ctx.createOscillator();
      lfo.frequency.setValueAtTime(0.12, ctx.currentTime); // 8 second breathing sweep
      
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(0.004, ctx.currentTime); // Modulation depth

      // Modulate master volume for ambient swelling breathing
      lfo.connect(lfoGain).connect(masterGain.gain);

      // 8. Commence playback
      osc1.start();
      osc2.start();
      osc3.start();
      lfo.start();

      osc1Ref.current = osc1;
      osc2Ref.current = osc2;
      osc3Ref.current = osc3;
      lfoRef.current = lfo;

      // Fade-in Master Gain smoothly over 2 seconds
      masterGain.gain.linearRampToValueAtTime(0.015, ctx.currentTime + 2.0);
    } catch (e) {
      console.warn("Unable to initialize custom Web Audio synthesizer: ", e);
    }
  };

  const killAmbientSynth = () => {
    if (synthGainRef.current && synthCtxRef.current) {
      const ctx = synthCtxRef.current;
      const gainNode = synthGainRef.current;
      
      try {
        // Smoothly fade-out
        gainNode.gain.cancelScheduledValues(ctx.currentTime);
        gainNode.gain.setValueAtTime(gainNode.gain.value, ctx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.5);

        // Terminate oscillators after fade
        setTimeout(() => {
          if (osc1Ref.current) osc1Ref.current.stop();
          if (osc2Ref.current) osc2Ref.current.stop();
          if (osc3Ref.current) osc3Ref.current.stop();
          if (lfoRef.current) lfoRef.current.stop();
          if (ctx.state !== 'closed') ctx.close();
        }, 600);
      } catch (e) {
        console.warn(e);
      }
    }
  };

  const toggleSound = () => {
    if (!soundOn) {
      setSoundOn(true);
      initializeAmbientSynth();
    } else {
      setSoundOn(false);
      killAmbientSynth();
    }
  };

  // Safe cleanup on unmount
  useEffect(() => {
    return () => {
      killAmbientSynth();
    };
  }, []);

  return (
    <>
      {/* Cinematic Load Overlay Screen */}
      {loading && (
        <Preloader onComplete={() => setLoading(false)} />
      )}

      {/* Global Page Layout Elements */}
      {!loading && (
        <ScrollProvider>
          {/* Custom spring trailing cursor */}
          <CustomCursor />

          {/* Film scan grain noise layer */}
          <div className="noise-overlay" />

          {/* Fixed Floating Dock Navigation */}
          <Navbar soundOn={soundOn} toggleSound={toggleSound} />

          {/* Main Scrolled Section Wrappers */}
          <main className="w-full relative bg-dark-bg text-zinc-100 flex flex-col">
            
            {/* 1. Fullscreen Cinematic Hero with Avatar Speaking Console */}
            <Hero soundOn={soundOn} toggleSound={toggleSound} />

            {/* 2. Interactive Tilt Grids About Section */}
            <About />

            {/* 3. Modern Grid Services Section */}
            <Services />

            {/* 4. GSAP ScrollTrigger Horizontal Pin Projects Showcase */}
            <Projects />

            {/* 5. SVG Fill Path Experience vertical timeline */}
            <Experience />

            {/* 6. Premium Glassmorphic intake Form contact section */}
            <Contact />

            {/* 7. Minimal footer */}
            <Footer />

          </main>
        </ScrollProvider>
      )}
    </>
  );
}
