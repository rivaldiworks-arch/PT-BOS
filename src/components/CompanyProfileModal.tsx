import React, { useState } from 'react';
import { X, Printer, Download, ShieldCheck, Ship, Check, Copy, FileText, ChevronLeft, ChevronRight } from 'lucide-react';
import { companyInfo, legalData, servicesData, cargoData, workflowSteps } from '../data/companyData';

interface CompanyProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CompanyProfileModal: React.FC<CompanyProfileModalProps> = ({ isOpen, onClose }) => {
  const [activePage, setActivePage] = useState<number>(1);
  const totalPages = 8;

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900/60 backdrop-blur-2xl border border-white/15 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl text-white overflow-hidden my-auto">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-slate-950/80 backdrop-blur-md no-print">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-cyan-950/80 border border-cyan-500/30 rounded-lg text-cyan-300">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-white">
                DOKUMEN PROFIL PERUSAHAAN (PDF PREVIEW)
              </h3>
              <p className="text-xs text-slate-400">PT. BILLION OCEAN SHIPPING</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-semibold text-slate-200 border border-white/15 flex items-center gap-1.5 backdrop-blur-md transition-all"
            >
              <Printer className="w-3.5 h-3.5 text-cyan-300" />
              <span className="hidden sm:inline">Cetak / Print PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Page Switcher Bar */}
        <div className="flex items-center justify-between px-6 py-2.5 bg-slate-950/60 border-b border-white/10 text-xs no-print backdrop-blur-md">
          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActivePage(idx + 1)}
                className={`px-2.5 py-1 rounded font-bold transition-all backdrop-blur-md ${
                  activePage === idx + 1
                    ? 'bg-cyan-600 text-white shadow-md'
                    : 'bg-white/5 text-slate-400 hover:bg-white/10 border border-white/5'
                }`}
              >
                Halaman {idx + 1}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              disabled={activePage === 1}
              onClick={() => setActivePage(prev => Math.max(1, prev - 1))}
              className="p-1 bg-white/5 disabled:opacity-40 rounded hover:bg-white/10 border border-white/10"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-slate-300 font-mono text-[11px]">{activePage} / {totalPages}</span>
            <button
              disabled={activePage === totalPages}
              onClick={() => setActivePage(prev => Math.min(totalPages, prev + 1))}
              className="p-1 bg-white/5 disabled:opacity-40 rounded hover:bg-white/10 border border-white/10"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body displaying exact PDF pages */}
        <div className="p-6 overflow-y-auto space-y-8 flex-1 bg-slate-950/90 font-sans">
          
          {/* PAGE 1: COVER */}
          {activePage === 1 && (
            <div className="min-h-[500px] rounded-2xl bg-slate-900/40 backdrop-blur-xl p-12 flex flex-col justify-between border border-cyan-400/30 shadow-2xl relative overflow-hidden text-center">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] bg-[size:16px_16px]" />
              <div className="relative z-10 my-auto space-y-6">
                <Ship className="w-16 h-16 text-cyan-300 mx-auto animate-pulse" />
                <h1 className="text-3xl sm:text-5xl font-black text-white tracking-widest uppercase">
                  COMPANY PROFILE
                </h1>
                <h2 className="text-xl sm:text-3xl font-extrabold text-cyan-300 tracking-wider">
                  PT. BILLION OCEAN SHIPPING
                </h2>
                <p className="text-sm font-semibold text-amber-400 tracking-widest">
                  YOUR PARTNERS SHIPMENT
                </p>
              </div>
              <div className="relative z-10 pt-8 border-t border-white/10 text-xs text-slate-400 flex justify-between">
                <span>Dokumen Resmi Perusahaan</span>
                <span>Tahun 2024 - 2026</span>
              </div>
            </div>
          )}

          {/* PAGE 2: ABOUT & DESCRIPTION */}
          {activePage === 2 && (
            <div className="bg-slate-900/40 backdrop-blur-xl rounded-2xl p-8 border border-white/12 space-y-6 shadow-2xl">
              <div className="border-b border-white/10 pb-4 flex justify-between items-center">
                <h2 className="text-xl font-bold text-cyan-300 uppercase">
                  PT. BILLION OCEAN SHIPPING
                </h2>
                <span className="text-xs bg-white/5 backdrop-blur-md text-slate-400 px-2.5 py-1 rounded font-mono border border-white/10">Halaman 2</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                <div className="bg-slate-950/60 backdrop-blur-md p-5 rounded-xl border border-white/10 space-y-3">
                  <h3 className="font-bold text-white text-sm text-amber-400 uppercase">TENTANG PERUSAHAAN</h3>
                  <p><strong className="text-slate-400">Nama Perusahaan:</strong> PT. BILLION OCEAN SHIPPING ( BOS )</p>
                  <p><strong className="text-slate-400">Didirikan:</strong> 2024</p>
                  <p><strong className="text-slate-400">Email:</strong> {companyInfo.email}</p>
                  <p><strong className="text-slate-400">Telepon:</strong> {companyInfo.phone}</p>
                </div>

                <div className="bg-slate-950/60 backdrop-blur-md p-5 rounded-xl border border-white/10 space-y-3">
                  <h3 className="font-bold text-white text-sm text-cyan-300 uppercase">DESKRIPSI RINGKAS</h3>
                  <p className="text-slate-300 leading-relaxed text-justify">
                    PT. Billion Ocean Shipping adalah perusahaan yang bergerak di bidang perkapalan sebagai operator kapal. Kami berkomitmen untuk memberikan layanan transportasi laut yang aman, efisien, dan terpercaya guna mendukung kebutuhan logistik dan distribusi di berbagai wilayah di Indonesia.
                  </p>
                </div>
              </div>

              <div className="bg-slate-950/60 backdrop-blur-md p-5 rounded-xl border border-white/10 space-y-3 text-xs text-slate-300 leading-relaxed">
                <h3 className="font-bold text-white text-sm text-emerald-400 uppercase">RINGKASAN PROFIL PERUSAHAAN</h3>
                {companyInfo.descriptionFull.map((p, i) => (
                  <p key={i} className="text-justify">{p}</p>
                ))}
              </div>
            </div>
          )}

          {/* PAGE 3: LEGALITAS */}
          {activePage === 3 && (
            <div className="bg-slate-900/40 backdrop-blur-xl rounded-2xl p-8 border border-white/12 space-y-6 shadow-2xl">
              <div className="border-b border-white/10 pb-4 flex justify-between items-center">
                <h2 className="text-xl font-bold text-emerald-400 uppercase">
                  LEGALITAS PERUSAHAAN
                </h2>
                <span className="text-xs bg-white/5 backdrop-blur-md text-slate-400 px-2.5 py-1 rounded font-mono border border-white/10">Halaman 3</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="bg-slate-950/60 backdrop-blur-md p-4 rounded-xl border border-white/10 space-y-2">
                  <h3 className="font-bold text-cyan-300 text-sm">1. DATA LEGALITAS PERUSAHAAN</h3>
                  <p><strong className="text-slate-400">NAMA PT:</strong> BILLION OCEAN SHIPPING</p>
                  <p><strong className="text-slate-400">Bentuk Usaha:</strong> Perseroan Terbatas (PT)</p>
                  <p><strong className="text-slate-400">Tahun Berdiri:</strong> 2024</p>
                </div>

                <div className="bg-slate-950/60 backdrop-blur-md p-4 rounded-xl border border-white/10 space-y-2">
                  <h3 className="font-bold text-amber-400 text-sm">2. PERIZINAN & DOKUMEN RESMI</h3>
                  <p><strong className="text-slate-400">NIB:</strong> {legalData.nib}</p>
                  <p><strong className="text-slate-400">Akta:</strong> {legalData.akta} ({legalData.aktaDate})</p>
                  <p><strong className="text-slate-400">SK Kemenkumham:</strong> {legalData.skKemenkumham}</p>
                  <p><strong className="text-slate-400">NPWP:</strong> {legalData.npwp}</p>
                  <p><strong className="text-slate-400">SIUP/KBLI:</strong> {legalData.siupKbli}</p>
                  <p><strong className="text-slate-400">Alamat Kantor:</strong> {companyInfo.address}, Tangerang - Banten</p>
                </div>

                <div className="bg-slate-950/60 backdrop-blur-md p-4 rounded-xl border border-white/10 space-y-2">
                  <h3 className="font-bold text-emerald-400 text-sm">3. KEPATUHAN & STANDAR</h3>
                  <p className="text-slate-300">PT. Billion Ocean Shipping berkomitmen menjalankan kegiatan usaha sesuai peraturan Indonesia, mengedepankan:</p>
                  <ul className="list-disc list-inside space-y-1 text-slate-300">
                    {legalData.compliancePrinciples.map((cp, idx) => (
                      <li key={idx}>{cp}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* PAGE 4: VISI MISI */}
          {activePage === 4 && (
            <div className="bg-slate-900/40 backdrop-blur-xl rounded-2xl p-8 border border-white/12 space-y-6 shadow-2xl">
              <div className="border-b border-white/10 pb-4 flex justify-between items-center">
                <h2 className="text-xl font-bold text-amber-400 uppercase">
                  VISI & MISI PERUSAHAAN
                </h2>
                <span className="text-xs bg-white/5 backdrop-blur-md text-slate-400 px-2.5 py-1 rounded font-mono border border-white/10">Halaman 4</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-slate-950/60 backdrop-blur-md p-4 rounded-xl border border-white/10 space-y-2">
                  <h3 className="font-bold text-cyan-300 text-sm">Menjadi Terpercaya</h3>
                  <p className="text-slate-400 text-[11px]">Dikenal karena integritas, konsistensi layanan, reputasi baik.</p>
                </div>
                <div className="bg-slate-950/60 backdrop-blur-md p-4 rounded-xl border border-white/10 space-y-2">
                  <h3 className="font-bold text-amber-400 text-sm">Unggul Dalam Operasional</h3>
                  <p className="text-slate-400 text-[11px]">Standar kerja tinggi, efisiensi, dan profesionalisme.</p>
                </div>
                <div className="bg-slate-950/60 backdrop-blur-md p-4 rounded-xl border border-white/10 space-y-2">
                  <h3 className="font-bold text-emerald-400 text-sm">Berkolaborasi</h3>
                  <p className="text-slate-400 text-[11px]">Adaptif dan kolaboratif dengan klien, vendor, & stakeholder.</p>
                </div>
                <div className="bg-slate-950/60 backdrop-blur-md p-4 rounded-xl border border-white/10 space-y-2">
                  <h3 className="font-bold text-indigo-400 text-sm">Berperan Strategis</h3>
                  <p className="text-slate-400 text-[11px]">Mendukung logistik maritim dan pertumbuhan ekonomi.</p>
                </div>
              </div>
            </div>
          )}

          {/* PAGE 5: LAYANAN UTAMA */}
          {activePage === 5 && (
            <div className="bg-slate-900/40 backdrop-blur-xl rounded-2xl p-8 border border-white/12 space-y-6 shadow-2xl">
              <div className="border-b border-white/10 pb-4 flex justify-between items-center">
                <h2 className="text-xl font-bold text-cyan-300 uppercase">
                  LAYANAN UTAMA
                </h2>
                <span className="text-xs bg-white/5 backdrop-blur-md text-slate-400 px-2.5 py-1 rounded font-mono border border-white/10">Halaman 5</span>
              </div>

              <div className="space-y-4 text-xs">
                {servicesData.map((svc, idx) => (
                  <div key={svc.id} className="bg-slate-950/60 backdrop-blur-md p-4 rounded-xl border border-white/10 space-y-2">
                    <h3 className="font-bold text-white text-sm">0{idx + 1}. {svc.title} ({svc.subtitle})</h3>
                    <p className="text-slate-300">{svc.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PAGE 6: JENIS MUATAN MINERAL */}
          {activePage === 6 && (
            <div className="bg-slate-900/40 backdrop-blur-xl rounded-2xl p-8 border border-white/12 space-y-6 shadow-2xl">
              <div className="border-b border-white/10 pb-4 flex justify-between items-center">
                <h2 className="text-xl font-bold text-amber-400 uppercase">
                  JENIS MUATAN MINERAL & STANDAR PENANGANAN
                </h2>
                <span className="text-xs bg-white/5 backdrop-blur-md text-slate-400 px-2.5 py-1 rounded font-mono border border-white/10">Halaman 6</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="space-y-2">
                  <h3 className="font-bold text-white text-sm">Jenis Muatan Mineral:</h3>
                  {cargoData.map((c, i) => (
                    <div key={c.id} className="p-2.5 bg-slate-950/60 backdrop-blur-md rounded-lg border border-white/10">
                      <span className="font-bold text-amber-400 mr-2">0{i+1}. {c.name}</span>
                      <p className="text-slate-400 text-[11px] mt-0.5">{c.description}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-slate-950/60 backdrop-blur-md p-4 rounded-xl border border-white/10 space-y-2">
                  <h3 className="font-bold text-emerald-400 text-sm">Standar Penanganan Mineral:</h3>
                  <ol className="list-decimal list-inside space-y-2 text-slate-300">
                    <li>Kepatuhan tahap regulasi IMO (International Maritime Organization)</li>
                    <li>Pengendalian risiko liquefaction dan keselamatan muatan (insurance)</li>
                    <li>Monitoring Kondisi muatan selama pelayaran</li>
                    <li>Prosedur loading & unloading yang aman dan efisien</li>
                  </ol>
                </div>
              </div>
            </div>
          )}

          {/* PAGE 7: FLOW CHART OPERASIONAL */}
          {activePage === 7 && (
            <div className="bg-slate-900/40 backdrop-blur-xl rounded-2xl p-8 border border-white/12 space-y-6 shadow-2xl">
              <div className="border-b border-white/10 pb-4 flex justify-between items-center">
                <h2 className="text-xl font-bold text-cyan-300 uppercase">
                  FLOW CHART OPERASIONAL ALUR PROSES PENGIRIMAN
                </h2>
                <span className="text-xs bg-white/5 backdrop-blur-md text-slate-400 px-2.5 py-1 rounded font-mono border border-white/10">Halaman 7</span>
              </div>

              <div className="p-6 bg-slate-950/60 backdrop-blur-md rounded-xl border border-white/10 text-center space-y-4">
                <p className="text-xs text-amber-400 font-mono font-bold">ALUR PROSES PENGIRIMAN:</p>
                <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold text-white">
                  {workflowSteps.map((ws, i) => (
                    <React.Fragment key={ws.step}>
                      <span className="bg-white/5 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-lg text-cyan-300">
                        {ws.code}
                      </span>
                      {i < workflowSteps.length - 1 && <span className="text-amber-400 font-mono">&rarr;</span>}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* PAGE 8: THANK YOU & COVER END */}
          {activePage === 8 && (
            <div className="min-h-[450px] rounded-2xl bg-slate-900/40 backdrop-blur-xl p-12 border border-white/12 flex flex-col items-center justify-center text-center space-y-6 shadow-2xl">
              <Ship className="w-16 h-16 text-cyan-300" />
              <h1 className="text-3xl font-black text-white tracking-widest">
                PT. BILLION OCEAN SHIPPING
              </h1>
              <p className="text-sm font-semibold text-amber-400 tracking-widest uppercase">
                YOUR PARTNERS SHIPMENT
              </p>
              <div className="pt-6 border-t border-white/10">
                <h2 className="text-4xl font-extrabold text-white tracking-wider">
                  THANK YOU
                </h2>
                <p className="text-xs text-slate-400 mt-2">Email: {companyInfo.email} | Telp: {companyInfo.phone}</p>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-white/10 bg-slate-950/80 backdrop-blur-md flex justify-between items-center text-xs text-slate-400 no-print">
          <span>PT. Billion Ocean Shipping Profile Document</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white/5 hover:bg-white/10 text-slate-200 font-semibold rounded-lg border border-white/10 transition-colors"
          >
            Tutup Pratinjau
          </button>
        </div>

      </div>
    </div>
  );
};
