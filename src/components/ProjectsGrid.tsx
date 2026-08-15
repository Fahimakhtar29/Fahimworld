import React, { useState } from 'react';
import { Project } from '../types';
import { PROJECTS } from '../data/projects';
import { ExternalLink, Sparkles, Filter, CheckCircle2, Eye, ShieldCheck, Tag, Globe } from 'lucide-react';
import { playSciFiSound } from './AudioAmbiance';
import { ProjectThumbnail } from './ProjectThumbnail';

interface ProjectsGridProps {
  onSelectProject: (project: Project) => void;
}

type FilterType = 
  | 'ALL WORLDS'
  | 'LIVE WEBSITES'
  | 'CONCEPTS'
  | 'BUSINESS'
  | 'E-COMMERCE'
  | 'FRAGRANCE'
  | 'TRAVEL'
  | 'SERVICES'
  | 'BRANDING';

export const ProjectsGrid: React.FC<ProjectsGridProps> = ({ onSelectProject }) => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('ALL WORLDS');

  const filterTabs: FilterType[] = [
    'ALL WORLDS',
    'LIVE WEBSITES',
    'CONCEPTS',
    'BUSINESS',
    'E-COMMERCE',
    'FRAGRANCE',
    'TRAVEL',
    'SERVICES',
    'BRANDING'
  ];

  const filteredProjects = PROJECTS.filter((project) => {
    if (activeFilter === 'ALL WORLDS') return true;
    if (activeFilter === 'LIVE WEBSITES') return project.type === 'live';
    if (activeFilter === 'CONCEPTS') return project.type === 'concept' || project.type === 'coming_soon';
    return project.filterCategory === activeFilter;
  });

  return (
    <section id="projects" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-panel border border-cyan-500/30 text-xs font-tech tracking-widest text-cyan-400 uppercase mb-4">
          <Filter className="w-3.5 h-3.5" />
          <span>SECTOR 04 // PROJECT ARCHIVE</span>
        </div>

        <h2 className="font-display font-black text-3xl sm:text-5xl tracking-tight text-white mb-4 uppercase">
          ALL <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 text-glow-cyan">WEBSITE PROJECTS</span>
        </h2>

        <p className="font-sans text-slate-300 text-base sm:text-lg">
          Explore every website, digital platform and brand experience built by Fahim Akhtar.
        </p>
      </div>

      {/* Futuristic Galaxy Filters */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
        {filterTabs.map((tab) => {
          const isActive = activeFilter === tab;
          return (
            <button
              key={tab}
              onClick={() => {
                playSciFiSound('click');
                setActiveFilter(tab);
              }}
              onMouseEnter={() => playSciFiSound('hover')}
              className={`px-4 py-2 rounded-full font-tech font-bold text-xs tracking-wider transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.5)] scale-105'
                  : 'glass-panel text-slate-400 hover:text-cyan-300 hover:border-cyan-500/30'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            onMouseEnter={() => playSciFiSound('hover')}
            className="rounded-2xl glass-panel border border-slate-800/90 hover:border-cyan-500/50 glass-panel-hover flex flex-col justify-between overflow-hidden group transition-all duration-300 shadow-xl"
          >
            {/* Website Preview Screenshot with Futuristic Browser Header */}
            <div>
              <div className="relative bg-slate-950/90 border-b border-slate-800/80 overflow-hidden">
                {/* Browser Top Window Bar */}
                <div className="px-4 py-2 bg-slate-900/90 border-b border-slate-800/70 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="text-[10px] font-tech text-cyan-400/80 truncate max-w-[180px] bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                    {project.url ? project.url.replace('https://', '') : `universe.fahim/${project.id}`}
                  </div>
                  <span className="font-tech text-[10px] font-bold text-slate-500">
                    {project.number}
                  </span>
                </div>

                {/* Screenshot Image Container with Hover Zoom & Action */}
                <div 
                  className="relative aspect-video bg-slate-950 overflow-hidden cursor-pointer group/img"
                  onClick={() => {
                    playSciFiSound('open');
                    onSelectProject(project);
                  }}
                >
                  <ProjectThumbnail
                    src={project.image}
                    alt={`${project.name} Screenshot`}
                    projectName={project.name}
                    category={project.category}
                    url={project.url}
                    glowColor={project.planetTheme.primaryColor}
                    className="w-full h-full group-hover/img:scale-105 transition-transform duration-500"
                  />

                  {/* Planet Theme Color Accent Line */}
                  <div 
                    className="absolute top-0 left-0 right-0 h-0.5 z-20" 
                    style={{ backgroundColor: project.planetTheme.primaryColor }} 
                  />

                  {/* Hover Overlay with Inspect / Live link shortcuts */}
                  <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-2 p-4 z-20">
                    <span className="px-3.5 py-1.5 rounded-full bg-cyan-500 text-slate-950 font-tech font-bold text-xs tracking-wider flex items-center gap-1 shadow-[0_0_15px_rgba(6,182,212,0.6)]">
                      <Eye className="w-3.5 h-3.5" />
                      <span>INSPECT WORLD</span>
                    </span>
                  </div>
                </div>

                {/* Card Title & Type Header */}
                <div className="p-5 pb-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-tech text-xs tracking-widest text-slate-500 font-bold uppercase">
                      WORLD // {project.number}
                    </span>

                    {/* TYPE BADGE (LIVE / CONCEPT / COMING SOON) */}
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-tech font-bold tracking-wider uppercase border ${
                        project.type === 'live'
                          ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40 shadow-[0_0_10px_rgba(16,185,129,0.2)]'
                          : project.type === 'coming_soon'
                          ? 'bg-purple-950/80 text-purple-300 border-purple-500/40 shadow-[0_0_10px_rgba(168,85,247,0.2)]'
                          : 'bg-amber-950/80 text-amber-300 border-amber-500/40 shadow-[0_0_10px_rgba(245,158,11,0.2)]'
                      }`}
                    >
                      {project.type === 'live'
                        ? 'LIVE WEBSITE'
                        : project.type === 'coming_soon'
                        ? 'COMING SOON'
                        : 'PROJECT CONCEPT'}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-white mb-1 group-hover:text-cyan-300 transition-colors">
                    {project.name}
                  </h3>

                  <p className="font-tech text-xs tracking-wider text-cyan-400 font-medium">
                    {project.category}
                  </p>
                </div>
              </div>

              {/* Description Body */}
              <div className="p-5 pt-3">
                <p className="font-sans text-slate-300 text-xs leading-relaxed mb-4 line-clamp-3">
                  "{project.description}"
                </p>

                {/* Key Features List */}
                <div className="space-y-1.5 mb-4">
                  <span className="block font-tech text-[10px] tracking-widest text-slate-500 uppercase font-bold">
                    WORLD HIGHLIGHTS
                  </span>
                  {project.features.slice(0, 3).map((feat, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs font-sans text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Technologies tags */}
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-[10px] font-tech text-slate-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="p-5 pt-0 border-t border-slate-800/80 mt-auto flex items-center justify-between gap-3">
              <button
                onClick={() => {
                  playSciFiSound('open');
                  onSelectProject(project);
                }}
                className="flex-1 py-2.5 rounded-xl glass-panel hover:bg-slate-800/80 text-cyan-300 font-tech font-bold text-xs tracking-wider border border-cyan-500/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-cyan-400" />
                <span>INSPECT DETAILS</span>
              </button>

              {/* CRITICAL URL RULE: Only render live link if project.url exists */}
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSciFiSound('click')}
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-tech font-bold text-xs tracking-wider flex items-center gap-1.5 shadow-[0_0_15px_rgba(6,182,212,0.4)] cursor-pointer shrink-0"
                >
                  <span>VISIT WEBSITE</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-950" />
                </a>
              ) : (
                <span className="px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 font-tech font-bold text-[10px] text-slate-400 tracking-wider shrink-0 uppercase">
                  {project.type === 'coming_soon' ? 'COMING SOON' : 'CONCEPT ONLY'}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
