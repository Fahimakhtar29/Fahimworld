import React, { useState } from 'react';
import { Project } from '../types';
import { X, ExternalLink, Globe, CheckCircle2, Calculator, Wrench, Droplets, Sparkles, Send, ShieldCheck, ArrowRight, Layers } from 'lucide-react';
import { playSciFiSound } from './AudioAmbiance';
import { ProjectThumbnail } from './ProjectThumbnail';

interface InteractiveProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onContactWithSubject?: (subject: string) => void;
}

export const InteractiveProjectModal: React.FC<InteractiveProjectModalProps> = ({
  project,
  onClose,
  onContactWithSubject
}) => {
  if (!project) return null;

  // Car fare demo state
  const [kms, setKms] = useState<number>(120);
  const [carType, setCarType] = useState<'sedan' | 'suv' | 'luxury'>('sedan');

  // RO Purifier demo state
  const [tdsLevel, setTdsLevel] = useState<number>(450);
  const [serviceType, setServiceType] = useState<string>('Filter Replacement & Servicing');

  // Attar scent demo state
  const [selectedNoteCategory, setSelectedNoteCategory] = useState<'top' | 'heart' | 'base'>('top');

  // Leather customizer state
  const [leatherColor, setLeatherColor] = useState<'tan' | 'black' | 'burgundy'>('tan');
  const [embossingText, setEmbossingText] = useState<string>('F.A.');

  const ratePerKm = carType === 'sedan' ? 14 : carType === 'suv' ? 18 : 28;
  const estimatedFare = kms * ratePerKm;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl rounded-3xl glass-panel border border-cyan-500/40 bg-slate-950 shadow-2xl p-6 sm:p-10 my-8 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={() => {
            playSciFiSound('click');
            onClose();
          }}
          className="absolute top-6 right-6 p-2.5 rounded-2xl glass-panel text-slate-300 hover:text-white border border-slate-800 cursor-pointer"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Modal Header */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="font-tech text-xs tracking-widest text-cyan-400 font-bold uppercase">
            WORLD {project.number} // {project.category}
          </span>
          <span
            className={`px-3 py-0.5 rounded-full text-[10px] font-tech font-bold uppercase ${
              project.type === 'live'
                ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                : project.type === 'coming_soon'
                ? 'bg-purple-950 text-purple-300 border border-purple-500/40'
                : 'bg-amber-950 text-amber-300 border border-amber-500/40'
            }`}
          >
            {project.type === 'live'
              ? 'LIVE WEBSITE'
              : project.type === 'coming_soon'
              ? 'COMING SOON'
              : 'PROJECT CONCEPT'}
          </span>
        </div>

        <h2 className="font-display font-black text-2xl sm:text-4xl text-white mb-4">
          {project.name}
        </h2>

        {/* Real Website Preview Screenshot Mockup */}
        <div className="mb-8 rounded-2xl glass-panel border border-cyan-500/30 overflow-hidden bg-slate-950 shadow-2xl">
          <div className="px-4 py-2 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <div className="flex items-center gap-2 font-tech text-xs text-cyan-300">
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              <span>{project.url || `https://universe.fahim/worlds/${project.id}`}</span>
            </div>
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSciFiSound('click')}
                className="font-tech text-xs text-cyan-400 hover:text-white flex items-center gap-1 hover:underline"
              >
                <span>OPEN SITE</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
          <div className="relative aspect-video max-h-[340px] w-full bg-slate-950 overflow-hidden">
            <ProjectThumbnail
              src={project.image}
              alt={project.name}
              projectName={project.name}
              category={project.category}
              url={project.url}
              glowColor={project.planetTheme.primaryColor}
              className="w-full h-full"
            />
          </div>
        </div>

        <p className="font-sans text-slate-200 text-sm sm:text-base leading-relaxed mb-8">
          {project.detailedDescription}
        </p>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Left Column: Features & Tech */}
          <div className="space-y-6">
            <div>
              <h4 className="font-tech text-xs tracking-widest text-cyan-400 font-bold uppercase mb-3">
                KEY FEATURES & SYSTEM ARCHITECTURE
              </h4>
              <ul className="space-y-2">
                {project.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs font-sans text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-tech text-xs tracking-widest text-cyan-400 font-bold uppercase mb-3">
                TECHNOLOGY & FRAMEWORKS
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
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

          {/* Right Column: INTERACTIVE DEMO ENGINE */}
          <div className="glass-panel rounded-2xl p-6 border border-cyan-500/30 bg-slate-950/80 box-glow-cyan">
            <div className="flex items-center gap-2 pb-3 mb-4 border-b border-slate-800 font-tech text-xs text-cyan-400 font-bold uppercase">
              <Sparkles className="w-4 h-4 fill-cyan-400" />
              <span>INTERACTIVE CONCEPT DEMO</span>
            </div>

            {/* DEMO 1: CAR FARE CALCULATOR */}
            {project.interactiveDemoType === 'car_fare' && (
              <div className="space-y-4">
                <p className="font-sans text-xs text-slate-300">
                  Test the live route distance & fare calculation engine concept:
                </p>

                <div>
                  <label className="block font-tech text-[11px] text-slate-400 mb-1">
                    ESTIMATED ROUTE DISTANCE: <span className="text-cyan-300 font-bold">{kms} KM</span>
                  </label>
                  <input
                    type="range"
                    min="10"
                    max="500"
                    value={kms}
                    onChange={(e) => setKms(Number(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block font-tech text-[11px] text-slate-400 mb-1">
                    VEHICLE CLASS
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['sedan', 'suv', 'luxury'] as const).map((vt) => (
                      <button
                        key={vt}
                        onClick={() => setCarType(vt)}
                        className={`py-1.5 rounded-lg font-tech text-xs font-bold uppercase transition-all cursor-pointer ${
                          carType === vt
                            ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/50'
                            : 'bg-slate-900 text-slate-400 border border-slate-800'
                        }`}
                      >
                        {vt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="block font-tech text-[10px] text-slate-500">ESTIMATED FARE</span>
                    <span className="font-display font-bold text-xl text-cyan-400">
                      ₹{estimatedFare}
                    </span>
                  </div>
                  <span className="font-tech text-xs text-slate-400">
                    (@ ₹{ratePerKm}/KM)
                  </span>
                </div>
              </div>
            )}

            {/* DEMO 2: RO PURIFIER DIAGNOSTIC */}
            {project.interactiveDemoType === 'ro_booking' && (
              <div className="space-y-4">
                <p className="font-sans text-xs text-slate-300">
                  Water quality diagnostic & service booking concept:
                </p>

                <div>
                  <label className="block font-tech text-[11px] text-slate-400 mb-1">
                    WATER TDS LEVEL: <span className="text-cyan-300 font-bold">{tdsLevel} PPM</span>
                  </label>
                  <input
                    type="range"
                    min="50"
                    max="1200"
                    value={tdsLevel}
                    onChange={(e) => setTdsLevel(Number(e.target.value))}
                    className="w-full accent-blue-400 cursor-pointer"
                  />
                </div>

                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs">
                  <span className="font-tech text-slate-400 block mb-0.5">PURIFIER DIAGNOSTIC:</span>
                  {tdsLevel > 300 ? (
                    <span className="text-amber-400 font-bold">
                      HIGH MINERAL TDS — RO + UV + UF Filtration Recommended
                    </span>
                  ) : (
                    <span className="text-emerald-400 font-bold">
                      MODERATE TDS — Standard RO Filter Maintenance
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* DEMO 3: ATTAR SCENT PYRAMID */}
            {project.interactiveDemoType === 'attar_notes' && (
              <div className="space-y-4">
                <p className="font-sans text-xs text-slate-300">
                  Interactive fragrance olfactory pyramid explorer:
                </p>

                <div className="grid grid-cols-3 gap-2">
                  {(['top', 'heart', 'base'] as const).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedNoteCategory(cat)}
                      className={`py-1.5 rounded-lg font-tech text-xs font-bold uppercase cursor-pointer ${
                        selectedNoteCategory === cat
                          ? 'bg-purple-950 text-purple-300 border border-purple-500/50'
                          : 'bg-slate-900 text-slate-400 border border-slate-800'
                      }`}
                    >
                      {cat} NOTES
                    </button>
                  ))}
                </div>

                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs">
                  {selectedNoteCategory === 'top' && (
                    <p className="text-purple-300">
                      <strong>TOP NOTES:</strong> Saffron, Damask Rose, Bergamot (First 15-30 Mins)
                    </p>
                  )}
                  {selectedNoteCategory === 'heart' && (
                    <p className="text-purple-300">
                      <strong>HEART NOTES:</strong> Cambodian Oud, White Musk, Jasmine Accord (2-4 Hours)
                    </p>
                  )}
                  {selectedNoteCategory === 'base' && (
                    <p className="text-purple-300">
                      <strong>BASE NOTES:</strong> Aged Amber, Royal Sandalwood, Animalic Velvet (12+ Hours)
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* DEMO 4: LEATHER CUSTOMIZER */}
            {project.interactiveDemoType === 'leather_customizer' && (
              <div className="space-y-4">
                <p className="font-sans text-xs text-slate-300">
                  Custom bespoke leather accessory initial embossing preview:
                </p>

                <div>
                  <label className="block font-tech text-[11px] text-slate-400 mb-1">
                    CUSTOM MONOGRAM INITIALS
                  </label>
                  <input
                    type="text"
                    maxLength={4}
                    value={embossingText}
                    onChange={(e) => setEmbossingText(e.target.value.toUpperCase())}
                    className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-tech text-amber-300 uppercase"
                  />
                </div>

                <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-500/40 text-center">
                  <span className="font-tech text-[10px] text-amber-400 block tracking-widest">
                    EMBOSSED EMBLEM
                  </span>
                  <span className="font-display font-black text-2xl text-amber-300 tracking-widest">
                    [{embossingText || 'F.A.'}]
                  </span>
                </div>
              </div>
            )}

            {/* DEFAULT FALLBACK DEMO */}
            {!project.interactiveDemoType && (
              <div className="text-center py-6 text-slate-400 text-xs font-sans">
                Full-featured responsive digital platform architecture.
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-800">
          {/* CRITICAL URL RULE: Only render Live URL if it actually exists */}
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playSciFiSound('click')}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-tech font-bold text-xs tracking-widest uppercase flex items-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.5)] cursor-pointer"
            >
              <span>OPEN LIVE WEBSITE</span>
              <ExternalLink className="w-4 h-4 text-slate-950" />
            </a>
          ) : (
            <div className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 font-tech font-bold text-xs text-amber-400 tracking-widest uppercase">
              {project.type === 'coming_soon' ? 'PROJECT COMING SOON' : 'PROJECT CONCEPT'}
            </div>
          )}

          <button
            onClick={() => {
              playSciFiSound('click');
              if (onContactWithSubject) {
                onContactWithSubject(`Inquiry regarding ${project.name}`);
              }
              onClose();
            }}
            className="px-6 py-3 rounded-xl glass-panel hover:bg-slate-800 text-cyan-300 font-tech font-bold text-xs tracking-widest uppercase border border-cyan-500/40 flex items-center gap-2 cursor-pointer"
          >
            <span>INQUIRE ABOUT THIS WORLD</span>
            <Send className="w-3.5 h-3.5 text-cyan-400" />
          </button>
        </div>
      </div>
    </div>
  );
};
