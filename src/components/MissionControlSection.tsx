import React from 'react';
import { PROCESS_STEPS } from '../data/projects';
import { Radio, Lightbulb, Compass, Palette, Code2, Rocket, ArrowRight } from 'lucide-react';
import { playSciFiSound } from './AudioAmbiance';

export const MissionControlSection: React.FC = () => {
  const iconMap: Record<string, React.ElementType> = {
    Lightbulb,
    Compass,
    Palette,
    Code2,
    Rocket
  };

  return (
    <section id="process" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-panel border border-cyan-500/30 text-xs font-tech tracking-widest text-cyan-400 uppercase mb-4">
          <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span>SECTOR 09 // CREATIVE PROCESS</span>
        </div>

        <h2 className="font-display font-black text-3xl sm:text-5xl tracking-tight text-white mb-4 uppercase">
          MISSION CONTROL <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 text-glow-cyan">TIMELINE</span>
        </h2>

        <p className="font-sans text-slate-300 text-base sm:text-lg">
          How Fahim Akhtar launches every digital world from initial concept to live release.
        </p>
      </div>

      {/* Orbital Path Timeline Container */}
      <div className="relative">
        {/* Glowing Horizontal Connecting Orbital Path (Desktop) */}
        <div className="hidden lg:block absolute top-1/2 left-0 right-0 -translate-y-1/2 h-1 bg-gradient-to-r from-cyan-500/20 via-sky-400/60 to-purple-500/20 z-0" />

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 relative z-10">
          {PROCESS_STEPS.map((step, idx) => {
            const IconComp = iconMap[step.icon] || Rocket;
            return (
              <div
                key={step.number}
                onMouseEnter={() => playSciFiSound('hover')}
                className="rounded-3xl glass-panel p-6 border border-slate-800 hover:border-cyan-500/50 glass-panel-hover flex flex-col justify-between group transition-all duration-300 hover:-translate-y-2 bg-slate-950/80"
              >
                <div>
                  {/* Step Header */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="w-8 h-8 rounded-full bg-cyan-950 border border-cyan-500/40 font-display font-bold text-xs text-cyan-300 flex items-center justify-center box-glow-cyan">
                      {step.number}
                    </span>
                    <span className="font-tech text-[10px] tracking-widest text-slate-500 uppercase">
                      {step.subtitle}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="w-12 h-12 rounded-2xl glass-panel border border-cyan-500/30 flex items-center justify-center mb-4 text-cyan-400 group-hover:scale-110 transition-transform">
                    <IconComp className="w-6 h-6 text-cyan-400" />
                  </div>

                  <h3 className="font-display font-bold text-xl text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {step.title}
                  </h3>

                  <p className="font-sans text-xs text-slate-300 leading-relaxed mb-4">
                    {step.description}
                  </p>
                </div>

                {/* Subdetails */}
                <div className="pt-3 border-t border-slate-800/80">
                  <div className="space-y-1">
                    {step.details.map((d, i) => (
                      <span key={i} className="block font-tech text-[10px] text-slate-400">
                        • {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
