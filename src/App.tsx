import React, { useState, useEffect } from 'react';
import { StarfieldCanvas } from './components/StarfieldCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { GalaxyUniverseSection } from './components/GalaxyUniverseSection';
import { ProjectsGrid } from './components/ProjectsGrid';
import { ObservatorySection } from './components/ObservatorySection';
import { FeaturedWorldSection } from './components/FeaturedWorldSection';
import { CreativeWorkSection } from './components/CreativeWorkSection';
import { WhatICreateSection } from './components/WhatICreateSection';
import { MissionControlSection } from './components/MissionControlSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { InteractiveProjectModal } from './components/InteractiveProjectModal';
import { Project } from './types';
import { MessageSquare, Phone } from 'lucide-react';
import { playSciFiSound } from './components/AudioAmbiance';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedProjectModal, setSelectedProjectModal] = useState<Project | null>(null);
  const [inquirySubject, setInquirySubject] = useState('');

  // Handle smooth section navigation
  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'universe', 'projects', 'featured', 'observatory', 'creative', 'capabilities', 'process', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId === 'featured' || sectionId === 'observatory' ? 'projects' : sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInquireFromModal = (subject: string) => {
    setInquirySubject(subject);
    scrollToSection('contact');
  };

  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Space Canvas Background */}
      <StarfieldCanvas />

      {/* Futuristic Transparent Navbar */}
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      {/* Main Sections */}
      <main className="relative z-10 space-y-12">
        {/* HERO SECTION */}
        <HeroSection
          onExplore={() => scrollToSection('universe')}
          onContact={() => scrollToSection('contact')}
        />

        {/* ABOUT — THE CREATOR */}
        <AboutSection />

        {/* MY DIGITAL UNIVERSE — INTERACTIVE GALAXY */}
        <GalaxyUniverseSection onSelectProject={(p) => setSelectedProjectModal(p)} />

        {/* ALL WEBSITE PROJECTS GRID */}
        <ProjectsGrid onSelectProject={(p) => setSelectedProjectModal(p)} />

        {/* FEATURED WORLD */}
        <FeaturedWorldSection onSelectProject={(p) => setSelectedProjectModal(p)} />

        {/* DEEP SPACE OBSERVATORY — SCREENSHOT LIGHTBOX */}
        <ObservatorySection />

        {/* OTHER UNIVERSES — CREATIVE WORK */}
        <CreativeWorkSection />

        {/* WHAT I CREATE */}
        <WhatICreateSection />

        {/* MISSION CONTROL — CREATIVE PROCESS */}
        <MissionControlSection />

        {/* TRANSMIT A MESSAGE — CONTACT */}
        <ContactSection initialSubject={inquirySubject} />
      </main>

      {/* FOOTER */}
      <Footer onNavigate={scrollToSection} />

      {/* FLOATING WHATSAPP BEACON */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center group">
        {/* Tooltip on hover */}
        <div className="mr-3 px-3.5 py-1.5 rounded-xl glass-panel bg-slate-950/90 border border-emerald-500/40 text-xs font-tech text-emerald-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none hidden sm:flex items-center gap-2 shadow-xl whitespace-nowrap">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>Chat with Fahim: <strong>+91 8417985679</strong></span>
        </div>

        <a
          href="https://wa.me/918417985679?text=Hello%20Fahim,%20I%20would%20like%20to%20discuss%20a%20project."
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => playSciFiSound('open')}
          aria-label="Connect on WhatsApp"
          className="relative w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-600 to-emerald-400 hover:from-emerald-500 hover:to-emerald-300 text-slate-950 flex items-center justify-center shadow-[0_0_25px_rgba(16,185,129,0.6)] hover:shadow-[0_0_35px_rgba(16,185,129,0.9)] transform hover:scale-110 transition-all duration-300 cursor-pointer"
        >
          {/* Beacon pulse animation */}
          <span className="absolute -inset-1 rounded-full bg-emerald-400/30 animate-ping pointer-events-none" />
          <MessageSquare className="w-6 h-6 fill-slate-950" />
        </a>
      </div>

      {/* PROJECT DETAIL & INTERACTIVE DEMO MODAL */}
      <InteractiveProjectModal
        project={selectedProjectModal}
        onClose={() => setSelectedProjectModal(null)}
        onContactWithSubject={handleInquireFromModal}
      />
    </div>
  );
}

