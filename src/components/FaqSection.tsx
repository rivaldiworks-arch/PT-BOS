import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Search, Ship, ShieldCheck, FileText, Anchor, MessageSquare, Phone, ArrowRight } from 'lucide-react';
import { companyInfo } from '../data/companyData';

interface FaqSectionProps {
  lang: 'ID' | 'EN';
}

interface FaqItem {
  id: string;
  category: 'charter' | 'cargo' | 'quote' | 'operations';
  questionID: string;
  questionEN: string;
  answerID: string;
  answerEN: string;
  tags: string[];
}

const faqData: FaqItem[] = [
  {
    id: 'charter-types',
    category: 'charter',
    questionID: 'Apa saja skema sewa (charter) kapal yang disediakan oleh PT. Billion Ocean Shipping?',
    questionEN: 'What vessel chartering options are provided by PT. Billion Ocean Shipping?',
    answerID: 'Kami menyediakan 3 skema charter fleksibel sesuai kebutuhan bisnis Anda:\n\n1. Time Charter (TC): Sewa kapal berbasis jangka waktu (misal: 6 bulan - 1 tahun) di mana kapal dan kru kami siapkan sepenuhnya untuk operasional rute Anda.\n2. Freight Charter (FC): Sewa berbasis volume/kuantitas muatan per tonase atau per trip dari pelabuhan muat ke pelabuhan bongkar.\n3. Spot Charter: Sewa kapal spontan untuk pengiriman tunggal (single voyage) dengan ketersediaan armada cepat.',
    answerEN: 'We provide 3 flexible charter options tailored to your logistics needs:\n\n1. Time Charter (TC): Time-based vessel hire (e.g. 6 months - 1 year) with full vessel crew and technical operations handled by BOS.\n2. Freight Charter (FC): Tonnage-based or per-trip rate contract from loading port to discharge port.\n3. Spot Charter: On-demand single voyage charter for rapid, flexible cargo shipments.',
    tags: ['Charter', 'Time Charter', 'Freight Charter', 'Spot Charter', 'Sewa Kapal'],
  },
  {
    id: 'mineral-cargoes',
    category: 'cargo',
    questionID: 'Komoditas mineral apa saja yang dapat diangkut oleh armada BOS?',
    questionEN: 'Which bulk mineral commodities can be transported by BOS vessels?',
    answerID: 'Spesialisasi utama kami fokus pada komoditas tambang dan energi Indonesia, meliputi:\n• Batu Bara (Coal Bulk Cargo)\n• Bijih Nikel (Nickel Ore Bulk)\n• Bauksit (Bauxite Bulk)\n• Pasir Silica (Silica Sand)\n• Biji Besi (Iron Ore)\n• Kargo Umum & Material Konstruksi (General Freight)',
    answerEN: 'Our core expertise focuses on Indonesian mining and energy bulk minerals, including:\n• Coal Bulk Cargo\n• Nickel Ore Bulk\n• Bauxite Bulk Cargo\n• Silica Sand Bulk\n• Iron Ore Bulk\n• General Freight & Construction Material',
    tags: ['Batu Bara', 'Nikel', 'Bauksit', 'Silica', 'Mineral', 'Cargo'],
  },
  {
    id: 'liquefaction-safety',
    category: 'cargo',
    questionID: 'Bagaimana BOS menjamin keselamatan muatan nikel dari bahaya Liquefaction?',
    questionEN: 'How does BOS ensure safety against Nickel Ore Liquefaction?',
    answerID: 'Pengangkutan nikel curah mengacu secara ketat pada regulasi IMO (International Maritime Organization) & IMSBC Code. Setiap muatan nikel wajib melalui:\n1. Pengujian Kadar Air (Moisture Content/MC) dan Transportable Moisture Limit (TML) oleh surveyor independen bersertifikat sebelum muat.\n2. Pemeriksaan kondisi palka, bilge pump system, dan kestabilan kargo.\n3. Monitoring harian selama pelayaran untuk mencegah pergeseran muatan.',
    answerEN: 'Nickel bulk transportation strictly complies with IMO & IMSBC Code standards. Every shipment undergoes:\n1. Moisture Content (MC) and Transportable Moisture Limit (TML) testing by independent certified surveyors prior to loading.\n2. Cargo hold, bilge pump system, and vessel stability inspections.\n3. Continuous daily cargo condition monitoring throughout transit.',
    tags: ['Liquefaction', 'IMSBC Code', 'IMO Safety', 'Nickel Ore', 'Surveyor'],
  },
  {
    id: 'quote-requirements',
    category: 'quote',
    questionID: 'Informasi apa yang dibutuhkan untuk mendapatkan estimasi penawaran (Freight Quote)?',
    questionEN: 'What information is needed to receive an accurate Freight Quote?',
    answerID: 'Untuk mendapatkan harga penawaran resmi dengan cepat (< 24 jam), mohon siapkan data berikut:\n1. Jenis Komoditas (contoh: Coal 5.000 GAR atau Nickel Ore)\n2. Estimasi Kuantitas/Tonase Muatan (Ton/WMT/MT)\n3. Pelabuhan Muat (Loading Port / Jetty) & Pelabuhan Bongkar (Discharge Port)\n4. Tanggal Laycan (Rentang tanggal ketersediaan kargo)\n5. Skema Sewa (Freight Charter / Time Charter / Spot Charter)\n\nAnda dapat mengisi formulir di menu Kalkulator Quote pada website ini.',
    answerEN: 'For a swift formal quotation (< 24 hours), please prepare the following details:\n1. Commodity Type (e.g. Coal 5,000 GAR or Nickel Ore)\n2. Estimated Tonnage/Quantity (Ton / WMT / MT)\n3. Loading Port (Jetty) & Discharge Port\n4. Target Laycan Window (Cargo readiness date)\n5. Preferred Charter Scheme (Freight Charter / Time Charter / Spot Charter)\n\nYou can easily use our interactive Quote Calculator form on this website.',
    tags: ['Quote', 'Freight Rate', 'Laycan', 'Jetty', 'Estimasi Biaya'],
  },
  {
    id: 'laycan-demurrage',
    category: 'operations',
    questionID: 'Apa yang dimaksud dengan Laycan dan bagaimana aturan Demurrage / Despatch?',
    questionEN: 'What is Laycan and how are Demurrage / Despatch conditions regulated?',
    answerID: '• Laycan (Laydays & Cancelling Date): Rentang periode tanggal di mana kapal harus tiba dan siap muat di pelabuhan muat.\n• Notice of Readiness (NOR): Tender kesiapan kapal yang disampaikan nahkoda saat sandar/anchorage.\n• Demurrage & Despatch: Dikenakan sesuai kesepakatan Charter Party (C/P) jika proses pemuatan/pembongkaran melebihi atau lebih cepat dari alokasi laytime yang disepakati.',
    answerEN: '• Laycan (Laydays & Cancelling Date): The agreed date window when the vessel must arrive and present Notice of Readiness (NOR) at the loading port.\n• Notice of Readiness (NOR): Formal notice submitted by the Master upon vessel arrival.\n• Demurrage & Despatch: Applied according to Charter Party (C/P) terms if loading/discharging exceeds or finishes ahead of laytime allowance.',
    tags: ['Laycan', 'Demurrage', 'Despatch', 'NOR', 'Charter Party'],
  },
  {
    id: 'routes-cabotage',
    category: 'operations',
    questionID: 'Wilayah mana saja yang menjadi rute operasional PT. Billion Ocean Shipping?',
    questionEN: 'Which regions and routes are covered by BOS maritime operations?',
    answerID: 'Kami melayani rute pelayaran antar-pulau di seluruh perairan Indonesia (Cabotage Principle), menghubungkan pusat pertambangan utama seperti Kalimantan (Samarinda, Banjarmasin, Taboneo), Sulawesi (Morowali, Kendari, Kolaka), Halmahera/Maluku Utara ke Java (Cilegon, Jepara, Gresik) serta pusat smelter & PLTU nasional.',
    answerEN: 'We operate extensive inter-island maritime routes across Indonesian territorial waters under the Cabotage Principle. Connecting major mining hubs in Kalimantan, Sulawesi (Morowali, Kendari), Halmahera, Maluku to Java ports, power plants (PLTU), and industrial smelters.',
    tags: ['Rute Pelayaran', 'Cabotage', 'Kalimantan', 'Sulawesi', 'Halmahera', 'Jawa'],
  },
  {
    id: 'insurance-protection',
    category: 'operations',
    questionID: 'Apakah kapal dan kargo dilindungi oleh asuransi maritim?',
    questionEN: 'Are vessels and cargo protected under maritime insurance policies?',
    answerID: 'Ya, seluruh armada operasional kami terlindungi oleh P&I Club (Protection & Indemnity) serta Hull & Machinery (H&M) Insurance. Kami juga memfasilitasi koordinasi Marine Cargo Insurance bagi pemilik kargo guna menjamin keamanan finansial total selama pengiriman.',
    answerEN: 'Yes, all our operational vessels are backed by international P&I Club (Protection & Indemnity) and Hull & Machinery (H&M) coverage. We also facilitate Marine Cargo Insurance coordination for charterers to ensure comprehensive risk mitigation.',
    tags: ['Asuransi', 'P&I Club', 'Hull Machinery', 'Marine Cargo Insurance'],
  },
  {
    id: 'tracking-monitoring',
    category: 'operations',
    questionID: 'Bagaimana pemilik kargo dapat memantau posisi kapal dan status muatan?',
    questionEN: 'How can cargo owners monitor vessel position and shipment progress?',
    answerID: 'Tim Marine Operations Center BOS beroperasi 24/7 dan memberikan Daily Noon Report (Laporan Posisi Harian) secara rutin via Email/WhatsApp, mencakup koordinat GPS kapal, estimasi tiba (ETA), kondisi cuaca laut, serta status pemuatan/pembongkaran di pelabuhan.',
    answerEN: 'Our 24/7 Marine Operations Center provides daily automated and direct Noon Position Reports via Email and WhatsApp, tracking exact vessel GPS coordinates, ETA updates, weather conditions, and port loading/unloading progress.',
    tags: ['Tracking', 'Daily Report', 'GPS', 'ETA', 'Monitoring 24/7'],
  }
];

export const FaqSection: React.FC<FaqSectionProps> = ({ lang }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'charter' | 'cargo' | 'quote' | 'operations'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>('charter-types');

  const categories = [
    { id: 'all', nameID: 'Semua Pertanyaan', nameEN: 'All Questions' },
    { id: 'charter', nameID: 'Sewa Kapal (Charter)', nameEN: 'Vessel Charter' },
    { id: 'cargo', nameID: 'Muatan Mineral & Safety', nameEN: 'Mineral Cargo & Safety' },
    { id: 'quote', nameID: 'Penawaran & Biaya', nameEN: 'Quotation & Rates' },
    { id: 'operations', nameID: 'Operasional & Legal', nameEN: 'Operations & Legal' },
  ];

  const filteredFaqs = faqData.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const qText = lang === 'ID' ? item.questionID : item.questionEN;
    const aText = lang === 'ID' ? item.answerID : item.answerEN;
    const tagsText = item.tags.join(' ');
    const query = searchQuery.toLowerCase().trim();

    const matchesSearch = !query || 
      qText.toLowerCase().includes(query) || 
      aText.toLowerCase().includes(query) ||
      tagsText.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  const toggleAccordion = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 bg-slate-950 text-white relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 backdrop-blur-md border border-cyan-400/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-3 shadow-md">
            <HelpCircle className="w-3.5 h-3.5 text-cyan-300" />
            <span>{lang === 'ID' ? 'Pusat Informasi & FAQ' : 'Frequently Asked Questions'}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            {lang === 'ID' 
              ? 'Pertanyaan Umum Seputar Logistik Maritim & Charter Kapal' 
              : 'Common Questions About Maritime Logistics & Vessel Chartering'}
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            {lang === 'ID'
              ? 'Temukan jawaban transparan mengenai skema sewa kapal, standar keselamatan muatan nikel & batu bara, alur estimasi ongkos angkut, serta prosedur operasional pelayaran PT. Billion Ocean Shipping.'
              : 'Discover detailed insights regarding our chartering options, mineral cargo safety protocols, freight rate estimations, and operational workflows.'}
          </p>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="bg-slate-900/40 backdrop-blur-xl border border-white/12 rounded-2xl p-4 sm:p-6 mb-10 shadow-2xl space-y-4">
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={lang === 'ID' ? 'Cari kata kunci: Laycan, Nikel, Time Charter, Demurrage, Quote...' : 'Search keywords: Laycan, Nickel, Time Charter, Demurrage, Quote...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-950/70 border border-white/10 rounded-xl text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400/60 transition-colors backdrop-blur-md"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white bg-white/10 px-2 py-0.5 rounded-md"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
            <span className="text-xs font-semibold text-slate-400 mr-2 hidden sm:inline">Kategori:</span>
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id as any)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all backdrop-blur-md border ${
                    isActive
                      ? 'bg-cyan-600/90 text-white border-cyan-400/40 shadow-lg shadow-cyan-900/40'
                      : 'bg-slate-950/60 text-slate-300 border-white/10 hover:border-cyan-400/30 hover:bg-slate-800/50'
                  }`}
                >
                  {lang === 'ID' ? cat.nameID : cat.nameEN}
                </button>
              );
            })}
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.length === 0 ? (
            <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-center text-slate-400 text-xs sm:text-sm">
              <HelpCircle className="w-10 h-10 text-cyan-400/50 mx-auto mb-3" />
              <p className="font-semibold text-white">
                {lang === 'ID' ? 'Tidak ditemukan pertanyaan yang sesuai.' : 'No matching questions found.'}
              </p>
              <p className="mt-1">
                {lang === 'ID' ? 'Coba ubah kata kunci pencarian atau hubungi tim operasional kami secara langsung.' : 'Try adjusting your search query or reach out directly to our team.'}
              </p>
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = expandedId === faq.id;
              const question = lang === 'ID' ? faq.questionID : faq.questionEN;
              const answer = lang === 'ID' ? faq.answerID : faq.answerEN;

              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl transition-all duration-300 border overflow-hidden backdrop-blur-xl ${
                    isOpen
                      ? 'bg-slate-900/60 border-cyan-400/50 shadow-2xl ring-1 ring-cyan-400/20'
                      : 'bg-slate-900/30 border-white/10 hover:border-white/20 hover:bg-slate-900/40'
                  }`}
                >
                  <button
                    onClick={() => toggleAccordion(faq.id)}
                    className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 focus:outline-none"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className={`p-2 rounded-xl mt-0.5 shrink-0 backdrop-blur-md border ${
                        isOpen
                          ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400/40'
                          : 'bg-slate-800/60 text-slate-400 border-white/10'
                      }`}>
                        <Anchor className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className={`text-sm sm:text-base font-bold transition-colors ${
                          isOpen ? 'text-cyan-300' : 'text-white'
                        }`}>
                          {question}
                        </h3>
                        <div className="flex flex-wrap items-center gap-1.5 mt-2">
                          {faq.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] font-medium bg-white/5 backdrop-blur-md text-slate-300 px-2 py-0.5 rounded border border-white/10"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className={`p-1.5 rounded-lg border shrink-0 transition-transform duration-300 ${
                      isOpen ? 'bg-cyan-600 text-white border-cyan-400 rotate-180' : 'bg-slate-800 text-slate-400 border-white/10'
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-6 sm:px-6 sm:pb-6 pt-0 border-t border-white/10 mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-wrap animate-in fade-in duration-300">
                      <div className="p-4 bg-slate-950/60 backdrop-blur-md rounded-xl border border-white/10 mt-4 text-slate-200">
                        {answer}
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
                        <span className="flex items-center gap-1 text-emerald-400 font-medium">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>Diverifikasi Operasional PT. Billion Ocean Shipping</span>
                        </span>
                        <a
                          href="#kalkulator"
                          className="inline-flex items-center gap-1 text-cyan-300 font-semibold hover:text-cyan-200 transition-colors"
                        >
                          <span>Minta Konsultasi Lanjutan</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Direct Help Banner */}
        <div className="mt-12 bg-gradient-to-r from-slate-900/80 via-blue-950/80 to-slate-900/80 backdrop-blur-xl border border-cyan-500/30 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="p-3.5 bg-cyan-950/80 border border-cyan-500/30 rounded-2xl text-cyan-300 shrink-0 backdrop-blur-md">
              <MessageSquare className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                {lang === 'ID' ? 'Punya Pertanyaan Khusus Terkait Rute & Kargo Anda?' : 'Have Specific Questions Regarding Your Route or Cargo?'}
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                {lang === 'ID'
                  ? 'Tim tim operasional maritim kami siap memberikan penjelasan teknis & penawaran resmi dalam waktu cepat.'
                  : 'Our maritime operations team is ready to provide technical details and official freight quotes promptly.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`https://wa.me/${companyInfo.whatsappNumber}?text=Halo%20PT.%20Billion%20Ocean%20Shipping,%20saya%20ingin%20bertanya%20mengenai%20layanan%20pengangkutan/charter%20kapal.`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-emerald-600/90 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm rounded-xl shadow-lg border border-emerald-400/30 backdrop-blur-md transition-all flex items-center gap-2 hover:scale-105"
            >
              <Phone className="w-4 h-4" />
              <span>WhatsApp Direct ({companyInfo.phone})</span>
            </a>
            <a
              href="#kontak"
              className="px-5 py-2.5 bg-white/5 hover:bg-white/10 text-slate-200 font-semibold text-xs sm:text-sm rounded-xl border border-white/15 backdrop-blur-md transition-all flex items-center gap-2"
            >
              <span>{lang === 'ID' ? 'Kirim Email' : 'Email Us'}</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
