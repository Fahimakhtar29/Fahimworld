import React, { useState } from 'react';
import { Project } from '../types';
import { PROJECTS } from '../data/projects';
import { Orbit, Sparkles, ExternalLink, Globe, LayoutGrid, Eye, ArrowRight, ShieldAlert } from 'lucide-react';
import { playSciFiSound } from './AudioAmbiance';

interface GalaxyUniverseSectionProps {
  onSelectProject: (project: Project) => void;
}

export const GalaxyUniverseSection: React.FC<GalaxyUniverseSectionProps> = ({ onSelectProject }) => {
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const [viewMode, setViewMode] = useState<'solar' | 'orbit_grid'>('solar');

  return (
    <section id="universe" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 overflow-hidden">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-panel border border-cyan-500/30 text-xs font-tech tracking-widest text-cyan-400 uppercase mb-4">
          <Orbit className="w-3.5 h-3.5 animate-spin-slow" />
          <span>SECTOR 03 // DIGITAL UNIVERSE</span>
        </div>

        <h2 className="font-display font-black text-3xl sm:text-5xl tracking-tight text-white mb-4 uppercase">
          MY DIGITAL <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 text-glow-cyan">UNIVERSE</span>
        </h2>

        <p className="font-sans text-slate-300 text-base sm:text-lg mb-8">
          Explore every website and digital project I've created.
        </p>

        {/* View Mode Toggle */}
        <div className="inline-flex items-center gap-2 p-1 rounded-full glass-panel border border-slate-800">
          <button
            onClick={() => {
              playSciFiSound('click');
              setViewMode('solar');
            }}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-full font-tech font-bold text-xs tracking-wider transition-all cursor-pointer ${
              viewMode === 'solar'
                ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40 box-glow-cyan'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Orbit className="w-3.5 h-3.5" />
            <span>SOLAR ORBIT VIEW</span>
          </button>

          <button
            onClick={() => {
              playSciFiSound('click');
              setViewMode('orbit_grid');
            }}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-full font-tech font-bold text-xs tracking-wider transition-all cursor-pointer ${
              viewMode === 'orbit_grid'
                ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40 box-glow-cyan'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>ORBITAL GRID VIEW</span>
          </button>
        </div>
      </div>

      {/* SOLAR ORBIT VISUALIZER MODE */}
      {viewMode === 'solar' ? (
        <div className="relative w-full min-h-[560px] md:min-h-[640px] rounded-3xl glass-panel border border-cyan-500/20 bg-slate-950/80 p-4 sm:p-8 flex items-center justify-center overflow-hidden my-8">
          {/* Central Star - FAHIM AKHTAR DIGITAL CORE */}
          <div className="absolute z-20 w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-500 box-glow-cyan flex flex-col items-center justify-center text-center p-2 border border-white/40 shadow-[0_0_80px_rgba(6,182,212,0.6)] cursor-pointer group hover:scale-110 transition-transform">
            <span className="font-display text-[10px] sm:text-xs font-black text-slate-950 leading-tight">
              FAHIM AKHTAR
            </span>
            <span className="font-tech text-[8px] tracking-widest text-slate-900 font-bold uppercase">
              CORE SUN
            </span>
          </div>

          {/* Interactive Concentric Orbital Rings */}
          <div className="relative w-full h-full max-w-[850px] max-h-[550px] flex items-center justify-center">
            {PROJECTS.map((project, index) => {
              const angle = (index / PROJECTS.length) * (2 * Math.PI);
              const radiusX = 140 + index * 32;
              const radiusY = 90 + index * 20;

              const isHovered = hoveredProject?.id === project.id;

              return (
                <div
                  key={project.id}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                >
                  {/* Elliptical Orbit Ring Line */}
                  <div
                    className={`absolute rounded-full border transition-colors duration-300 ${
                      isHovered
                        ? 'border-cyan-400/80 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                        : 'border-slate-800/80'
                    }`}
                    style={{
                      width: `${radiusX * 2}px`,
                      height: `${radiusY * 2}px`,
                    }}
                  />

                  {/* Orbiting Planet Node */}
                  <div
                    onClick={() => {
                      playSciFiSound('open');
                      onSelectProject(project);
                    }}
                    onMouseEnter={() => {
                      playSciFiSound('hover');
                      setHoveredProject(project);
                    }}
                    onMouseLeave={() => setHoveredProject(null)}
                    className="absolute pointer-events-auto cursor-pointer group transition-transform duration-300"
                    style={{
                      transform: `translate(${Math.cos(angle) * radiusX}px, ${
                        Math.sin(angle) * radiusY
                      }px)`,
                    }}
                  >
                    {/* Planet sphere */}
                    <div
                      className={`relative w-8 h-8 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-display font-bold text-xs text-white transition-all duration-300 ${
                        isHovered ? 'scale-125 z-30' : 'hover:scale-110'
                      }`}
                      style={{
                        backgroundColor: project.planetTheme.primaryColor,
                        boxShadow: isHovered
                          ? `0 0 30px ${project.planetTheme.primaryColor}`
                          : `0 0 12px ${project.planetTheme.primaryColor}`,
                      }}
                    >
                      <span className="text-slate-950 font-black text-[10px] sm:text-xs">
                        {project.number}
                      </span>

                      {/* Orbit Ring visual around planet */}
                      <div className="absolute -inset-1 rounded-full border border-white/30 animate-spin-slow pointer-events-none" />
                    </div>

                    {/* Quick Planet Label */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 px-2 py-0.5 rounded bg-slate-950/90 border border-slate-800 text-[10px] font-tech font-bold tracking-wider text-slate-200 whitespace-nowrap opacity-80 group-hover:opacity-100 transition-opacity">
                      {project.name.split(' ')[0]}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Hover Holographic Information Panel */}
          {hoveredProject && (
            <div className="absolute bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-96 glass-panel rounded-2xl p-5 border border-cyan-500/40 bg-slate-950/90 shadow-2xl z-40 animate-in fade-in slide-in-from-bottom-2 duration-200">
              <div className="flex items-center justify-between mb-2">
                <span className="font-tech text-xs tracking-widest text-cyan-400 font-bold uppercase flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5" />
                  PLANET WORLD {hoveredProject.number}
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-tech font-bold uppercase ${
                    hoveredProject.type === 'live'
                      ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                      : 'bg-amber-950 text-amber-300 border border-amber-500/40'
                  }`}
                >
                  {hoveredProject.type === 'live' ? 'LIVE WEBSITE' : 'PROJECT CONCEPT'}
                </span>
              </div>

              <h3 className="font-display font-bold text-lg text-white mb-1">
                {hoveredProject.name}
              </h3>
              <p className="font-tech text-xs text-cyan-300 mb-3">
                {hoveredProject.category}
              </p>

              <p className="font-sans text-xs text-slate-300 line-clamp-2 mb-4">
                {hoveredProject.description}
              </p>

              <button
                onClick={() => {
                  playSciFiSound('open');
                  onSelectProject(hoveredProject);
                }}
                className="w-full py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-slate-950 font-tech font-bold text-xs tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.4)]"
              >
                <span>OPEN DIGITAL WORLD DETAILS</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Prompt guide */}
          <div className="absolute top-4 left-4 font-tech text-[11px] text-slate-400 flex items-center gap-2 pointer-events-none">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>HOVER ANY PLANET TO INSPECT • CLICK TO EXPLORE WORLD</span>
          </div>
        </div>
      ) : (
        /* ORBITAL GRID VIEW MODE */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 my-8">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              onClick={() => {
                playSciFiSound('open');
                onSelectProject(project);
              }}
              onMouseEnter={() => playSciFiSound('hover')}
              className="glass-panel rounded-2xl p-6 border border-slate-800 hover:border-cyan-500/50 glass-panel-hover group cursor-pointer transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center font-display font-black text-slate-950 text-sm shadow-md"
                    style={{ backgroundColor: project.planetTheme.primaryColor }}
                  >
                    {project.number}
                  </div>

                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-tech font-bold uppercase tracking-wider ${
                      project.type === 'live'
                        ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/40'
                        : project.type === 'coming_soon'
                        ? 'bg-purple-950/80 text-purple-300 border border-purple-500/40'
                        : 'bg-amber-950/80 text-amber-300 border border-amber-500/40'
                    }`}
                  >
                    {project.type === 'live'
                      ? 'LIVE WEBSITE'
                      : project.type === 'coming_soon'
                      ? 'COMING SOON'
                      : 'PROJECT CONCEPT'}
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg text-white mb-1 group-hover:text-cyan-300 transition-colors">
                  {project.name}
                </h3>
                <span className="block font-tech text-xs tracking-wider text-cyan-400 mb-3">
                  {project.category}
                </span>

                <p className="font-sans text-slate-300 text-xs leading-relaxed line-clamp-3 mb-4">
                  {project.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <span className="font-tech text-xs text-slate-500 flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5 text-cyan-400" />
                  INSPECT WORLD
                </span>
                <span className="font-tech text-xs font-bold text-cyan-400 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  EXPLORE <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
