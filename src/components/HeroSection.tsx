import React, { useState, useEffect } from 'react';
import { Compass, Sparkles, Send, Globe2, ChevronDown, Radio, MessageSquare } from 'lucide-react';
import { playSciFiSound } from './AudioAmbiance';

interface HeroSectionProps {
  onExplore: () => void;
  onContact: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExplore, onContact }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      setMousePos({
        x: (e.clientX / innerWidth - 0.5) * 30,
        y: (e.clientY / innerHeight - 0.5) * 30,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden select-none"
    >
      {/* Central Interactive Rotating Planet Core */}
      <div
        className="absolute w-[320px] h-[320px] sm:w-[480px] sm:h-[480px] md:w-[580px] md:h-[580px] rounded-full pointer-events-none transition-transform duration-300 ease-out"
        style={{
          transform: `translate(${mousePos.x * 0.8}px, ${mousePos.y * 0.8}px)`,
        }}
      >
        {/* Planet Outer Atmospheric Ring */}
        <div className="absolute inset-0 rounded-full border border-cyan-500/20 animate-spin-slow shadow-[0_0_80px_rgba(6,182,212,0.15)]" />
        <div className="absolute inset-4 rounded-full border border-purple-500/20 animate-spin-slow [animation-direction:reverse] [animation-duration:45s]" />

        {/* Planet sphere with gradient & glow */}
        <div className="absolute inset-10 rounded-full bg-radial from-cyan-900/30 via-slate-950/80 to-slate-950/95 border border-cyan-500/30 shadow-[0_0_120px_rgba(6,182,212,0.25)] flex items-center justify-center overflow-hidden">
          {/* Surface grid lines */}
          <div className="absolute inset-0 bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:24px_24px] opacity-20 animate-pulse-glow" />
          <div className="w-full h-1 bg-cyan-400/30 blur-sm transform rotate-12" />
        </div>
      </div>

      {/* Floating particles around core */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/5 w-2 h-2 rounded-full bg-cyan-400 animate-float opacity-70" />
        <div className="absolute top-1/3 right-1/4 w-3 h-3 rounded-full bg-purple-400 animate-float [animation-delay:2s] opacity-60" />
        <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 rounded-full bg-amber-300 animate-float [animation-delay:4s] opacity-80" />
      </div>

      {/* Content Container */}
      <div
        className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center"
        style={{
          transform: `translate(${mousePos.x * -0.4}px, ${mousePos.y * -0.4}px)`,
        }}
      >
        {/* System Status Telemetry Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-panel border border-cyan-500/30 mb-8 box-glow-cyan">
          <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-tech text-xs tracking-widest text-cyan-300 uppercase">
            SECTOR 01 // FAHIM AKHTAR DIGITAL UNIVERSE
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
        </div>

        {/* Name Title */}
        <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl tracking-widest text-slate-300 uppercase mb-2">
          FAHIM AKHTAR
        </h2>

        {/* Subtitle */}
        <p className="font-tech font-bold text-sm sm:text-base md:text-lg tracking-[0.25em] text-cyan-400 uppercase mb-6 flex items-center justify-center gap-2">
          <span>WEB DESIGNER</span>
          <span className="text-slate-600">•</span>
          <span>DIGITAL CREATOR</span>
        </p>

        {/* Main Headline */}
        <h1 className="font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-white mb-6 leading-none">
          I BUILD <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 text-glow-cyan">DIGITAL WORLDS.</span>
        </h1>

        {/* Description */}
        <p className="max-w-2xl text-slate-300 text-base sm:text-lg md:text-xl font-sans leading-relaxed mb-10 text-balance">
          "Exploring ideas, designing experiences and turning concepts into modern digital worlds."
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-4 w-full sm:w-auto">
          <button
            onClick={() => {
              playSciFiSound('click');
              onExplore();
            }}
            onMouseEnter={() => playSciFiSound('hover')}
            className="w-full sm:w-auto px-7 py-4 rounded-full bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-tech font-bold text-sm tracking-widest uppercase transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(6,182,212,0.5)] hover:shadow-[0_0_45px_rgba(6,182,212,0.8)] flex items-center justify-center gap-2.5 cursor-pointer group"
          >
            <Compass className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300 text-slate-950" />
            <span>EXPLORE UNIVERSE</span>
          </button>

          <a
            href="https://wa.me/918417985679?text=Hello%20Fahim,%20I%20would%20like%20to%20discuss%20a%20project."
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playSciFiSound('click')}
            onMouseEnter={() => playSciFiSound('hover')}
            className="w-full sm:w-auto px-7 py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-tech font-bold text-sm tracking-widest uppercase transition-all transform hover:scale-105 shadow-[0_0_25px_rgba(16,185,129,0.4)] hover:shadow-[0_0_40px_rgba(16,185,129,0.7)] flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 fill-slate-950" />
            <span>WHATSAPP CHAT</span>
          </a>

          <button
            onClick={() => {
              playSciFiSound('click');
              onContact();
            }}
            onMouseEnter={() => playSciFiSound('hover')}
            className="w-full sm:w-auto px-6 py-4 rounded-full glass-panel hover:bg-slate-800/80 text-cyan-300 hover:text-white font-tech font-bold text-sm tracking-widest uppercase border border-cyan-500/40 hover:border-cyan-400 transition-all transform hover:scale-105 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Send className="w-4 h-4 text-cyan-400" />
            <span>CONTACT</span>
          </button>
        </div>

        {/* Quick Features Telemetry Strip */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left w-full max-w-3xl pt-8 border-t border-slate-800/80">
          <div className="glass-panel p-3 rounded-xl border border-slate-800/60">
            <span className="block font-tech text-[10px] text-slate-500 tracking-wider">PROJECTS</span>
            <span className="font-display text-sm font-bold text-cyan-400">07 LIVE WEBSITES</span>
          </div>
          <div className="glass-panel p-3 rounded-xl border border-slate-800/60">
            <span className="block font-tech text-[10px] text-slate-500 tracking-wider">SPECIALTY</span>
            <span className="font-display text-sm font-bold text-purple-400">WEB WORLDS</span>
          </div>
          <div className="glass-panel p-3 rounded-xl border border-slate-800/60">
            <span className="block font-tech text-[10px] text-slate-500 tracking-wider">WHATSAPP</span>
            <a href="https://wa.me/918417985679" target="_blank" rel="noopener noreferrer" className="font-display text-xs font-bold text-emerald-400 hover:underline truncate block">
              +91 8417985679
            </a>
          </div>
          <div className="glass-panel p-3 rounded-xl border border-slate-800/60">
            <span className="block font-tech text-[10px] text-slate-500 tracking-wider">STATUS</span>
            <span className="font-display text-sm font-bold text-emerald-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              AVAILABLE
            </span>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-12 flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity cursor-pointer" onClick={onExplore}>
          <span className="font-tech text-[10px] tracking-widest text-cyan-400/80">ORBIT DOWN</span>
          <ChevronDown className="w-4 h-4 text-cyan-400 animate-bounce" />
        </div>
      </div>
    </section>
  );
};

