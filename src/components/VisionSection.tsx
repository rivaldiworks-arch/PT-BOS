import React, { useState } from 'react';
import { Compass, Target, Shield, Zap, Users, TrendingUp, CheckCircle2 } from 'lucide-react';
import { visionPillars } from '../data/companyData';

interface VisionSectionProps {
  lang: 'ID' | 'EN';
}

export const VisionSection: React.FC<VisionSectionProps> = ({ lang }) => {
  const [activeTab, setActiveTab] = useState<number>(0);

  const icons = [Shield, Zap, Users, TrendingUp];

  return (
    <section id="visimisi" className="py-20 bg-slate-950 text-white relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 backdrop-blur-md border border-cyan-400/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-3 shadow-md">
            <Compass className="w-3.5 h-3.5" />
            <span>{lang === 'ID' ? 'Visi, Misi & Pilar Utama' : 'Vision & Mission'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            VISI & MISI PERUSAHAAN
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Prinsip dan fondasi operasional PT. Billion Ocean Shipping dalam memberikan layanan pelayaran terbaik
          </p>
        </div>

        {/* Vision Header Card */}
        <div className="bg-slate-900/40 backdrop-blur-xl border border-white/12 rounded-2xl p-6 sm:p-8 shadow-2xl mb-12 relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-bold uppercase backdrop-blur-md">
                <Target className="w-3.5 h-3.5" />
                <span>Komitmen Visi</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Menjadi Perusahaan Operator Kapal Terunggul, Terpercaya, dan Berkelanjutan
              </h3>
              <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
                Dikenal karena integritas, konsistensi layanan, reputasi baik, mengutamakan keselamatan pelayaran, mengelola armada secara profesional dan efisien, serta membangun kerja sama jangka panjang dengan seluruh mitra industri maritim.
              </p>
            </div>
          </div>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {visionPillars.map((pillar, idx) => {
            const IconComponent = icons[idx] || Shield;
            const isActive = activeTab === idx;

            return (
              <div
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`cursor-pointer rounded-2xl p-6 transition-all duration-300 border flex flex-col justify-between backdrop-blur-xl ${
                  isActive
                    ? 'bg-slate-800/60 border-cyan-400/60 shadow-xl shadow-cyan-950/40 scale-[1.02]'
                    : 'bg-slate-900/40 border-white/10 hover:border-cyan-400/30 hover:bg-slate-800/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl border backdrop-blur-md ${
                      isActive ? 'bg-cyan-950/80 text-cyan-300 border-cyan-400/40' : 'bg-slate-950/60 text-slate-400 border-white/10'
                    }`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-500">0{idx + 1}</span>
                  </div>

                  <h3 className="font-bold text-lg text-white mb-2">{pillar.title}</h3>
                  <p className="text-xs text-cyan-300/90 font-medium mb-4 leading-normal">{pillar.subtitle}</p>

                  <ul className="space-y-2.5 pt-3 border-t border-white/10">
                    {pillar.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Pilar Ke-0{idx + 1}</span>
                  <span className={isActive ? 'text-cyan-400 font-semibold' : 'text-slate-500'}>
                    {isActive ? 'Aktif' : 'Klik Detail'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
