import React, { useState } from 'react';
import { Ship, Anchor, Clock, CheckCircle2, ShieldCheck, ArrowRight, Layers, ArrowUpRight } from 'lucide-react';
import { servicesData } from '../data/companyData';

interface ServicesSectionProps {
  lang: 'ID' | 'EN';
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ lang }) => {
  const [activeServiceId, setActiveServiceId] = useState<string>(servicesData[0].id);

  const activeService = servicesData.find(s => s.id === activeServiceId) || servicesData[0];

  return (
    <section id="layanan" className="py-20 bg-slate-950 text-white relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 backdrop-blur-md border border-cyan-400/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-3 shadow-md">
            <Anchor className="w-3.5 h-3.5" />
            <span>{lang === 'ID' ? 'Layanan Utama Perusahaan' : 'Core Services'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            LAYANAN UTAMA
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Layanan transportasi laut, operasional kapal, dan chartering yang terintegrasi di seluruh perairan Indonesia
          </p>
        </div>

        {/* 3 Main Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {servicesData.map((service, index) => {
            const isSelected = service.id === activeServiceId;

            return (
              <div
                key={service.id}
                onClick={() => setActiveServiceId(service.id)}
                className={`cursor-pointer rounded-2xl p-6 sm:p-8 transition-all duration-300 border relative flex flex-col justify-between backdrop-blur-xl ${
                  isSelected
                    ? 'bg-slate-800/60 border-cyan-400/60 shadow-2xl shadow-cyan-950/60 ring-1 ring-cyan-400/30'
                    : 'bg-slate-900/40 border-white/10 hover:border-cyan-400/30 hover:bg-slate-800/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-base backdrop-blur-md ${
                      isSelected ? 'bg-cyan-500/90 text-slate-950 shadow-lg shadow-cyan-500/30' : 'bg-slate-800/80 text-cyan-400 border border-white/10'
                    }`}>
                      0{index + 1}
                    </div>

                    <span className="text-[11px] font-semibold text-slate-300 bg-white/5 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                      {service.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-1">{service.title}</h3>
                  <p className="text-xs text-cyan-300 font-semibold mb-4">{service.subtitle}</p>

                  <p className="text-xs text-slate-300 leading-relaxed mb-6 text-justify">
                    {service.description}
                  </p>

                  {/* Highlights if sea freight */}
                  {service.highlights && (
                    <div className="mb-6 p-3 bg-slate-950/60 backdrop-blur-md rounded-xl border border-white/10">
                      <span className="text-[10px] uppercase font-semibold text-amber-400 block mb-2">
                        Komoditas Diangkut:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {service.highlights.map(item => (
                          <span key={item} className="text-[10px] bg-white/5 backdrop-blur-md text-slate-300 px-2 py-0.5 rounded border border-white/10">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Types if charter */}
                  {service.types && (
                    <div className="mb-6 space-y-2">
                      {service.types.map(t => (
                        <div key={t.code} className="p-2.5 bg-slate-950/60 backdrop-blur-md rounded-xl border border-white/10 text-xs">
                          <span className="font-bold text-amber-400 mr-1.5">[{t.code}] {t.name}:</span>
                          <span className="text-slate-300 text-[11px]">{t.desc}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <ul className="space-y-2.5 pt-4 border-t border-white/10">
                    {service.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2 text-xs text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium">Status Layanan: Available</span>
                  <a
                    href="#kalkulator"
                    className="inline-flex items-center gap-1 text-cyan-300 font-semibold hover:text-cyan-200 transition-colors"
                  >
                    <span>Minta Quote</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Service Detail Feature Banner */}
        <div className="bg-slate-900/40 backdrop-blur-xl border border-white/12 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="p-3.5 bg-cyan-950/80 border border-cyan-500/30 rounded-2xl text-cyan-300 shrink-0 backdrop-blur-md">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-bold text-white">
                Butuh Konsultasi Rute Pelayaran atau Sewa Kapal (Charter)?
              </h4>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                Tim operasional PT. Billion Ocean Shipping siap memberikan skema charter (Time Charter / Freight Charter) yang paling efisien untuk bisnis Anda.
              </p>
            </div>
          </div>

          <a
            href="#kalkulator"
            className="shrink-0 px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold text-xs sm:text-sm rounded-xl shadow-lg border border-cyan-400/30 backdrop-blur-md transition-all flex items-center gap-2 hover:scale-105"
          >
            <span>Kalkulator Estimasi Kargo</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};
