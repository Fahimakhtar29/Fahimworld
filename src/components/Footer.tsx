import React from 'react';
import { Rocket, ArrowUp, MessageSquare, Phone, Mail, Globe } from 'lucide-react';
import { playSciFiSound } from './AudioAmbiance';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    playSciFiSound('click');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const links = [
    { id: 'hero', label: 'HOME' },
    { id: 'about', label: 'ABOUT' },
    { id: 'universe', label: 'MY UNIVERSE' },
    { id: 'projects', label: 'PROJECTS' },
    { id: 'creative', label: 'CREATIVE WORK' },
    { id: 'process', label: 'PROCESS' },
    { id: 'contact', label: 'CONTACT' }
  ];

  const phoneNumber = '+918417985679';
  const displayPhone = '+91 8417985679';
  const emailAddress = 'fahim.ahmad29@gmail.com';

  return (
    <footer className="relative z-10 border-t border-slate-900 bg-[#030712] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Brand */}
        <div className="flex items-center gap-3 text-left">
          <div className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center border border-cyan-500/30">
            <Rocket className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <span className="font-display font-bold text-base tracking-wider text-slate-100 block">
              FAHIM AKHTAR
            </span>
            <span className="font-tech text-xs tracking-widest text-cyan-400/80 uppercase">
              DIGITAL UNIVERSE
            </span>
          </div>
        </div>

        {/* Quick Nav Links */}
        <div className="flex flex-wrap justify-center gap-4 text-xs font-tech font-semibold tracking-wider text-slate-400">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => {
                playSciFiSound('click');
                onNavigate(l.id);
              }}
              className="hover:text-cyan-300 transition-colors cursor-pointer"
            >
              {l.label}
            </button>
          ))}
        </div>

        {/* Return to Orbit Scroll to Top */}
        <button
          onClick={scrollToTop}
          onMouseEnter={() => playSciFiSound('hover')}
          className="flex items-center gap-2 px-4 py-2 rounded-full glass-panel hover:bg-slate-800 text-cyan-300 font-tech font-bold text-xs tracking-widest border border-cyan-500/30 transition-all cursor-pointer box-glow-cyan"
        >
          <span>RETURN TO ORBIT</span>
          <ArrowUp className="w-3.5 h-3.5 text-cyan-400" />
        </button>
      </div>

      {/* Direct Contact Bar in Footer */}
      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-slate-900 flex flex-wrap items-center justify-between gap-4 font-tech text-xs">
        <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-slate-400">
          <a
            href={`https://wa.me/918417985679?text=Hello%20Fahim,%20I%20have%20an%20inquiry.`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playSciFiSound('click')}
            className="flex items-center gap-2 hover:text-emerald-400 transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-emerald-400 fill-emerald-400" />
            <span>WhatsApp: {displayPhone}</span>
          </a>

          <a
            href={`tel:${phoneNumber}`}
            className="flex items-center gap-2 hover:text-cyan-300 transition-colors"
          >
            <Phone className="w-4 h-4 text-cyan-400" />
            <span>Call: {displayPhone}</span>
          </a>

          <a
            href={`mailto:${emailAddress}`}
            className="flex items-center gap-2 hover:text-sky-300 transition-colors"
          >
            <Mail className="w-4 h-4 text-sky-400" />
            <span>{emailAddress}</span>
          </a>
        </div>

        <div className="flex items-center gap-2 text-cyan-400/80">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          <span>AVAILABLE FOR NEW PROJECTS</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-6 pt-4 border-t border-slate-900/80 flex flex-col sm:flex-row items-center justify-between text-[11px] font-tech text-slate-500 gap-4">
        <span>
          FAHIM AKHTAR © DIGITAL UNIVERSE • ALL RIGHTS RESERVED
        </span>

        <span className="flex items-center gap-2 text-cyan-400/80">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          SYSTEM OPERATIONAL // SECTOR 09
        </span>
      </div>
    </footer>
  );
};

