import React, { useState } from 'react';
import { GalleryItem } from '../types';
import { GALLERY_ITEMS } from '../data/projects';
import { Telescope, ZoomIn, ZoomOut, ChevronLeft, ChevronRight, X, ExternalLink, Image as ImageIcon } from 'lucide-react';
import { playSciFiSound } from './AudioAmbiance';
import { ProjectThumbnail } from './ProjectThumbnail';

export const ObservatorySection: React.FC = () => {
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('ALL');

  const categories = ['ALL', 'School Website', 'Attar & Perfume Website', 'Luxury Leather Brand Website', 'Car Booking & Travel Website', 'RO Water Purifier Business Website', 'Luxury Attar / Fragrance Brand'];

  const filteredItems = GALLERY_ITEMS.filter(
    (item) => activeCategoryFilter === 'ALL' || item.category === activeCategoryFilter
  );

  const currentIndex = selectedGalleryItem
    ? filteredItems.findIndex((item) => item.id === selectedGalleryItem.id)
    : -1;

  const handlePrev = () => {
    playSciFiSound('click');
    if (currentIndex > 0) {
      setSelectedGalleryItem(filteredItems[currentIndex - 1]);
      setZoomLevel(1);
    } else {
      setSelectedGalleryItem(filteredItems[filteredItems.length - 1]);
      setZoomLevel(1);
    }
  };

  const handleNext = () => {
    playSciFiSound('click');
    if (currentIndex < filteredItems.length - 1) {
      setSelectedGalleryItem(filteredItems[currentIndex + 1]);
      setZoomLevel(1);
    } else {
      setSelectedGalleryItem(filteredItems[0]);
      setZoomLevel(1);
    }
  };

  return (
    <section id="observatory" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-panel border border-cyan-500/30 text-xs font-tech tracking-widest text-cyan-400 uppercase mb-4">
          <Telescope className="w-3.5 h-3.5 text-cyan-400" />
          <span>SECTOR 06 // VISUAL GALLERY</span>
        </div>

        <h2 className="font-display font-black text-3xl sm:text-5xl tracking-tight text-white mb-4 uppercase">
          DEEP SPACE <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 text-glow-cyan">OBSERVATORY</span>
        </h2>

        <p className="font-sans text-slate-300 text-base sm:text-lg">
          Cinematic screenshot captures and visual telemetry from Fahim Akhtar's web creations.
        </p>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                playSciFiSound('click');
                setActiveCategoryFilter(cat);
              }}
              onMouseEnter={() => playSciFiSound('hover')}
              className={`px-3 py-1.5 rounded-full font-tech font-bold text-xs tracking-wider transition-all cursor-pointer ${
                activeCategoryFilter === cat
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/60 box-glow-cyan'
                  : 'glass-panel text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Cinematic Screenshot Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            onClick={() => {
              playSciFiSound('open');
              setSelectedGalleryItem(item);
              setZoomLevel(1);
            }}
            onMouseEnter={() => playSciFiSound('hover')}
            className="group relative rounded-2xl glass-panel border border-slate-800 hover:border-cyan-500/50 overflow-hidden cursor-pointer transition-all duration-300 glass-panel-hover flex flex-col justify-between shadow-xl"
          >
            {/* Visual Frame / Screenshot Render */}
            <div className="relative aspect-video bg-slate-950 overflow-hidden flex items-center justify-center">
              <ProjectThumbnail
                src={item.image}
                alt={item.title}
                projectName={item.projectName}
                category={item.category}
                url={item.path.startsWith('http') ? item.path : `https://${item.path}`}
                className="w-full h-full group-hover:scale-105 transition-transform duration-500"
              />

              {/* Top path indicator */}
              <div className="absolute top-2 left-2 right-2 flex items-center justify-between px-2.5 py-1 rounded bg-slate-950/80 backdrop-blur-xs border border-slate-800 text-[10px] font-tech text-cyan-300 z-10">
                <span className="truncate max-w-[200px]">{item.path}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              </div>

              {/* Hover overlay button */}
              <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 z-10">
                <div className="px-4 py-2 rounded-full bg-cyan-500 text-slate-950 font-tech font-bold text-xs tracking-wider flex items-center gap-1.5 shadow-[0_0_15px_rgba(6,182,212,0.6)]">
                  <ZoomIn className="w-4 h-4" />
                  <span>VIEW FULLSCREEN</span>
                </div>
              </div>
            </div>

            {/* Bottom Card Footer */}
            <div className="p-4 bg-slate-950/90 border-t border-slate-800/80 flex items-center justify-between">
              <div>
                <span className="block font-tech text-[10px] tracking-widest text-cyan-400 font-bold uppercase">
                  {item.category}
                </span>
                <h4 className="font-display font-bold text-sm text-white">
                  {item.projectName}
                </h4>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
            </div>
          </div>
        ))}
      </div>

      {/* FULLSCREEN LIGHTBOX VIEWER */}
      {selectedGalleryItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-2xl flex flex-col items-center justify-between p-4 sm:p-8 animate-in fade-in duration-300">
          {/* Top Bar Controls */}
          <div className="w-full max-w-6xl flex items-center justify-between pb-4 border-b border-slate-800">
            <div>
              <span className="font-tech text-xs tracking-widest text-cyan-400 font-bold uppercase">
                DEEP SPACE OBSERVATORY LIGHTBOX
              </span>
              <h3 className="font-display font-bold text-lg text-white">
                {selectedGalleryItem.projectName} — {selectedGalleryItem.title}
              </h3>
            </div>

            <div className="flex items-center gap-3">
              {/* Direct Link to Live Website */}
              <a
                href={selectedGalleryItem.path.startsWith('http') ? selectedGalleryItem.path : `https://${selectedGalleryItem.path}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSciFiSound('click')}
                className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-tech font-bold text-xs tracking-wider uppercase shadow-[0_0_15px_rgba(6,182,212,0.4)]"
              >
                <span>OPEN LIVE WEBSITE</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-950" />
              </a>

              {/* Zoom controls */}
              <div className="flex items-center gap-1 glass-panel px-2 py-1 rounded-lg border border-slate-800">
                <button
                  onClick={() => setZoomLevel((z) => Math.max(0.8, z - 0.2))}
                  className="p-1.5 hover:text-cyan-400 text-slate-300 cursor-pointer"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="font-tech text-xs text-cyan-300 px-2">
                  {Math.round(zoomLevel * 100)}%
                </span>
                <button
                  onClick={() => setZoomLevel((z) => Math.min(2.5, z + 0.2))}
                  className="p-1.5 hover:text-cyan-400 text-slate-300 cursor-pointer"
                  title="Zoom In"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>

              {/* Close Button */}
              <button
                onClick={() => {
                  playSciFiSound('click');
                  setSelectedGalleryItem(null);
                }}
                className="p-2 rounded-xl glass-panel hover:bg-slate-800 text-slate-300 hover:text-cyan-400 border border-slate-800 cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Main Screenshot Canvas Container */}
          <div className="relative flex-1 w-full max-w-6xl flex items-center justify-center my-6 overflow-hidden">
            {/* Prev Button */}
            <button
              onClick={handlePrev}
              className="absolute left-2 z-20 p-3 rounded-full glass-panel border border-cyan-500/30 text-cyan-300 hover:text-white hover:bg-slate-800/80 cursor-pointer shadow-xl"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Screenshot Frame Display */}
            <div
              className="transition-transform duration-300 w-full max-w-4xl rounded-2xl glass-panel border border-cyan-500/30 overflow-hidden bg-slate-950 shadow-2xl flex flex-col items-center justify-center"
              style={{ transform: `scale(${zoomLevel})` }}
            >
              <ProjectThumbnail
                src={selectedGalleryItem.image}
                alt={selectedGalleryItem.title}
                projectName={selectedGalleryItem.projectName}
                category={selectedGalleryItem.category}
                url={selectedGalleryItem.path.startsWith('http') ? selectedGalleryItem.path : `https://${selectedGalleryItem.path}`}
                aspectRatioClass="aspect-video"
                className="w-full max-h-[65vh] object-contain rounded-xl"
              />
            </div>

            {/* Next Button */}
            <button
              onClick={handleNext}
              className="absolute right-2 z-20 p-3 rounded-full glass-panel border border-cyan-500/30 text-cyan-300 hover:text-white hover:bg-slate-800/80 cursor-pointer shadow-xl"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Bottom Info Bar */}
          <div className="w-full max-w-6xl pt-4 border-t border-slate-800 flex items-center justify-between font-tech text-xs text-slate-400">
            <span>
              IMAGE {currentIndex + 1} OF {filteredItems.length}
            </span>
            <a
              href={selectedGalleryItem.path.startsWith('http') ? selectedGalleryItem.path : `https://${selectedGalleryItem.path}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 font-bold hover:underline flex items-center gap-1"
            >
              <span>{selectedGalleryItem.path}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      )}
    </section>
  );
};
