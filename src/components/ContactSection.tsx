import React, { useState } from 'react';
import { Send, Radio, MessageSquare, CheckCircle2, Phone, Mail, MapPin, Globe, Terminal, Copy, Check } from 'lucide-react';
import { playSciFiSound } from './AudioAmbiance';

interface ContactSectionProps {
  initialSubject?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialSubject = '' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'School / Business Website',
    message: initialSubject ? `Inquiry regarding: ${initialSubject}` : ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const phoneNumber = '+918417985679';
  const displayPhone = '+91 8417985679';
  const emailAddress = 'fahim.ahmad29@gmail.com';
  const whatsappUrl = `https://wa.me/918417985679?text=${encodeURIComponent(
    formData.message || 'Hello Fahim, I would like to discuss a website project.'
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playSciFiSound('transmit');
    setSubmitted(true);
  };

  const copyToClipboard = (text: string, type: 'phone' | 'email') => {
    playSciFiSound('click');
    navigator.clipboard.writeText(text);
    if (type === 'phone') {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } else {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  // Direct Communication Channels
  const directChannels = [
    {
      id: 'whatsapp',
      name: 'WhatsApp Direct',
      value: displayPhone,
      subtext: 'Fastest response • Available 24/7',
      url: `https://wa.me/918417985679?text=Hello%20Fahim,%20I%20have%20a%20project%20inquiry.`,
      icon: MessageSquare,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-950/40 border-emerald-500/40 hover:border-emerald-400',
      actionLabel: 'CHAT ON WHATSAPP'
    },
    {
      id: 'phone',
      name: 'Voice Call / Cellular',
      value: displayPhone,
      subtext: 'Direct phone & voice consultations',
      url: `tel:${phoneNumber}`,
      icon: Phone,
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-950/30 border-cyan-500/40 hover:border-cyan-400',
      actionLabel: 'CALL DIRECTLY'
    },
    {
      id: 'email',
      name: 'Email Transmission',
      value: emailAddress,
      subtext: 'Detailed project briefs & proposals',
      url: `mailto:${emailAddress}?subject=Project%20Inquiry%20-%20Fahim%20Akhtar`,
      icon: Mail,
      color: 'text-sky-400',
      bgColor: 'bg-sky-950/30 border-sky-500/40 hover:border-sky-400',
      actionLabel: 'SEND EMAIL'
    }
  ];

  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-panel border border-cyan-500/30 text-xs font-tech tracking-widest text-cyan-400 uppercase mb-4">
          <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span>SECTOR 10 // COMMUNICATION STATION</span>
        </div>

        <h2 className="font-display font-black text-3xl sm:text-5xl tracking-tight text-white mb-4 uppercase">
          GET IN <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 text-glow-cyan">TOUCH</span>
        </h2>

        <p className="font-sans text-slate-300 text-base sm:text-lg">
          "Have an idea for a digital world? Let's build it together."
        </p>
      </div>

      {/* Prominent Direct Contact Banner */}
      <div className="mb-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {directChannels.map((channel) => {
          const IconComponent = channel.icon;
          return (
            <div
              key={channel.id}
              className={`rounded-3xl glass-panel p-6 border ${channel.bgColor} transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between shadow-xl`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl glass-panel border border-slate-700 flex items-center justify-center">
                    <IconComponent className={`w-6 h-6 ${channel.color}`} />
                  </div>
                  <span className="font-tech text-[10px] tracking-widest text-slate-500 uppercase font-bold">
                    DIRECT CHANNEL
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg text-white mb-1">
                  {channel.name}
                </h3>
                <p className="font-tech font-bold text-sm text-cyan-300 mb-2">
                  {channel.value}
                </p>
                <p className="font-sans text-xs text-slate-400 mb-6">
                  {channel.subtext}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSciFiSound('click')}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400 text-white font-tech font-bold text-xs tracking-wider uppercase text-center transition-all flex items-center justify-center gap-2"
                >
                  <span>{channel.actionLabel}</span>
                  <span className="text-cyan-400">→</span>
                </a>

                {channel.id === 'phone' || channel.id === 'whatsapp' ? (
                  <button
                    onClick={() => copyToClipboard(displayPhone, 'phone')}
                    title="Copy phone number"
                    className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-400 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {copiedPhone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                ) : (
                  <button
                    onClick={() => copyToClipboard(emailAddress, 'email')}
                    title="Copy email address"
                    className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-400 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Form: Transmit Station */}
        <div className="lg:col-span-7 rounded-3xl glass-panel p-6 sm:p-10 border border-cyan-500/30 bg-slate-950/80 shadow-2xl box-glow-cyan">
          {submitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-950 border border-emerald-500/50 flex items-center justify-center mx-auto text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.4)]">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-display font-bold text-2xl text-white">
                TRANSMISSION RECEIVED 🚀
              </h3>
              <p className="font-sans text-slate-300 text-sm max-w-md mx-auto">
                Thank you for reaching out, {formData.name}. Fahim Akhtar will review your transmission and establish contact shortly at {displayPhone} or {formData.email}.
              </p>
              
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSciFiSound('click')}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-tech font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.4)]"
                >
                  <MessageSquare className="w-4 h-4 fill-slate-950" />
                  <span>CONTINUE ON WHATSAPP (+91 8417985679)</span>
                </a>

                <button
                  onClick={() => {
                    playSciFiSound('click');
                    setSubmitted(false);
                    setFormData({ name: '', email: '', phone: '', projectType: 'School / Business Website', message: '' });
                  }}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl glass-panel text-cyan-300 font-tech font-bold text-xs tracking-wider border border-cyan-500/40 cursor-pointer"
                >
                  NEW TRANSMISSION
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs font-tech text-cyan-400">
                <span className="flex items-center gap-2">
                  <Terminal className="w-4 h-4" /> ENCRYPTED SIGNAL TERMINAL
                </span>
                <span className="text-slate-400 font-mono">TEL: {displayPhone}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-tech text-xs tracking-wider text-slate-300 uppercase mb-2">
                    YOUR NAME
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 focus:border-cyan-400 text-sm font-sans text-white focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
                  />
                </div>

                <div>
                  <label className="block font-tech text-xs tracking-wider text-slate-300 uppercase mb-2">
                    PHONE / WHATSAPP NUMBER
                  </label>
                  <input
                    type="tel"
                    placeholder="Your contact number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 focus:border-cyan-400 text-sm font-sans text-white focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block font-tech text-xs tracking-wider text-slate-300 uppercase mb-2">
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 focus:border-cyan-400 text-sm font-sans text-white focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
                />
              </div>

              <div>
                <label className="block font-tech text-xs tracking-wider text-slate-300 uppercase mb-2">
                  PROJECT TYPE
                </label>
                <select
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 focus:border-cyan-400 text-sm font-sans text-white focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
                >
                  <option value="School / Business Website">School / Business Website</option>
                  <option value="Luxury Fragrance / E-Commerce">Luxury Fragrance / E-Commerce</option>
                  <option value="Travel & Booking Technology">Travel & Booking Technology</option>
                  <option value="Water Purifier / Service Portal">Water Purifier / Service Portal</option>
                  <option value="Luxury Brand Identity & Design">Luxury Brand Identity & Design</option>
                  <option value="Custom Digital World Concept">Custom Digital World Concept</option>
                </select>
              </div>

              <div>
                <label className="block font-tech text-xs tracking-wider text-slate-300 uppercase mb-2">
                  MESSAGE / VISION
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Describe your vision, requirements or questions..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 focus:border-cyan-400 text-sm font-sans text-white focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  type="submit"
                  onMouseEnter={() => playSciFiSound('hover')}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-tech font-bold text-xs tracking-widest uppercase flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_0_25px_rgba(6,182,212,0.5)]"
                >
                  <Send className="w-4 h-4 text-slate-950" />
                  <span>TRANSMIT FORM</span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSciFiSound('click')}
                  className="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-tech font-bold text-xs tracking-widest uppercase flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_0_25px_rgba(16,185,129,0.4)]"
                >
                  <MessageSquare className="w-4 h-4 fill-slate-950" />
                  <span>SEND VIA WHATSAPP</span>
                </a>
              </div>
            </form>
          )}
        </div>

        {/* Right Info: Direct WhatsApp Callout & Location Info */}
        <div className="lg:col-span-5 space-y-6">
          {/* Quick WhatsApp Callout Card */}
          <div className="rounded-3xl glass-panel p-8 border border-emerald-500/40 bg-gradient-to-b from-emerald-950/40 to-slate-950/90 shadow-2xl text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-950 border border-emerald-500/50 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                <MessageSquare className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <span className="font-tech text-xs text-emerald-400 font-bold uppercase tracking-widest block">
                  INSTANT CONNECT
                </span>
                <h4 className="font-display font-bold text-xl text-white">
                  WHATSAPP DISPATCH
                </h4>
              </div>
            </div>

            <p className="font-sans text-xs text-slate-300 leading-relaxed mb-6">
              Connect directly with <strong className="text-white">Fahim Akhtar</strong> on WhatsApp at <strong className="text-emerald-300">{displayPhone}</strong> for instant project consultations, pricing estimates, and concept walkthroughs.
            </p>

            <a
              href={`https://wa.me/918417985679?text=Hello%20Fahim,%20I%20want%20to%20discuss%20a%20website%20project.`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playSciFiSound('click')}
              className="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-tech font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(16,185,129,0.5)]"
            >
              <MessageSquare className="w-4 h-4 fill-slate-950" />
              <span>CONNECT ON WHATSAPP (+91 8417985679)</span>
            </a>
          </div>

          {/* Quick Details & Location */}
          <div className="rounded-3xl glass-panel p-6 border border-slate-800 bg-slate-950/80 space-y-4">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-2">
              CREATOR SPECIFICATIONS
            </h4>

            <div className="space-y-3 font-tech text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-cyan-400" /> DIRECT PHONE
                </span>
                <a href={`tel:${phoneNumber}`} className="text-cyan-300 font-bold hover:underline">
                  {displayPhone}
                </a>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-sky-400" /> EMAIL
                </span>
                <a href={`mailto:${emailAddress}`} className="text-sky-300 font-bold hover:underline">
                  {emailAddress}
                </a>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-rose-400" /> TIMEZONE & REGION
                </span>
                <span className="text-slate-200">
                  IST (UTC+05:30) • India
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

