import React from 'react';
import { CAPABILITIES } from '../data/projects';
import { Globe, ShoppingBag, Sparkles, Zap, Layers, Cpu, ShieldCheck } from 'lucide-react';
import { playSciFiSound } from './AudioAmbiance';

export const WhatICreateSection: React.FC = () => {
  const iconMap: Record<string, React.ElementType> = {
    Globe,
    ShoppingBag,
    Sparkles,
    Zap,
    Layers,
    Cpu
  };

  return (
    <section id="capabilities" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-panel border border-cyan-500/30 text-xs font-tech tracking-widest text-cyan-400 uppercase mb-4">
          <Zap className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400" />
          <span>SECTOR 08 // DIGITAL CAPABILITIES</span>
        </div>

        <h2 className="font-display font-black text-3xl sm:text-5xl tracking-tight text-white mb-4 uppercase">
          WHAT I <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 text-glow-cyan">CREATE</span>
        </h2>

        <p className="font-sans text-slate-300 text-base sm:text-lg">
          Specialized craft for building online presence, digital products, and luxury brand concepts.
        </p>
      </div>

      {/* Capabilities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {CAPABILITIES.map((cap) => {
          const IconComp = iconMap[cap.iconName] || Globe;
          return (
            <div
              key={cap.id}
              onMouseEnter={() => playSciFiSound('hover')}
              className="rounded-3xl glass-panel p-8 border border-slate-800 hover:border-cyan-500/40 glass-panel-hover flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl glass-panel border border-cyan-500/30 flex items-center justify-center mb-6 box-glow-cyan group-hover:scale-110 transition-transform">
                  <IconComp className="w-6 h-6 text-cyan-400" />
                </div>

                <h3 className="font-display font-bold text-xl text-white mb-1 group-hover:text-cyan-300 transition-colors">
                  {cap.title}
                </h3>

                <span className="block font-tech text-xs tracking-wider text-cyan-400 font-semibold mb-3">
                  {cap.subtitle}
                </span>

                <p className="font-sans text-slate-300 text-xs leading-relaxed mb-6">
                  {cap.description}
                </p>
              </div>

              {/* Capability Highlights */}
              <div className="pt-4 border-t border-slate-800/80">
                <div className="space-y-1.5">
                  {cap.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-[11px] font-tech text-slate-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
