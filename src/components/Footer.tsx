import React from 'react';
import { Anchor, ArrowUp, Phone, Mail, MapPin, ShieldCheck, Heart } from 'lucide-react';
import { companyInfo, legalData } from '../data/companyData';

interface FooterProps {
  onOpenProfileModal: () => void;
  lang: 'ID' | 'EN';
}

export const Footer: React.FC<FooterProps> = ({ onOpenProfileModal, lang }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950/80 backdrop-blur-xl text-slate-400 border-t border-white/10 text-xs pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-white/10">
          
          {/* Col 1: Brand */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-cyan-950/60 border border-cyan-400/30 backdrop-blur-md flex items-center justify-center text-cyan-300 shadow-md">
                <Anchor className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold text-white text-base block">PT. BILLION OCEAN SHIPPING</span>
                <span className="text-[10px] text-amber-400 font-semibold tracking-wider uppercase">YOUR PARTNERS SHIPMENT</span>
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Perusahaan operator kapal dan penyedia transportasi laut terpercaya di Indonesia. Berkomitmen menjaga keselamatan, keandalan, dan efisiensi pengangkutan logistik maritim.
            </p>

            <div className="flex items-center gap-2 pt-1 text-[11px] text-emerald-400 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>NIB: {legalData.nib} | KBLI 50131</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm">Navigasi Utama</h4>
            <ul className="space-y-2">
              <li><a href="#beranda" className="hover:text-cyan-400 transition-colors">Beranda</a></li>
              <li><a href="#tentang" className="hover:text-cyan-400 transition-colors">Tentang Perusahaan</a></li>
              <li><a href="#legalitas" className="hover:text-cyan-400 transition-colors">Legalitas Resmi</a></li>
              <li><a href="#visimisi" className="hover:text-cyan-400 transition-colors">Visi & Misi</a></li>
              <li><a href="#layanan" className="hover:text-cyan-400 transition-colors">Layanan Utama</a></li>
              <li><a href="#faq" className="hover:text-cyan-400 transition-colors">FAQ Maritime</a></li>
            </ul>
          </div>

          {/* Col 3: Services & Cargo */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm">Layanan & Cargo</h4>
            <ul className="space-y-2">
              <li><a href="#layanan" className="hover:text-cyan-400 transition-colors">Operasional Kapal</a></li>
              <li><a href="#layanan" className="hover:text-cyan-400 transition-colors">Sea Freight Transport</a></li>
              <li><a href="#layanan" className="hover:text-cyan-400 transition-colors">Charter Kapal (TC / FC)</a></li>
              <li><a href="#traffic" className="hover:text-cyan-400 transition-colors">Live Radar Traffic AIS</a></li>
              <li><a href="#muatan" className="hover:text-cyan-400 transition-colors">Coal & Nickel Ore Cargo</a></li>
              <li><a href="#alur" className="hover:text-cyan-400 transition-colors">Flow Chart Pengiriman</a></li>
            </ul>
          </div>

          {/* Col 4: Contact & PDF */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm">Kontak Cepat</h4>
            <div className="space-y-2 text-slate-300">
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <a href={`tel:${companyInfo.phone}`} className="hover:underline">{companyInfo.phone}</a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-400" />
                <a href={`mailto:${companyInfo.email}`} className="hover:underline">{companyInfo.email}</a>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                <span>Tangerang, Banten - Indonesia</span>
              </p>
            </div>

            <button
              onClick={onOpenProfileModal}
              className="mt-3 px-3.5 py-2 bg-slate-900/60 hover:bg-slate-900/90 text-amber-300 border border-amber-400/30 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all backdrop-blur-md hover:scale-[1.02] shadow-md"
            >
              <span>Dokumen Profil PDF</span>
            </button>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© 2024 - 2026 PT. BILLION OCEAN SHIPPING. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <span>Syarat & Ketentuan Transportasi Laut</span>
            <button
              onClick={scrollToTop}
              className="p-2 bg-slate-900/60 hover:bg-slate-900/90 border border-white/10 rounded-xl text-slate-300 hover:text-white transition-all backdrop-blur-md shadow-md hover:border-cyan-400/40"
              title="Kembali ke atas"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
