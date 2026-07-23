import React, { useState } from 'react';
import { Layers, ShieldCheck, Flame, Box, Cpu, AlertTriangle, CheckCircle, Info } from 'lucide-react';
import { cargoData, mineralHandlingStandards } from '../data/companyData';

interface CargoSectionProps {
  lang: 'ID' | 'EN';
}

export const CargoSection: React.FC<CargoSectionProps> = ({ lang }) => {
  const [selectedCargoId, setSelectedCargoId] = useState<string>(cargoData[0].id);

  const selectedCargo = cargoData.find(c => c.id === selectedCargoId) || cargoData[0];

  return (
    <section id="muatan" className="py-20 bg-slate-950 text-white relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/60 backdrop-blur-md border border-amber-400/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3 shadow-md">
            <Layers className="w-3.5 h-3.5" />
            <span>{lang === 'ID' ? 'Spesialisasi Kargo Mineral' : 'Mineral Cargo Specialist'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            JENIS MUATAN MINERAL
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            PT. Billion Ocean Shipping berpengalaman mengangkut komoditas mineral tambang utama untuk sektor energi, smelter, & manufaktur.
          </p>
        </div>

        {/* 5 Mineral Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
          {cargoData.map((cargo, index) => {
            const isSelected = cargo.id === selectedCargoId;

            return (
              <div
                key={cargo.id}
                onClick={() => setSelectedCargoId(cargo.id)}
                className={`cursor-pointer rounded-2xl p-5 border transition-all duration-300 flex flex-col justify-between backdrop-blur-xl ${
                  isSelected
                    ? 'bg-slate-800/70 border-amber-400/60 shadow-xl shadow-amber-950/40 ring-1 ring-amber-400/30 scale-[1.02]'
                    : 'bg-slate-900/40 border-white/10 hover:border-amber-400/30 hover:bg-slate-800/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono font-bold text-slate-500">0{index + 1}</span>
                    <span className="text-[10px] font-bold text-amber-300 bg-amber-950/80 px-2 py-0.5 rounded border border-amber-800/80 backdrop-blur-md">
                      {cargo.code}
                    </span>
                  </div>

                  <h3 className="font-bold text-base text-white mb-2">{cargo.name}</h3>
                  <p className="text-[11px] text-slate-300 leading-normal line-clamp-3 mb-4">
                    {cargo.description}
                  </p>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-semibold text-slate-400 block mb-1">
                    Target Pasar / Klien:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {cargo.clients.slice(0, 3).map(client => (
                      <span key={client} className="text-[9px] bg-white/5 backdrop-blur-md text-slate-300 px-1.5 py-0.5 rounded border border-white/10">
                        {client}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Standar Penanganan Mineral (IMO Safety Standards) */}
        <div className="bg-slate-900/40 backdrop-blur-xl border border-white/12 rounded-2xl p-6 sm:p-8 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-bold uppercase backdrop-blur-md">
                <ShieldCheck className="w-4 h-4" />
                <span>Safety First Standard</span>
              </div>

              <h3 className="text-2xl font-bold text-white leading-tight">
                STANDAR PENANGANAN MINERAL PT. BILLION OCEAN SHIPPING
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Setiap angkutan mineral cair maupun curah kering dilaksanakan berdasarkan protokol pengawasan ketat untuk mencegah bahaya liquefaction, menjaga kestabilan kapal, dan menjamin keselamatan kargo hingga pelabuhan tujuan.
              </p>

              <div className="p-3 bg-slate-950/60 backdrop-blur-md rounded-xl border border-white/10 flex items-center gap-3 text-xs text-amber-300">
                <AlertTriangle className="w-5 h-5 shrink-0 text-amber-400" />
                <span>Memenuhi Regulasi IMO (International Maritime Organization) & Insurance Protected.</span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {mineralHandlingStandards.map((std, idx) => (
                <div key={idx} className="p-4 bg-slate-950/60 backdrop-blur-md rounded-xl border border-white/10 flex items-start gap-3.5 hover:border-amber-400/40 transition-all">
                  <div className="w-7 h-7 rounded-lg bg-amber-950/80 text-amber-300 border border-amber-500/30 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 backdrop-blur-md">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">{std}</h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {idx === 0 && 'Sesuai aturan keselamatan pengangkutan muatan curah padat & cair maritim.'}
                      {idx === 1 && 'Memastikan parameter TML (Transportable Moisture Limit) dan perlindungan asuransi.'}
                      {idx === 2 && 'Tim operasional melakukan pemantauan kondisi muatan secara periodik selama sailing.'}
                      {idx === 3 && 'Prosedur bongkar muat cepat, minim timbulan debu, dan bebas kontaminasi.'}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
