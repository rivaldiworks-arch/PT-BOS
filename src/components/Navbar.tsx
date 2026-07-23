import React, { useState, useEffect } from 'react';
import { Ship, Anchor, Phone, FileText, Menu, X, ArrowRight, ShieldCheck, Globe } from 'lucide-react';
import { companyInfo } from '../data/companyData';

interface NavbarProps {
  onOpenProfileModal: () => void;
  lang: 'ID' | 'EN';
  setLang: (lang: 'ID' | 'EN') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenProfileModal, lang, setLang }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: lang === 'ID' ? 'Beranda' : 'Home', href: '#beranda' },
    { name: lang === 'ID' ? 'Tentang Kami' : 'About Us', href: '#tentang' },
    { name: lang === 'ID' ? 'Legilitas' : 'Legality', href: '#legalitas' },
    { name: lang === 'ID' ? 'Visi & Misi' : 'Vision & Mission', href: '#visimisi' },
    { name: lang === 'ID' ? 'Layanan' : 'Services', href: '#layanan' },
    { name: lang === 'ID' ? 'Jenis Muatan' : 'Cargo Types', href: '#muatan' },
    { name: lang === 'ID' ? 'Live Radar AIS' : 'Live Traffic', href: '#traffic' },
    { name: lang === 'ID' ? 'Alur Operasional' : 'Workflow', href: '#alur' },
    { name: lang === 'ID' ? 'Kalkulator Quote' : 'Quote Estimator', href: '#kalkulator' },
    { name: 'FAQ', href: '#faq' },
    { name: lang === 'ID' ? 'Kontak' : 'Contact', href: '#kontak' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-slate-950/75 backdrop-blur-xl border-b border-white/10 shadow-2xl py-3' 
        : 'bg-gradient-to-b from-slate-950/90 via-slate-950/40 to-transparent backdrop-blur-sm py-5'
    }`}>
      {/* Top micro bar for phone & email */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 hidden md:flex items-center justify-between text-xs text-slate-300 pb-2 mb-2 border-b border-white/10">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span>NIB: 2511240044066</span>
          </span>
          <span className="text-slate-600">•</span>
          <a href={`mailto:${companyInfo.email}`} className="hover:text-cyan-400 transition-colors">
            {companyInfo.email}
          </a>
          <span className="text-slate-600">•</span>
          <span>Tangerang, Banten - Indonesia</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-2 py-0.5">
            <Globe className="w-3 h-3 text-cyan-400" />
            <button 
              onClick={() => setLang('ID')} 
              className={`px-1.5 py-0.5 rounded text-[10px] font-semibold transition-colors ${lang === 'ID' ? 'bg-cyan-600/90 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
              ID
            </button>
            <button 
              onClick={() => setLang('EN')} 
              className={`px-1.5 py-0.5 rounded text-[10px] font-semibold transition-colors ${lang === 'EN' ? 'bg-cyan-600/90 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
              EN
            </button>
          </div>
          <button 
            onClick={onOpenProfileModal}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 hover:text-amber-200 hover:bg-amber-500/20 text-xs font-medium transition-all"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{lang === 'ID' ? 'Dokumen Profile PDF' : 'PDF Profile Doc'}</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#beranda" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/30 via-blue-600/30 to-slate-900/80 p-0.5 border border-cyan-400/30 shadow-lg shadow-cyan-950/40 group-hover:scale-105 transition-transform backdrop-blur-md">
              <div className="w-full h-full bg-slate-950/90 rounded-[10px] flex items-center justify-center">
                <Anchor className="w-5 h-5 text-cyan-400 group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white tracking-wide text-base sm:text-lg">
                  PT. BILLION OCEAN SHIPPING
                </span>
                <span className="text-[10px] font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-400/30 px-1.5 py-0.5 rounded-md backdrop-blur-md">
                  BOS
                </span>
              </div>
              <p className="text-[10px] text-cyan-400/90 font-medium tracking-wider uppercase">
                Ship Operator & Maritime Logistics
              </p>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-1 bg-white/5 backdrop-blur-md p-1 rounded-full border border-white/10 shadow-lg">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-full transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`https://wa.me/${companyInfo.whatsappNumber}?text=Halo%20PT.%20Billion%20Ocean%20Shipping,%20saya%20ingin%20berkonsultasi%20mengenai%20layanan%20pengangkutan/charter%20kapal.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 rounded-lg transition-all shadow-sm backdrop-blur-md"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span>WhatsApp Direct</span>
            </a>

            <a
              href="#kalkulator"
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-cyan-600/90 to-blue-600/90 hover:from-cyan-500 hover:to-blue-500 rounded-lg shadow-lg shadow-cyan-900/40 border border-cyan-400/30 backdrop-blur-md transition-all hover:scale-105"
            >
              <span>Minta Penawaran</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex xl:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-300 hover:text-white bg-white/5 backdrop-blur-md border border-white/10 rounded-lg focus:outline-none"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-cyan-400" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-slate-950/90 border-b border-white/10 px-4 pt-4 pb-6 mt-3 space-y-3 backdrop-blur-2xl animate-in slide-in-from-top-2">
          <div className="grid grid-cols-2 gap-2 pb-2 border-b border-white/10">
            <button
              onClick={onOpenProfileModal}
              className="flex items-center justify-center gap-2 p-2 bg-amber-500/10 border border-amber-500/20 rounded-lg text-amber-300 text-xs font-medium backdrop-blur-md"
            >
              <FileText className="w-4 h-4" />
              <span>Lihat PDF Profile</span>
            </button>
            <div className="flex items-center justify-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-lg p-1 text-xs">
              <span className="text-slate-400">Bahasa:</span>
              <button
                onClick={() => setLang('ID')}
                className={`px-2 py-0.5 rounded text-xs font-bold ${lang === 'ID' ? 'bg-cyan-600 text-white' : 'text-slate-400'}`}
              >
                ID
              </button>
              <button
                onClick={() => setLang('EN')}
                className={`px-2 py-0.5 rounded text-xs font-bold ${lang === 'EN' ? 'bg-cyan-600 text-white' : 'text-slate-400'}`}
              >
                EN
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-xs font-medium text-slate-200 hover:bg-white/10 hover:text-cyan-400 rounded-lg transition-colors border border-white/5"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <a
              href={`https://wa.me/${companyInfo.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 rounded-lg backdrop-blur-md"
            >
              <Phone className="w-4 h-4" />
              <span>Hubungi via WhatsApp ({companyInfo.phone})</span>
            </a>
            <a
              href="#kalkulator"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold text-white bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg shadow-md border border-cyan-400/30"
            >
              <span>Minta Penawaran Kargo / Charter</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
