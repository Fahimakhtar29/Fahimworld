import React, { useState } from 'react';
import { Project } from '../types';
import { PROJECTS } from '../data/projects';
import { Sparkles, Globe, ExternalLink, ArrowRight, ShieldCheck, Check, Layers } from 'lucide-react';
import { playSciFiSound } from './AudioAmbiance';
import { ProjectThumbnail } from './ProjectThumbnail';

interface FeaturedWorldSectionProps {
  onSelectProject: (project: Project) => void;
}

export const FeaturedWorldSection: React.FC<FeaturedWorldSectionProps> = ({ onSelectProject }) => {
  const featuredProjects = PROJECTS.filter((p) => p.featured || p.type === 'live');
  const [selectedFeaturedIndex, setSelectedFeaturedIndex] = useState(0);

  const currentProject = featuredProjects[selectedFeaturedIndex] || PROJECTS[0];

  return (
    <section id="featured" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-panel border border-cyan-500/30 text-xs font-tech tracking-widest text-cyan-400 uppercase mb-4">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400" />
          <span>SECTOR 05 // FEATURED WORLD</span>
        </div>

        <h2 className="font-display font-black text-3xl sm:text-5xl tracking-tight text-white mb-4 uppercase">
          FEATURED <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 text-glow-cyan">WORLD</span>
        </h2>

        <p className="font-sans text-slate-300 text-base sm:text-lg">
          Step into a highlighted digital world inside our holographic browser framework.
        </p>

        {/* Featured Project Switcher */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
          {featuredProjects.map((proj, idx) => (
            <button
              key={proj.id}
              onClick={() => {
                playSciFiSound('click');
                setSelectedFeaturedIndex(idx);
              }}
              onMouseEnter={() => playSciFiSound('hover')}
              className={`px-3 py-1.5 rounded-full font-tech font-bold text-xs tracking-wider transition-all cursor-pointer ${
                selectedFeaturedIndex === idx
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/60 box-glow-cyan'
                  : 'glass-panel text-slate-400 hover:text-slate-200'
              }`}
            >
              {proj.number}. {proj.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Futuristic Browser Mockup Container */}
      <div className="relative rounded-3xl glass-panel border border-cyan-500/30 bg-slate-950/90 overflow-hidden box-glow-cyan shadow-2xl p-4 sm:p-8">
        {/* Cosmic Backdrop behind Mockup */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-cyan-600/20 rounded-full blur-[100px]" />
          <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-cyan-500/10 animate-spin-slow" />
        </div>

        {/* Holographic Browser Header */}
        <div className="relative z-10 flex items-center justify-between pb-4 mb-6 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500/80" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="ml-2 font-tech text-xs text-slate-500 hidden sm:inline">
              SECURE HOLOGRAPHIC BROWSER v4.2
            </span>
          </div>

          <div className="flex items-center gap-2 px-4 py-1 rounded-full bg-slate-900 border border-slate-800 font-tech text-xs text-cyan-300 max-w-md truncate">
            <Globe className="w-3 h-3 text-cyan-400 shrink-0" />
            <span className="truncate">
              {currentProject.url ? currentProject.url : `https://universe.fahim/projects/${currentProject.id}`}
            </span>
          </div>

          <span className="font-tech text-xs text-cyan-400 uppercase hidden md:inline">
            WORLD {currentProject.number}
          </span>
        </div>

        {/* Content Layout inside Mockup */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Details */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 font-tech text-xs tracking-wider text-cyan-300 uppercase mb-4">
                <span>{currentProject.category}</span>
                <span className="text-cyan-500">•</span>
                <span className="text-amber-300">{currentProject.planetTheme.badgeText}</span>
              </div>

              <h3 className="font-display font-black text-2xl sm:text-4xl text-white mb-4">
                {currentProject.name}
              </h3>

              <p className="font-sans text-slate-200 text-sm sm:text-base leading-relaxed mb-6">
                "{currentProject.detailedDescription}"
              </p>

              {/* Key Features */}
              <div className="space-y-2.5 mb-6">
                <span className="block font-tech text-xs tracking-widest text-slate-400 uppercase font-bold">
                  CORE FEATURES & CAPABILITIES
                </span>
                {currentProject.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs font-sans text-slate-300">
                    <div className="w-4 h-4 rounded-full bg-cyan-950 border border-cyan-500/40 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 text-cyan-400" />
                    </div>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Technologies */}
              <div className="mb-8">
                <span className="block font-tech text-xs tracking-widest text-slate-400 uppercase font-bold mb-2">
                  TECHNOLOGY STACK
                </span>
                <div className="flex flex-wrap gap-2">
                  {currentProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs font-tech text-cyan-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-800">
              <button
                onClick={() => {
                  playSciFiSound('open');
                  onSelectProject(currentProject);
                }}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-tech font-bold text-xs tracking-widest uppercase flex items-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.5)] cursor-pointer"
              >
                <span>ENTER THIS WORLD</span>
                <ArrowRight className="w-4 h-4 text-slate-950" />
              </button>

              {/* CRITICAL URL RULE */}
              {currentProject.url ? (
                <a
                  href={currentProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSciFiSound('click')}
                  className="px-6 py-3 rounded-xl glass-panel hover:bg-slate-800 text-cyan-300 font-tech font-bold text-xs tracking-widest uppercase border border-cyan-500/40 flex items-center gap-2 cursor-pointer"
                >
                  <span>VISIT LIVE SITE</span>
                  <ExternalLink className="w-4 h-4 text-cyan-400" />
                </a>
              ) : (
                <span className="px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 font-tech font-bold text-xs text-amber-400 tracking-widest uppercase">
                  PROJECT CONCEPT
                </span>
              )}
            </div>
          </div>

          {/* Right Visual Hologram Preview Card */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div 
              onClick={() => {
                playSciFiSound('open');
                onSelectProject(currentProject);
              }}
              className="relative w-full aspect-video rounded-2xl glass-panel border border-cyan-500/40 overflow-hidden bg-slate-950 shadow-2xl flex flex-col justify-between group cursor-pointer"
            >
              {/* Mini Browser Bar */}
              <div className="px-3 py-1.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between z-10">
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-rose-500/80" />
                  <span className="w-2 h-2 rounded-full bg-amber-500/80" />
                  <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
                </div>
                <span className="font-tech text-[10px] text-cyan-300 truncate max-w-[200px]">
                  {currentProject.name}
                </span>
                <span className="font-tech text-[10px] text-slate-500">
                  {currentProject.number}
                </span>
              </div>

              {/* Website Screenshot Image */}
              <div className="relative flex-1 overflow-hidden">
                <ProjectThumbnail
                  src={currentProject.image}
                  alt={`${currentProject.name} Screenshot`}
                  projectName={currentProject.name}
                  category={currentProject.category}
                  url={currentProject.url}
                  glowColor={currentProject.planetTheme.primaryColor}
                  className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                />

                {/* Gradient bottom overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent flex flex-col justify-end p-4 pointer-events-none z-10">
                  <span className="font-tech text-xs text-cyan-300 font-bold uppercase drop-shadow">
                    FAHIM AKHTAR DIGITAL WORLD // {currentProject.number}
                  </span>
                  <span className="font-sans text-[11px] text-slate-300 drop-shadow">
                    Click to launch full interactive world inspection
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
