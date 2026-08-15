import React from 'react';
import { Palette, Code2, Sparkles, Orbit, ShieldCheck, Cpu } from 'lucide-react';
import { playSciFiSound } from './AudioAmbiance';

export const AboutSection: React.FC = () => {
  const cosmicCards = [
    {
      title: "CREATIVE DESIGN",
      subtitle: "VISUAL IDENTITY & LAYOUT",
      description: "Beautiful visual interfaces and modern layouts.",
      details: "Crafting bespoke design languages, balanced typography, luxury aesthetic palettes, and intuitive user interfaces.",
      icon: Palette,
      color: "from-purple-500/20 to-indigo-500/10",
      borderColor: "border-purple-500/40",
      iconColor: "text-purple-400",
      glow: "box-glow-purple"
    },
    {
      title: "DIGITAL DEVELOPMENT",
      subtitle: "RESPONSIVE ARCHITECTURE",
      description: "Responsive and functional web experiences.",
      details: "Engineering fluid web applications with ultra-fast page speeds, React/TypeScript code standards, and seamless cross-device adaptability.",
      icon: Code2,
      color: "from-cyan-500/20 to-blue-500/10",
      borderColor: "border-cyan-500/40",
      iconColor: "text-cyan-400",
      glow: "box-glow-cyan"
    },
    {
      title: "IMAGINATION",
      subtitle: "CONCEPTUAL WORLDS",
      description: "Turning ideas into unique digital concepts.",
      details: "Transforming abstract brand visions into tangible interactive digital worlds, bespoke e-commerce experiences, and creative platforms.",
      icon: Sparkles,
      color: "from-amber-500/20 to-yellow-500/10",
      borderColor: "border-amber-500/40",
      iconColor: "text-amber-400",
      glow: "box-glow-gold"
    }
  ];

  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Background Orbital Glow Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-cyan-900/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-panel border border-cyan-500/30 text-xs font-tech tracking-widest text-cyan-400 uppercase mb-4">
          <Orbit className="w-3.5 h-3.5" />
          <span>SECTOR 02 // CREATOR PROFILE</span>
        </div>

        <h2 className="font-display font-black text-3xl sm:text-5xl tracking-tight text-white mb-6 uppercase">
          THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 text-glow-cyan">CREATOR</span>
        </h2>

        <p className="text-slate-300 font-sans text-base sm:text-lg leading-relaxed text-balance">
          "I create modern websites, digital experiences and creative online concepts. Each project is treated as its own digital world, with its own visual identity, purpose and experience."
        </p>
      </div>

      {/* 3 Cosmic Floating Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
        {cosmicCards.map((card, idx) => {
          const IconComp = card.icon;
          return (
            <div
              key={card.title}
              onMouseEnter={() => playSciFiSound('hover')}
              className={`relative rounded-2xl glass-panel p-8 border ${card.borderColor} bg-gradient-to-b ${card.color} glass-panel-hover flex flex-col justify-between group transition-all duration-500 hover:-translate-y-2`}
            >
              {/* Card Holographic Badge */}
              <div className="flex items-center justify-between mb-6">
                <div className={`w-12 h-12 rounded-xl glass-panel flex items-center justify-center border ${card.borderColor} ${card.glow}`}>
                  <IconComp className={`w-6 h-6 ${card.iconColor} group-hover:scale-110 transition-transform`} />
                </div>
                <span className="font-tech text-xs tracking-widest text-slate-500 uppercase">
                  0{idx + 1} // CREATOR PILLAR
                </span>
              </div>

              <div>
                <h3 className="font-display font-bold text-xl text-white mb-1 tracking-wide group-hover:text-cyan-300 transition-colors">
                  {card.title}
                </h3>
                <span className="block font-tech text-xs tracking-widest text-cyan-400/80 mb-4 uppercase">
                  {card.subtitle}
                </span>

                <p className="font-sans font-medium text-slate-200 text-sm mb-3">
                  {card.description}
                </p>

                <p className="font-sans text-slate-400 text-xs leading-relaxed">
                  {card.details}
                </p>
              </div>

              {/* Bottom Orbital Accent Line */}
              <div className="mt-8 pt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-tech text-slate-500">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                  FAHIM AKHTAR BRAND
                </span>
                <span className="text-cyan-400/80">VERIFIED</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Focus & Scope Guarantee Callout */}
      <div className="mt-16 glass-panel rounded-2xl p-6 sm:p-8 border border-cyan-500/20 bg-slate-950/60 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center border border-cyan-500/30 shrink-0">
            <Cpu className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h4 className="font-display font-bold text-slate-100 text-base mb-1">
              DIGITAL CRAFT & ARTISTIC VISION
            </h4>
            <p className="font-sans text-slate-400 text-sm max-w-2xl">
              Dedicated exclusively to crafting digital products, web experiences, brand identities, and modern user interface concepts.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 font-tech text-xs tracking-wider">
            WEB DESIGN • UI/UX • CREATIVE BRANDING
          </span>
        </div>
      </div>
    </section>
  );
};
