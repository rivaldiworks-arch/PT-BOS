import React, { useState } from 'react';
import { Calculator, Send, Phone, Mail, Check, Copy, Ship, Compass, ArrowRight, RefreshCw } from 'lucide-react';
import { companyInfo } from '../data/companyData';
import { QuoteInquiry } from '../types';

interface InquiryCalculatorProps {
  lang: 'ID' | 'EN';
}

export const InquiryCalculator: React.FC<InquiryCalculatorProps> = ({ lang }) => {
  const [inquiry, setInquiry] = useState<QuoteInquiry>({
    clientName: '',
    companyName: '',
    email: '',
    phone: '',
    serviceType: 'Transportasi Laut Barang (Sea Freight)',
    cargoType: 'Coal Bulk Cargo (Batu Bara)',
    charterType: 'Freight Charter (FC)',
    loadingPort: 'Pelabuhan Muat (e.g. Samarinda)',
    dischargePort: 'Pelabuhan Bongkar (e.g. Cirebon)',
    estimatedQuantity: '10.000 Metric Ton',
    laycanDate: '2026-08-01',
    notes: 'Kebutuhan pengangkutan curah batu bara rutin bulanan.'
  });

  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const generateWhatsAppMessage = () => {
    const text = `*FORM PERMINTAAN PENAWARAN (INQUIRY QUOTE)*
*PT. BILLION OCEAN SHIPPING*
--------------------------------------------------
*Nama Klien*: ${inquiry.clientName || '-'}
*Perusahaan*: ${inquiry.companyName || '-'}
*Telepon/WA*: ${inquiry.phone || '-'}
*Email*: ${inquiry.email || '-'}

*Layanan Requested*: ${inquiry.serviceType}
*Jenis Kargo*: ${inquiry.cargoType}
*Skema Charter*: ${inquiry.charterType}
*Pelabuhan Muat (POL)*: ${inquiry.loadingPort}
*Pelabuhan Bongkar (POD)*: ${inquiry.dischargePort}
*Estimasi Kuantitas*: ${inquiry.estimatedQuantity}
*Target Laycan*: ${inquiry.laycanDate}
*Catatan Khusus*: ${inquiry.notes}
--------------------------------------------------
Mohon penawaran harga & ketersediaan armada kapal dari PT. Billion Ocean Shipping. Terima kasih!`;

    return encodeURIComponent(text);
  };

  const handleCopySummary = () => {
    const text = decodeURIComponent(generateWhatsAppMessage());
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="kalkulator" className="py-20 bg-slate-950 text-white relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 backdrop-blur-md border border-cyan-400/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-3 shadow-md">
            <Calculator className="w-3.5 h-3.5" />
            <span>{lang === 'ID' ? 'Kalkulator & Form Penawaran' : 'Quote Inquiry Generator'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            ESTIMASI & PERMINTAAN PENAWARAN
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Isi formulir spesifikasi muatan di bawah ini untuk menerima penawaran harga resmi (Freight Quote / Charter Rate) dari PT. Billion Ocean Shipping.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Form */}
          <div className="lg:col-span-7 bg-slate-900/40 backdrop-blur-xl border border-white/12 rounded-2xl p-6 sm:p-8 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Nama Kontak <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Budi Santoso"
                    value={inquiry.clientName}
                    onChange={(e) => setInquiry({ ...inquiry, clientName: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-950/60 backdrop-blur-md border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-400/60 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Nama Perusahaan / PT <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. PT. Nusantara Energy"
                    value={inquiry.companyName}
                    onChange={(e) => setInquiry({ ...inquiry, companyName: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-950/60 backdrop-blur-md border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-400/60 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    No. Telepon / WhatsApp <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 08123456789"
                    value={inquiry.phone}
                    onChange={(e) => setInquiry({ ...inquiry, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-950/60 backdrop-blur-md border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-400/60 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Email Klien
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. logistik@nusantaraenergy.com"
                    value={inquiry.email}
                    onChange={(e) => setInquiry({ ...inquiry, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-950/60 backdrop-blur-md border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-400/60 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Jenis Layanan
                  </label>
                  <select
                    value={inquiry.serviceType}
                    onChange={(e) => setInquiry({ ...inquiry, serviceType: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-950/80 backdrop-blur-md border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-400/60 transition-colors"
                  >
                    <option value="Transportasi Laut Barang (Sea Freight)" className="bg-slate-900 text-white">Transportasi Laut Barang (Sea Freight)</option>
                    <option value="Charter Kapal (Sewa Kapal)" className="bg-slate-900 text-white">Charter Kapal (Sewa Kapal)</option>
                    <option value="Operasional Kapal (Ship Operation)" className="bg-slate-900 text-white">Operasional Kapal (Ship Operation)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Jenis Muatan Mineral / Kargo
                  </label>
                  <select
                    value={inquiry.cargoType}
                    onChange={(e) => setInquiry({ ...inquiry, cargoType: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-950/80 backdrop-blur-md border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-400/60 transition-colors"
                  >
                    <option value="Coal Bulk Cargo (Batu Bara)" className="bg-slate-900 text-white">Coal Bulk Cargo (Batu Bara)</option>
                    <option value="Nickel Ore Bulk" className="bg-slate-900 text-white">Nickel Ore Bulk</option>
                    <option value="Bauksit Bulk Cargo" className="bg-slate-900 text-white">Bauksit Bulk Cargo</option>
                    <option value="Pasir Silica Bulk" className="bg-slate-900 text-white">Pasir Silica Bulk</option>
                    <option value="Biji Besi (Iron Ore)" className="bg-slate-900 text-white">Biji Besi (Iron Ore)</option>
                    <option value="Kargo Umum / General Freight" className="bg-slate-900 text-white">Kargo Umum / General Freight</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Skema Charter
                  </label>
                  <select
                    value={inquiry.charterType}
                    onChange={(e) => setInquiry({ ...inquiry, charterType: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-950/80 backdrop-blur-md border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-400/60 transition-colors"
                  >
                    <option value="Freight Charter (FC)" className="bg-slate-900 text-white">Freight Charter (FC)</option>
                    <option value="Time Charter (TC)" className="bg-slate-900 text-white">Time Charter (TC)</option>
                    <option value="Spot Charter" className="bg-slate-900 text-white">Spot Charter</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Pelabuhan Muat (POL)
                  </label>
                  <input
                    type="text"
                    value={inquiry.loadingPort}
                    onChange={(e) => setInquiry({ ...inquiry, loadingPort: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-950/60 backdrop-blur-md border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-400/60 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Pelabuhan Bongkar (POD)
                  </label>
                  <input
                    type="text"
                    value={inquiry.dischargePort}
                    onChange={(e) => setInquiry({ ...inquiry, dischargePort: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-950/60 backdrop-blur-md border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-400/60 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Estimasi Kuantitas / Tonase
                  </label>
                  <input
                    type="text"
                    value={inquiry.estimatedQuantity}
                    onChange={(e) => setInquiry({ ...inquiry, estimatedQuantity: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-950/60 backdrop-blur-md border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-400/60 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Target Laycan (Tanggal Kesiapan)
                  </label>
                  <input
                    type="date"
                    value={inquiry.laycanDate}
                    onChange={(e) => setInquiry({ ...inquiry, laycanDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-950/60 backdrop-blur-md border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-400/60 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Catatan Tambahan / Spesifikasi Khusus
                </label>
                <textarea
                  rows={2}
                  value={inquiry.notes}
                  onChange={(e) => setInquiry({ ...inquiry, notes: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-950/60 backdrop-blur-md border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-400/60 transition-colors"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://wa.me/${companyInfo.whatsappNumber}?text=${generateWhatsAppMessage()}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 bg-emerald-600/90 hover:bg-emerald-500 text-white font-semibold text-xs rounded-xl shadow-lg border border-emerald-400/30 backdrop-blur-md flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
                >
                  <Phone className="w-4 h-4" />
                  <span>Kirim via WhatsApp Direct</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="py-3 px-4 bg-white/5 hover:bg-white/10 text-slate-200 font-semibold text-xs rounded-xl border border-white/15 backdrop-blur-md flex items-center justify-center gap-2 transition-all"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Tersalin!' : 'Salin Summary'}</span>
                </button>
              </div>

            </form>
          </div>

          {/* Right Live Preview Sheet */}
          <div className="lg:col-span-5 bg-slate-900/40 backdrop-blur-xl border border-white/12 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <Ship className="w-5 h-5 text-cyan-300" />
                  <h3 className="font-bold text-sm text-white">Ringkasan Permintaan Kargo</h3>
                </div>
                <span className="text-[10px] font-bold uppercase bg-cyan-950/80 text-cyan-300 border border-cyan-500/30 px-2 py-0.5 rounded backdrop-blur-md">
                  Live Preview
                </span>
              </div>

              <div className="bg-slate-950/60 backdrop-blur-md p-4 rounded-xl border border-white/10 font-mono text-xs text-slate-300 space-y-2 whitespace-pre-wrap leading-relaxed">
                <p className="text-cyan-300 font-bold">PT. BILLION OCEAN SHIPPING</p>
                <p className="text-amber-400 text-[11px] font-bold">INQUIRY QUOTE SUMMARY</p>
                <hr className="border-white/10 my-1" />
                <p>Klien: <span className="text-white font-semibold">{inquiry.clientName || '[Nama Anda]'}</span></p>
                <p>Perusahaan: <span className="text-white font-semibold">{inquiry.companyName || '[Perusahaan]'}</span></p>
                <p>No HP/WA: <span className="text-white font-semibold">{inquiry.phone || '[No HP]'}</span></p>
                <p>Layanan: <span className="text-cyan-300">{inquiry.serviceType}</span></p>
                <p>Muatan: <span className="text-amber-300">{inquiry.cargoType}</span></p>
                <p>Charter: <span className="text-emerald-300">{inquiry.charterType}</span></p>
                <p>Rute: <span className="text-white">{inquiry.loadingPort} &rarr; {inquiry.dischargePort}</span></p>
                <p>Tonase: <span className="text-white">{inquiry.estimatedQuantity}</span></p>
                <p>Laycan: <span className="text-slate-300">{inquiry.laycanDate}</span></p>
                {inquiry.notes && <p className="text-slate-400 text-[10px] italic">Notes: {inquiry.notes}</p>}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 space-y-2 text-xs text-slate-400">
              <p className="flex items-center gap-1.5 text-emerald-400 font-medium">
                <Check className="w-4 h-4" />
                <span>Respon penawaran cepat dalam waktu &lt; 24 jam kerja.</span>
              </p>
              <p>Email alternatif: <a href={`mailto:${companyInfo.email}`} className="text-amber-300 underline">{companyInfo.email}</a></p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
