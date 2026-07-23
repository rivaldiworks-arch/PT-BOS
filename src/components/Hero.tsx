import React from 'react';
import { Anchor, ShieldCheck, ArrowRight, Compass, Ship, FileText, CheckCircle2, Waves } from 'lucide-react';
import { companyInfo, legalData } from '../data/companyData';

interface HeroProps {
  onOpenProfileModal: () => void;
  lang: 'ID' | 'EN';
}

export const Hero: React.FC<HeroProps> = ({ onOpenProfileModal, lang }) => {
  return (
    <section id="beranda" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-ocean-pattern text-white">
      {/* Background Decorative Maritime Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/30 via-transparent to-slate-950 pointer-events-none" />
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

      {/* Grid Pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none" 
        style={{
          backgroundImage: `radial-gradient(#38bdf8 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Tagline Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 backdrop-blur-md border border-cyan-400/30 text-cyan-300 text-xs font-semibold mb-6 shadow-lg shadow-cyan-950/40">
          <Anchor className="w-3.5 h-3.5 text-cyan-400" />
          <span className="tracking-widest uppercase">
            {lang === 'ID' ? 'Operator Kapal & Logistik Maritim Indonesia' : 'Indonesian Ship Operator & Maritime Logistics'}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Title Column */}
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              PT. BILLION OCEAN <br />
              <span className="text-gradient-ocean">SHIPPING</span>
            </h1>

            <p className="text-lg sm:text-xl font-medium text-amber-400/90 italic tracking-wide">
              "YOUR PARTNERS SHIPMENT"
            </p>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              {lang === 'ID' 
                ? 'Solusi profesional pengangkutan laut dan operasional kapal di Indonesia. Berkomitmen menghadirkan layanan transportasi laut yang aman, efisien, dan terpercaya guna mendukung logistik komoditas nasional & internasional.'
                : 'Professional sea transportation and vessel operation solution in Indonesia. Committed to providing safe, efficient, and reliable maritime transport supporting national & international supply chains.'
              }
            </p>

            {/* Verification Badges */}
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-slate-300">
              <div className="flex items-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 px-3.5 py-2 rounded-xl shadow-md">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>NIB: <strong className="text-white">{legalData.nib}</strong></span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 px-3.5 py-2 rounded-xl shadow-md">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                <span>SK Kemenkumham AHU 2024</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 px-3.5 py-2 rounded-xl shadow-md">
                <Compass className="w-4 h-4 text-amber-400" />
                <span>KBLI 50131 (Angkutan Laut)</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href="#kalkulator"
                className="flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-700 hover:from-cyan-500 hover:to-indigo-600 text-white font-semibold text-sm rounded-xl shadow-xl shadow-cyan-900/40 border border-cyan-400/30 backdrop-blur-md transition-all hover:scale-[1.02]"
              >
                <span>Minta Penawaran Kargo</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenProfileModal}
                className="flex items-center gap-2 px-5 py-3.5 bg-white/5 hover:bg-white/10 text-slate-200 border border-white/15 font-semibold text-sm rounded-xl backdrop-blur-md transition-all hover:border-amber-400/40"
              >
                <FileText className="w-4 h-4 text-amber-400" />
                <span>Download Profil Perusahaan (PDF)</span>
              </button>
            </div>
          </div>

          {/* Right Visual Card Column */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-slate-900/45 border border-white/12 p-6 shadow-2xl backdrop-blur-xl">
              <div className="absolute -top-3 -right-3 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-extrabold text-[11px] px-3 py-1 rounded-full shadow-lg tracking-wider border border-amber-300/40">
                ESTABLISHED 2024
              </div>

              <div className="flex items-center gap-3 pb-4 mb-4 border-b border-white/10">
                <div className="p-3 bg-cyan-950/80 border border-cyan-500/30 rounded-xl backdrop-blur-md shadow-inner">
                  <Ship className="w-7 h-7 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Layanan Maritim Utama</h3>
                  <p className="text-xs text-slate-400">Vessel Charter & Freight Logistics</p>
                </div>
              </div>

              {/* Service Quick Badges */}
              <div className="space-y-3">
                <div className="p-3 bg-slate-950/60 backdrop-blur-md rounded-xl border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-2 h-2 rounded-full bg-cyan-400" />
                    <span className="text-xs font-semibold text-slate-200">Operasional Kapal (Ship Operation)</span>
                  </div>
                  <span className="text-[10px] text-cyan-300 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-800/80 backdrop-blur-md">24/7 Monitored</span>
                </div>

                <div className="p-3 bg-slate-950/60 backdrop-blur-md rounded-xl border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-2 h-2 rounded-full bg-amber-400" />
                    <span className="text-xs font-semibold text-slate-200">Transportasi Laut (Sea Freight)</span>
                  </div>
                  <span className="text-[10px] text-amber-300 bg-amber-950/80 px-2 py-0.5 rounded border border-amber-800/80 backdrop-blur-md">5 Mineral Cargoes</span>
                </div>

                <div className="p-3 bg-slate-950/60 backdrop-blur-md rounded-xl border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="text-xs font-semibold text-slate-200">Sewa Kapal (TC / FC Charter)</span>
                  </div>
                  <span className="text-[10px] text-emerald-300 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800/80 backdrop-blur-md">Time & Freight</span>
                </div>
              </div>

              {/* Quick Cargo Mineral tags */}
              <div className="mt-5 pt-4 border-t border-white/10">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                  Komoditas Utama:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {['Batu Bara', 'Nickel Ore', 'Bauksit', 'Pasir Silica', 'Biji Besi'].map((cargo) => (
                    <span key={cargo} className="text-[10px] font-medium px-2.5 py-1 rounded-md bg-white/5 text-slate-300 border border-white/10 backdrop-blur-md">
                      {cargo}
                    </span>
                  ))}
                </div>
              </div>

              {/* Office location info */}
              <div className="mt-4 p-3 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 text-xs text-slate-300 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">Kantor Pusat Tangerang</p>
                  <p className="text-[10px] text-slate-400">JL. Permata Sari Block B 17A Lt. II, Banten</p>
                </div>
                <Waves className="w-5 h-5 text-cyan-400 opacity-80" />
              </div>
            </div>
          </div>
        </div>

        {/* Numbers Stat Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pt-10 border-t border-white/10">
          <div className="p-4 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-center shadow-lg hover:border-cyan-400/30 transition-all">
            <p className="text-2xl sm:text-3xl font-black text-cyan-400">2024</p>
            <p className="text-xs text-slate-400 mt-1 font-medium">Tahun Pendirian Perusahaan</p>
          </div>
          <div className="p-4 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-center shadow-lg hover:border-amber-400/30 transition-all">
            <p className="text-2xl sm:text-3xl font-black text-amber-400">5+</p>
            <p className="text-xs text-slate-400 mt-1 font-medium">Komoditas Mineral Utama</p>
          </div>
          <div className="p-4 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-center shadow-lg hover:border-emerald-400/30 transition-all">
            <p className="text-2xl sm:text-3xl font-black text-emerald-400">100%</p>
            <p className="text-xs text-slate-400 mt-1 font-medium">Standard IMO & Insurance Safety</p>
          </div>
          <div className="p-4 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-center shadow-lg hover:border-indigo-400/30 transition-all">
            <p className="text-2xl sm:text-3xl font-black text-indigo-400">24/7</p>
            <p className="text-xs text-slate-400 mt-1 font-medium">Monitoring & Customer Support</p>
          </div>
        </div>
      </div>
    </section>
  );
};
