import React, { useState } from 'react';
import { Mail, Phone, MapPin, Building2, Send, CheckCircle2, Clock, Globe } from 'lucide-react';
import { companyInfo, legalData } from '../data/companyData';

interface ContactSectionProps {
  lang: 'ID' | 'EN';
}

export const ContactSection: React.FC<ContactSectionProps> = ({ lang }) => {
  const [sent, setSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <section id="kontak" className="py-20 bg-slate-950 text-white relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 backdrop-blur-md border border-cyan-400/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-3 shadow-md">
            <Mail className="w-3.5 h-3.5" />
            <span>{lang === 'ID' ? 'Hubungi Perusahaan' : 'Contact Us'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            KONTAK & KANTOR PUSAT
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Tim PT. Billion Ocean Shipping siap melayani kebutuhan transportasi laut & sewa kapal Anda 24/7.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Contact Details Card */}
          <div className="lg:col-span-5 bg-slate-900/40 backdrop-blur-xl border border-white/12 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Building2 className="w-5 h-5 text-cyan-300" />
              <span>PT. BILLION OCEAN SHIPPING ( BOS )</span>
            </h3>

            <div className="space-y-4 text-xs sm:text-sm">
              <div className="p-4 bg-slate-950/60 backdrop-blur-md rounded-xl border border-white/10 flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-white mb-0.5">Alamat Kantor Resmi</h4>
                  <p className="text-slate-300 leading-relaxed">
                    {companyInfo.address}
                  </p>
                  <p className="text-slate-400 text-xs">
                    {companyInfo.city} - {companyInfo.province}, Indonesia
                  </p>
                </div>
              </div>

              <div className="p-4 bg-slate-950/60 backdrop-blur-md rounded-xl border border-white/10 flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-white mb-0.5">Email Operasional</h4>
                  <a href={`mailto:${companyInfo.email}`} className="text-amber-300 hover:underline font-medium">
                    {companyInfo.email}
                  </a>
                </div>
              </div>

              <div className="p-4 bg-slate-950/60 backdrop-blur-md rounded-xl border border-white/10 flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-white mb-0.5">Telepon & WhatsApp</h4>
                  <a href={`tel:${companyInfo.phone}`} className="text-emerald-300 hover:underline font-medium block">
                    {companyInfo.phone}
                  </a>
                </div>
              </div>

              <div className="p-4 bg-slate-950/60 backdrop-blur-md rounded-xl border border-white/10 flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-white mb-0.5">Jam Operasional Kantor</h4>
                  <p className="text-slate-300">Senin - Jumat: 08:00 - 17:00 WIB</p>
                  <p className="text-cyan-300 text-xs font-semibold mt-0.5">Monitoring Layanan Kapal & Emergensi: 24/7</p>
                </div>
              </div>
            </div>

            {/* Interactive Map Visual Mockup */}
            <div className="p-4 bg-slate-950/60 backdrop-blur-md rounded-xl border border-white/10 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-semibold text-slate-200">Lokasi Tangerang - Banten</span>
                <Globe className="w-3.5 h-3.5 text-cyan-300" />
              </div>
              <div className="h-28 rounded-lg bg-slate-900/60 border border-white/10 flex items-center justify-center relative overflow-hidden text-center p-4">
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-950/40 via-slate-900/40 to-indigo-950/40" />
                <div className="relative z-10">
                  <MapPin className="w-6 h-6 text-cyan-300 mx-auto mb-1 animate-bounce" />
                  <p className="text-xs font-bold text-white">JL. Permata Sari Block B 17A Lt. II</p>
                  <p className="text-[10px] text-slate-400">Tangerang - Banten</p>
                </div>
              </div>
            </div>

          </div>

          {/* Contact Direct Form */}
          <div className="lg:col-span-7 bg-slate-900/40 backdrop-blur-xl border border-white/12 rounded-2xl p-6 sm:p-8 shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-6">
              Kirim Pesan Langsung
            </h3>

            {sent ? (
              <div className="p-6 bg-emerald-950/80 border border-emerald-500/30 rounded-2xl text-center space-y-3 backdrop-blur-md animate-in fade-in duration-300">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="text-lg font-bold text-white">Pesan Anda Terkirim!</h4>
                <p className="text-xs text-emerald-200">
                  Terima kasih telah menghubungi PT. Billion Ocean Shipping. Tim kami akan merespons pesan Anda ke email/telepon yang diberikan.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Nama Lengkap <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Bapak Hendra"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-950/60 backdrop-blur-md border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-400/60 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Email Klien <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. hendra@perusahaan.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-950/60 backdrop-blur-md border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-400/60 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Nomor Telepon / WA <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 087888988599"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-950/60 backdrop-blur-md border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-400/60 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Subjek Pesan
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Kerjasama Pengangkutan Batu Bara"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-950/60 backdrop-blur-md border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-400/60 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Pesan / Pertanyaan <span className="text-cyan-400">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tuliskan detail pertanyaan atau kebutuhan transportasi laut Anda..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-950/60 backdrop-blur-md border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-400/60 transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-semibold text-sm rounded-xl shadow-lg border border-cyan-400/30 backdrop-blur-md flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
                >
                  <Send className="w-4 h-4" />
                  <span>Kirim Pesan Ke Operasional BOS</span>
                </button>

              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
