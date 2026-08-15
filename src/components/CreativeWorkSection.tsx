import React, { useState } from 'react';
import { CREATIVE_WORKS } from '../data/projects';
import { CreativeWork } from '../types';
import { Sparkles, Layers, Eye, X, Palette, Cpu, Compass } from 'lucide-react';
import { playSciFiSound } from './AudioAmbiance';

export const CreativeWorkSection: React.FC = () => {
  const [selectedWork, setSelectedWork] = useState<CreativeWork | null>(null);

  return (
    <section id="creative" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-panel border border-cyan-500/30 text-xs font-tech tracking-widest text-cyan-400 uppercase mb-4">
          <Layers className="w-3.5 h-3.5 text-purple-400" />
          <span>SECTOR 07 // CREATIVE EXPANSION</span>
        </div>

        <h2 className="font-display font-black text-3xl sm:text-5xl tracking-tight text-white mb-4 uppercase">
          OTHER <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 text-glow-purple">UNIVERSES</span>
        </h2>

        <p className="font-sans text-slate-300 text-base sm:text-lg">
          UI designs, landing pages, packaging concepts, brand identity, and AI-assisted visual arts.
        </p>
      </div>

      {/* Floating Space Capsules Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {CREATIVE_WORKS.map((work) => (
          <div
            key={work.id}
            onClick={() => {
              playSciFiSound('open');
              setSelectedWork(work);
            }}
            onMouseEnter={() => playSciFiSound('hover')}
            className="group relative rounded-3xl glass-panel p-6 border border-purple-500/30 hover:border-cyan-400/50 glass-panel-hover flex flex-col justify-between cursor-pointer transition-all duration-300 hover:-translate-y-2 box-glow-purple"
          >
            <div>
              {/* Capsule Top Header */}
              <div className="flex items-center justify-between mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-400 box-glow-purple animate-pulse" />
                <span className="font-tech text-[10px] tracking-widest text-slate-500 uppercase">
                  CAPSULE // {work.category}
                </span>
              </div>

              <h3 className="font-display font-bold text-lg text-white mb-2 group-hover:text-cyan-300 transition-colors">
                {work.title}
              </h3>

              <p className="font-sans text-xs text-slate-300 leading-relaxed mb-6">
                {work.description}
              </p>
            </div>

            {/* Tags & Action */}
            <div>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {work.tags.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-[10px] font-tech text-purple-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between font-tech text-xs text-cyan-400 font-bold">
                <span>INSPECT CAPSULE</span>
                <Eye className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Capsule Modal */}
      {selectedWork && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-xl rounded-3xl glass-panel p-8 border border-purple-500/50 bg-slate-950 shadow-2xl relative">
            <button
              onClick={() => {
                playSciFiSound('click');
                setSelectedWork(null);
              }}
              className="absolute top-6 right-6 p-2 rounded-xl glass-panel text-slate-300 hover:text-white border border-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="font-tech text-xs tracking-widest text-purple-400 font-bold uppercase mb-2 block">
              SPACE CAPSULE DETAIL // {selectedWork.category}
            </span>

            <h3 className="font-display font-bold text-2xl text-white mb-3">
              {selectedWork.title}
            </h3>

            <p className="font-sans text-slate-200 text-sm leading-relaxed mb-6">
              {selectedWork.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {selectedWork.tags.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-lg bg-purple-950 border border-purple-500/40 text-xs font-tech text-purple-300"
                >
                  #{t}
                </span>
              ))}
            </div>

            <button
              onClick={() => {
                playSciFiSound('click');
                setSelectedWork(null);
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-tech font-bold text-xs tracking-widest uppercase cursor-pointer shadow-[0_0_20px_rgba(168,85,247,0.4)]"
            >
              CLOSE CAPSULE VIEW
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
