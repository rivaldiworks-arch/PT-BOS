import React from 'react';
import { Ship, Mail, Phone, MapPin, Building2, Calendar, ShieldCheck, Award, Users, CheckCircle } from 'lucide-react';
import { companyInfo } from '../data/companyData';

interface AboutSectionProps {
  lang: 'ID' | 'EN';
}

export const AboutSection: React.FC<AboutSectionProps> = ({ lang }) => {
  return (
    <section id="tentang" className="py-20 bg-slate-950 text-white relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 backdrop-blur-md border border-cyan-400/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-3 shadow-md">
            <Building2 className="w-3.5 h-3.5" />
            <span>{lang === 'ID' ? 'Tentang Perusahaan' : 'About Company'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            PT. BILLION OCEAN SHIPPING <span className="text-cyan-400">( BOS )</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Mengenal lebih dekat operator kapal & mitra logistik maritim terpercaya di Indonesia
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Summary Card */}
          <div className="lg:col-span-5 bg-slate-900/40 backdrop-blur-xl border border-white/12 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center gap-4 pb-6 border-b border-white/10">
              <div className="p-3 bg-gradient-to-br from-cyan-600/80 to-blue-700/80 rounded-xl text-white shadow-lg shadow-cyan-900/40 border border-cyan-400/30 backdrop-blur-md">
                <Ship className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-white">{companyInfo.name}</h3>
                <span className="inline-block mt-0.5 text-xs font-semibold text-cyan-300 bg-cyan-950/70 backdrop-blur-md border border-cyan-800/80 px-2 py-0.5 rounded">
                  Inisial: {companyInfo.shortName}
                </span>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-xs sm:text-sm">
              <div className="flex items-start gap-3 p-3 bg-slate-950/60 backdrop-blur-md rounded-xl border border-white/10">
                <Calendar className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-400 text-xs block">Tahun Didirikan</span>
                  <span className="font-semibold text-white">{companyInfo.established}</span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-slate-950/60 backdrop-blur-md rounded-xl border border-white/10">
                <Mail className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-400 text-xs block">Email Resmi</span>
                  <a href={`mailto:${companyInfo.email}`} className="font-semibold text-amber-300 hover:underline">
                    {companyInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-slate-950/60 backdrop-blur-md rounded-xl border border-white/10">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-400 text-xs block">Telepon Operasional</span>
                  <a href={`tel:${companyInfo.phone}`} className="font-semibold text-emerald-300 hover:underline">
                    {companyInfo.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-slate-950/60 backdrop-blur-md rounded-xl border border-white/10">
                <MapPin className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-400 text-xs block">Alamat Kantor Resmi</span>
                  <p className="font-medium text-slate-200">
                    {companyInfo.address}, {companyInfo.city} - {companyInfo.province}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick highlight list */}
            <div className="mt-6 pt-6 border-t border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>Operator Kapal Berizin Resmi & Terakreditasi</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>Dukungan Tim Ahli & Crew Maritim Berpengalaman</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>Sistem Operasional Terstruktur Sesuai Regulasi IMO</span>
              </div>
            </div>
          </div>

          {/* Right Narrative Description */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-slate-900/40 backdrop-blur-xl border border-white/12 rounded-2xl p-6 sm:p-8 space-y-4 shadow-2xl">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-400" />
                <span>Profil & Komitmen Operasional</span>
              </h3>

              <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
                {companyInfo.descriptionFull.map((paragraph, index) => (
                  <p key={index} className="text-justify">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Value cards below */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl text-center shadow-lg hover:border-cyan-400/40 transition-all">
                <ShieldCheck className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
                <h4 className="font-bold text-sm text-white">Keselamatan (Safety)</h4>
                <p className="text-xs text-slate-400 mt-1">Mengedepankan standar K3 pelayaran internasional</p>
              </div>

              <div className="p-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl text-center shadow-lg hover:border-amber-400/40 transition-all">
                <Award className="w-6 h-6 text-amber-400 mx-auto mb-2" />
                <h4 className="font-bold text-sm text-white">Keandalan (Reliability)</h4>
                <p className="text-xs text-slate-400 mt-1">Jadwal tepat waktu dan komunikasi transparan</p>
              </div>

              <div className="p-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl text-center shadow-lg hover:border-emerald-400/40 transition-all">
                <Users className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
                <h4 className="font-bold text-sm text-white">Integritas (Integrity)</h4>
                <p className="text-xs text-slate-400 mt-1">Mitra jangka panjang yang terpercaya</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
