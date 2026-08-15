import React, { useState, useEffect } from 'react';
import { Sparkles, Menu, X, Rocket, Terminal, MessageSquare } from 'lucide-react';
import { AudioAmbianceController, playSciFiSound } from './AudioAmbiance';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'hero', label: 'HOME' },
    { id: 'about', label: 'ABOUT' },
    { id: 'universe', label: 'MY UNIVERSE' },
    { id: 'projects', label: 'PROJECTS' },
    { id: 'creative', label: 'CREATIVE WORK' },
    { id: 'process', label: 'PROCESS' },
    { id: 'contact', label: 'CONTACT' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    playSciFiSound('click');
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#030712]/80 backdrop-blur-md border-b border-cyan-900/30 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.8)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand / Logo */}
        <button
          onClick={() => handleNavClick('hero')}
          className="flex items-center gap-3 group text-left cursor-pointer"
        >
          <div className="relative w-9 h-9 rounded-lg glass-panel flex items-center justify-center border border-cyan-500/30 group-hover:border-cyan-400 group-hover:box-glow-cyan transition-all">
            <Rocket className="w-4 h-4 text-cyan-400 group-hover:rotate-12 transition-transform duration-300" />
            <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          </div>
          <div>
            <span className="font-display font-bold text-sm sm:text-base tracking-wider text-slate-100 group-hover:text-cyan-300 transition-colors">
              FAHIM AKHTAR
            </span>
            <span className="block font-tech text-[10px] tracking-widest text-cyan-400/80 uppercase">
              DIGITAL UNIVERSE
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 glass-panel px-4 py-1.5 rounded-full border border-slate-800">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                onMouseEnter={() => playSciFiSound('hover')}
                className={`relative px-3.5 py-1.5 text-xs font-tech font-semibold tracking-wider transition-all duration-300 rounded-full cursor-pointer ${
                  isActive
                    ? 'text-cyan-300 bg-cyan-950/60 shadow-[0_0_12px_rgba(6,182,212,0.3)]'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-cyan-400 box-glow-cyan" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Action & Audio Toggle */}
        <div className="hidden sm:flex items-center gap-2.5">
          <AudioAmbianceController />

          {/* WhatsApp Direct Chat Button */}
          <a
            href="https://wa.me/918417985679?text=Hello%20Fahim,%20I%20have%20an%20inquiry%20regarding%20a%20website%20project."
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playSciFiSound('click')}
            title="Chat on WhatsApp (+91 8417985679)"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/50 text-emerald-300 font-tech font-bold text-xs tracking-wider transition-all shadow-[0_0_12px_rgba(16,185,129,0.3)] hover:shadow-[0_0_20px_rgba(16,185,129,0.6)] cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5 fill-emerald-400 text-emerald-400" />
            <span className="hidden md:inline">WHATSAPP</span>
          </a>

          <button
            onClick={() => handleNavClick('contact')}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-slate-950 font-tech font-bold text-xs tracking-wider transition-all shadow-[0_0_15px_rgba(6,182,212,0.4)] hover:shadow-[0_0_25px_rgba(6,182,212,0.7)] cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-slate-950 fill-slate-950" />
            <span>TRANSMIT</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex sm:hidden items-center gap-2">
          <a
            href="https://wa.me/918417985679?text=Hello%20Fahim,%20I%20have%20an%20inquiry%20regarding%20a%20website%20project."
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playSciFiSound('click')}
            className="p-2 rounded-lg glass-panel bg-emerald-950/60 text-emerald-400 border border-emerald-500/40"
            aria-label="WhatsApp Connect"
          >
            <MessageSquare className="w-4 h-4 fill-emerald-400" />
          </a>
          <AudioAmbianceController />
          <button
            onClick={() => {
              playSciFiSound('click');
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="p-2 rounded-lg glass-panel text-slate-300 hover:text-cyan-400 border border-slate-800 cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-cyan-400" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[60px] bg-[#030712]/95 backdrop-blur-xl border-b border-cyan-900/40 py-6 px-6 shadow-2xl animate-in slide-in-from-top duration-300">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-800">
              <span className="font-tech text-xs tracking-widest text-cyan-400 flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5" /> SYSTEM NAVIGATION
              </span>
              <span className="text-[10px] font-tech text-emerald-400">+91 8417985679</span>
            </div>

            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-left font-tech font-bold tracking-wider text-sm transition-all cursor-pointer ${
                    isActive
                      ? 'bg-cyan-950/60 text-cyan-300 border border-cyan-500/40 box-glow-cyan'
                      : 'text-slate-300 hover:bg-slate-900/80 hover:text-cyan-400'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-cyan-400 box-glow-cyan" />}
                </button>
              );
            })}

            <div className="pt-4 mt-2 border-t border-slate-800 space-y-2">
              <a
                href="https://wa.me/918417985679?text=Hello%20Fahim,%20I%20have%20an%20inquiry%20regarding%20a%20website%20project."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSciFiSound('click')}
                className="w-full py-3 rounded-xl bg-emerald-500 text-slate-950 font-tech font-bold text-sm tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(16,185,129,0.5)]"
              >
                <MessageSquare className="w-4 h-4 fill-slate-950" />
                CHAT ON WHATSAPP (+91 8417985679)
              </a>

              <button
                onClick={() => handleNavClick('contact')}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 text-slate-950 font-tech font-bold text-sm tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(6,182,212,0.5)]"
              >
                <Sparkles className="w-4 h-4 fill-slate-950" />
                TRANSMIT MESSAGE
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

