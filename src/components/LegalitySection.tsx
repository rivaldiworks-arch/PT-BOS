import React, { useState } from 'react';
import { ShieldCheck, FileCheck, Building2, Scale, Copy, Check, FileText } from 'lucide-react';
import { legalData, companyInfo } from '../data/companyData';

interface LegalitySectionProps {
  onOpenProfileModal: () => void;
  lang: 'ID' | 'EN';
}

export const LegalitySection: React.FC<LegalitySectionProps> = ({ onOpenProfileModal, lang }) => {
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(label);
    setTimeout(() => setCopiedItem(null), 2000);
  };

  return (
    <section id="legalitas" className="py-20 bg-slate-950 text-white relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 backdrop-blur-md border border-emerald-400/30 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-3 shadow-md">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{lang === 'ID' ? 'Legalitas & Perizinan Resmi' : 'Corporate Legality'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            LEGALITAS PERUSAHAAN
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            PT. Billion Ocean Shipping beroperasi dengan kepatuhan penuh terhadap regulasi hukum perundang-undangan Republik Indonesia.
          </p>
        </div>

        {/* 3 Main Legal Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Data Perusahaan */}
          <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-cyan-400/40 transition-all shadow-2xl relative flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-cyan-950/80 text-cyan-300 border border-cyan-500/30 flex items-center justify-center font-bold text-sm backdrop-blur-md">
                    1
                  </div>
                  <h3 className="font-bold text-base text-white">DATA LEGALITAS PERUSAHAAN</h3>
                </div>
                <Building2 className="w-5 h-5 text-cyan-400" />
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="bg-slate-950/60 backdrop-blur-md p-3 rounded-xl border border-white/10">
                  <span className="text-slate-400 text-[11px] block uppercase font-medium">Nama PT</span>
                  <span className="font-bold text-white text-sm">{companyInfo.name}</span>
                </div>

                <div className="bg-slate-950/60 backdrop-blur-md p-3 rounded-xl border border-white/10">
                  <span className="text-slate-400 text-[11px] block uppercase font-medium">Bentuk Usaha</span>
                  <span className="font-semibold text-slate-200">{legalData.businessForm}</span>
                </div>

                <div className="bg-slate-950/60 backdrop-blur-md p-3 rounded-xl border border-white/10">
                  <span className="text-slate-400 text-[11px] block uppercase font-medium">Tahun Berdiri</span>
                  <span className="font-semibold text-amber-400">{companyInfo.established}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 text-[11px] text-slate-400 flex items-center justify-between">
              <span>Status Operasional</span>
              <span className="text-emerald-300 font-semibold bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800/80 backdrop-blur-md">Aktif & Resmi</span>
            </div>
          </div>

          {/* Card 2: Perizinan & Dokumen Resmi */}
          <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-amber-400/40 transition-all shadow-2xl relative flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-950/80 text-amber-300 border border-amber-500/30 flex items-center justify-center font-bold text-sm backdrop-blur-md">
                    2
                  </div>
                  <h3 className="font-bold text-base text-white">PERIZINAN & DOKUMEN RESMI</h3>
                </div>
                <FileCheck className="w-5 h-5 text-amber-400" />
              </div>

              <div className="space-y-3 text-xs">
                {/* NIB */}
                <div className="bg-slate-950/60 backdrop-blur-md p-2.5 rounded-xl border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-slate-400 text-[10px] block font-medium">NIB (Nomor Izin Berusaha)</span>
                    <span className="font-mono font-bold text-amber-300 text-xs">{legalData.nib}</span>
                  </div>
                  <button
                    onClick={() => handleCopy(legalData.nib, 'NIB')}
                    className="p-1.5 hover:bg-white/10 rounded text-slate-400 hover:text-white transition-colors"
                    title="Salin NIB"
                  >
                    {copiedItem === 'NIB' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* Akta */}
                <div className="bg-slate-950/60 backdrop-blur-md p-2.5 rounded-xl border border-white/10">
                  <span className="text-slate-400 text-[10px] block font-medium">Akta Pendirian</span>
                  <span className="font-mono text-slate-200 text-xs">{legalData.akta}</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Tgl: {legalData.aktaDate}</span>
                </div>

                {/* SK Kemenkumham */}
                <div className="bg-slate-950/60 backdrop-blur-md p-2.5 rounded-xl border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-slate-400 text-[10px] block font-medium">SK Kemenkumham</span>
                    <span className="font-mono font-semibold text-cyan-300 text-xs">{legalData.skKemenkumham}</span>
                  </div>
                  <button
                    onClick={() => handleCopy(legalData.skKemenkumham, 'SK')}
                    className="p-1.5 hover:bg-white/10 rounded text-slate-400 hover:text-white transition-colors"
                    title="Salin SK"
                  >
                    {copiedItem === 'SK' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* NPWP */}
                <div className="bg-slate-950/60 backdrop-blur-md p-2.5 rounded-xl border border-white/10">
                  <span className="text-slate-400 text-[10px] block font-medium">NPWP Perusahaan</span>
                  <span className="font-mono font-semibold text-slate-200 text-xs">{legalData.npwp}</span>
                </div>

                {/* SIUP / KBLI */}
                <div className="bg-slate-950/60 backdrop-blur-md p-2.5 rounded-xl border border-white/10">
                  <span className="text-slate-400 text-[10px] block font-medium">SIUP / KBLI</span>
                  <span className="font-mono font-bold text-emerald-400 text-xs">{legalData.siupKbli}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/10 text-[11px] text-slate-400">
              <span className="block font-medium text-slate-300">Kantor Terdaftar:</span>
              <span className="text-[10px] text-slate-400">{companyInfo.address}, Tangerang - Banten</span>
            </div>
          </div>

          {/* Card 3: Kepatuhan & Standar */}
          <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-emerald-400/40 transition-all shadow-2xl relative flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-950/80 text-emerald-300 border border-emerald-500/30 flex items-center justify-center font-bold text-sm backdrop-blur-md">
                    3
                  </div>
                  <h3 className="font-bold text-base text-white">KEPATUHAN & STANDAR</h3>
                </div>
                <Scale className="w-5 h-5 text-emerald-400" />
              </div>

              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                PT. BILLION OCEAN SHIPPING berkomitmen untuk menjalankan kegiatan usaha sesuai dengan peraturan perundang-undangan yang berlaku di Indonesia serta mengedepankan prinsip:
              </p>

              <div className="space-y-3 text-xs">
                {legalData.compliancePrinciples.map((principle, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 p-2.5 bg-slate-950/60 backdrop-blur-md rounded-xl border border-white/10">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="font-medium text-slate-200">{principle}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10">
              <button
                onClick={onOpenProfileModal}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-white/5 hover:bg-white/10 text-xs font-semibold text-cyan-300 border border-white/15 rounded-xl backdrop-blur-md transition-all hover:border-cyan-400/40"
              >
                <FileText className="w-4 h-4" />
                <span>Pratinjau Salinan Profil & Dokumen</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
