import React, { useState } from 'react';
import { 
  Calendar, 
  CheckCircle2, 
  Clock, 
  Ship, 
  Anchor, 
  ShieldCheck, 
  Award, 
  TrendingUp, 
  MapPin, 
  Layers, 
  ArrowRight, 
  Activity,
  Zap,
  Filter
} from 'lucide-react';

interface ProjectTimelineProps {
  lang: 'ID' | 'EN';
}

interface HistoricalMilestone {
  id: string;
  year: string;
  dateStr: string;
  titleID: string;
  titleEN: string;
  category: 'founding' | 'safety' | 'fleet' | 'expansion' | 'digital';
  categoryLabelID: string;
  categoryLabelEN: string;
  descriptionID: string;
  descriptionEN: string;
  status: 'completed' | 'ongoing' | 'planned';
  metrics?: {
    labelID: string;
    labelEN: string;
    value: string;
  }[];
  keyHighlightsID: string[];
  keyHighlightsEN: string[];
}

interface OperationalProject {
  id: string;
  code: string;
  vesselName: string;
  vesselType: string;
  cargoType: string;
  routeID: string;
  routeEN: string;
  tonnage: string;
  statusID: string;
  statusEN: string;
  progressPercentage: number;
  statusBadge: 'completed' | 'in_voyage' | 'discharging';
  completionDate: string;
  highlightsID: string;
  highlightsEN: string;
}

const milestonesData: HistoricalMilestone[] = [
  {
    id: 'm-2024-1',
    year: '2024',
    dateStr: 'Februari 2024',
    titleID: 'Pendirian Resmi & Perizinan SIUPAL PT. Billion Ocean Shipping',
    titleEN: 'Official Establishment & SIUPAL Certification of PT. Billion Ocean Shipping',
    category: 'founding',
    categoryLabelID: 'Pendirian & Legalitas',
    categoryLabelEN: 'Founding & Legal',
    descriptionID: 'Penerbitan SK Kemenkumham, NIB, NPWP, serta perizinan SIUPAL resmi sebagai operator kapal nasional di Tangerang - Banten.',
    descriptionEN: 'Official approval from Kemenkumham, NIB, NPWP, and SIUPAL maritime operating licenses as a national ship operator based in Tangerang, Banten.',
    status: 'completed',
    metrics: [
      { labelID: 'Legaltas Resmi', labelEN: 'Official Permits', value: '100% Valid' },
      { labelID: 'Kantor Pusat', labelEN: 'Headquarters', value: 'Tangerang' }
    ],
    keyHighlightsID: [
      'Badan Hukum PT Perseroan Terbatas',
      'Registrasi SIUPAL KBLI 50131 Angkutan Laut Barang',
      'Tim Manajemen Maritim Berpengalaman'
    ],
    keyHighlightsEN: [
      'Incorporated Limited Liability Company (PT)',
      'Registered SIUPAL KBLI 50131 Sea Freight Carrier',
      'Experienced Maritime Management Team'
    ]
  },
  {
    id: 'm-2024-2',
    year: '2024',
    dateStr: 'Juli 2024',
    titleID: 'Kemitraan Pertama Pengangkutan Batu Bara & Tongkang 300 Feet',
    titleEN: 'First Coal Transport Partnership & 300ft Tug-Barge Operational Route',
    category: 'fleet',
    categoryLabelID: 'Armada & Kemitraan',
    categoryLabelEN: 'Fleet & Partnership',
    descriptionID: 'Penandatanganan SPAL pertama pengangkutan batu bara 300ft barge koridor Kalimantan Timur menuju PLTU Jawa Barat.',
    descriptionEN: 'Executed first formal SPAL contract for 300ft barge coal bulk shipment from East Kalimantan to West Java power plants.',
    status: 'completed',
    metrics: [
      { labelID: 'Kapasitas Per Trip', labelEN: 'Per Trip Capacity', value: '7.500–8.000 MT' },
      { labelID: 'Tingkat Keamanan', labelEN: 'Safety Rate', value: '100% Zero LTI' }
    ],
    keyHighlightsID: [
      'Integrasi Armada Tug & Barge 300 Feet',
      'Layanan Freight Charter (FC) Profesional',
      'Sistem Terikat SPAL & P&I Insurance'
    ],
    keyHighlightsEN: [
      '300 Feet Tug & Barge Fleet Integration',
      'Professional Freight Charter (FC) Service',
      'Standardized SPAL & P&I Insurance'
    ]
  },
  {
    id: 'm-2025-1',
    year: '2025',
    dateStr: 'Januari 2025',
    titleID: 'Sertifikasi IMSBC Code & Protokol Keamanan Nikel Ore (Anti-Liquefaction)',
    titleEN: 'IMSBC Code Certification & Nickel Ore Anti-Liquefaction Safety Protocol',
    category: 'safety',
    categoryLabelID: 'Standar Keselamatan',
    categoryLabelEN: 'Safety Standard',
    descriptionID: 'Penerapan pengujian TML (Transportable Moisture Limit) dan Moisture Content (MC) ketat sesuai standar IMO untuk muatan nikel curah.',
    descriptionEN: 'Full implementation of rigorous TML (Transportable Moisture Limit) and Moisture Content (MC) testing complying with IMO bulk cargo standards.',
    status: 'completed',
    metrics: [
      { labelID: 'Standar IMO', labelEN: 'IMO Standard', value: 'IMSBC Code' },
      { labelID: 'Surveyor Independent', labelEN: 'Surveyor Verification', value: 'Certified' }
    ],
    keyHighlightsID: [
      'Strict Moisture Content Verification',
      'Inspeksi Kekedapan Palka & Pompa Bilge',
      'Monitoring Harian Cuaca & Kestabilan Kapal'
    ],
    keyHighlightsEN: [
      'Strict Moisture Content Verification',
      'Hold Tightness & Bilge Pump Inspection',
      'Daily Weather & Vessel Stability Tracking'
    ]
  },
  {
    id: 'm-2025-2',
    year: '2025',
    dateStr: 'Agustus 2025',
    titleID: 'Ekspansi Rute Cabotage Lintas Koridor Kalimantan, Sulawesi & Halmahera',
    titleEN: 'Inter-Island Cabotage Route Expansion Across Kalimantan, Sulawesi & Halmahera',
    category: 'expansion',
    categoryLabelID: 'Ekspansi Rute',
    categoryLabelEN: 'Route Expansion',
    descriptionID: 'Meningkatkan frekuensi rute pelayaran antar-pulau menghubungkan pusat smelter Morowali, Kendari, Halmahera dengan pelabuhan konsumen di Jawa.',
    descriptionEN: 'Expanded inter-island shipping frequency connecting major smelter hubs in Morowali, Kendari, Halmahera with consumer ports in Java.',
    status: 'completed',
    metrics: [
      { labelID: 'Cakupan Wilayah', labelEN: 'Coverage', value: 'Nasional Cabotage' },
      { labelID: 'Tepat Waktu (OTP)', labelEN: 'On-Time Arrival', value: '98.5%' }
    ],
    keyHighlightsID: [
      'Rute Strategis Smelter & PLTU Nasional',
      'Layanan Time Charter (TC) Multi-Bulan',
      'Dukungan Logistik Pasir Silica & Bauksit'
    ],
    keyHighlightsEN: [
      'Strategic Routes for Smelters & PLTU',
      'Multi-Month Time Charter (TC) Contracts',
      'Expanded Silica Sand & Bauxite Transport'
    ]
  },
  {
    id: 'm-2026-1',
    year: '2026',
    dateStr: '2026 - Present',
    titleID: 'Peluncuran Sistem Monitoring 24/7 & Target Volume 5.000.000+ MT/Tahun',
    titleEN: '24/7 Digital Voyage Monitoring System & 5,000,000+ MT/Year Milestone',
    category: 'digital',
    categoryLabelID: 'Inovasi Digital',
    categoryLabelEN: 'Digital Innovation',
    descriptionID: 'Digitalisasi pelaporan posisi harian (Daily Noon Report GPS), transparansi penawaran freight quote online, dan target pengangkutan energi nasional.',
    descriptionEN: 'Digital daily GPS noon reporting, interactive online quote calculator, and scaling national bulk energy supply chain capacity.',
    status: 'ongoing',
    metrics: [
      { labelID: 'Target Tonase', labelEN: 'Target Tonnage', value: '5M+ MT / Year' },
      { labelID: 'Monitoring', labelEN: 'Live Tracking', value: '24/7 Ops Center' }
    ],
    keyHighlightsID: [
      'Real-Time GPS Vessel Tracking Report',
      'Kalkulasi Freight Rate Digital & Cepat',
      'Komitmen Keberlanjutan Transportasi Laut'
    ],
    keyHighlightsEN: [
      'Real-Time GPS Vessel Tracking Report',
      'Fast Digital Freight Rate Calculation',
      'Sustainable Maritime Operations Focus'
    ]
  }
];

const operationalCaseStudies: OperationalProject[] = [
  {
    id: 'op-1',
    code: 'BOS-OPS-2026-001',
    vesselName: 'TB. Ocean Titan 08 / BG. Billion 3001',
    vesselType: 'Tug & Barge 300 Feet',
    cargoType: 'Batu Bara (Coal Bulk 5.200 GAR)',
    routeID: 'Samarinda (Kaltim) &rarr; Cilegon (Banten)',
    routeEN: 'Samarinda (E. Kalimantan) &rarr; Cilegon (W. Java)',
    tonnage: '7.850 WMT',
    statusID: 'Pelayaran Berlayar (In Voyage)',
    statusEN: 'In Voyage',
    progressPercentage: 78,
    statusBadge: 'in_voyage',
    completionDate: 'Estimasi Tiba: 2 Hari',
    highlightsID: 'Pengangkutan konstan untuk pasokan energi pabrik & PLTU. Terbebas dari kendala cuaca dengan pemantauan GPS 24/7.',
    highlightsEN: 'Continuous supply for power plants & industry. Weather routing monitored 24/7 via GPS.'
  },
  {
    id: 'op-2',
    code: 'BOS-OPS-2026-002',
    vesselName: 'TB. Ocean Pioneer 03 / BG. Billion 3002',
    vesselType: 'Tug & Barge 300 Feet',
    cargoType: 'Nikel Ore (Nickel Bulk High Grade)',
    routeID: 'Kolaka (Sultra) &rarr; Morowali Smelter (Sulteng)',
    routeEN: 'Kolaka (SE. Sulawesi) &rarr; Morowali Smelter (C. Sulawesi)',
    tonnage: '7.920 MT',
    statusID: 'Proses Pembongkaran (Discharging)',
    statusEN: 'Discharging Port',
    progressPercentage: 92,
    statusBadge: 'discharging',
    completionDate: 'Discharge Selesai Hari Ini',
    highlightsID: 'Uji MC & TML lolos verifikasi surveyor independen. Kepatuhan total terhadap regulasi IMO IMSBC Code.',
    highlightsEN: 'Full MC & TML test compliance verified by independent surveyor. Strictly IMO IMSBC compliant.'
  },
  {
    id: 'op-3',
    code: 'BOS-OPS-2026-003',
    vesselName: 'TB. Marine Champion / BG. Billion 3005',
    vesselType: 'Tug & Barge 300 Feet',
    cargoType: 'Pasir Silica (Silica Sand Bulk)',
    routeID: 'Belitung (Babel) &rarr; Gresik (Jawa Timur)',
    routeEN: 'Belitung Island &rarr; Gresik (E. Java)',
    tonnage: '7.600 MT',
    statusID: 'Pengiriman Selesai (Completed)',
    statusEN: 'Completed',
    progressPercentage: 100,
    statusBadge: 'completed',
    completionDate: 'Trip Selesai Sesuai Schedule',
    highlightsID: 'Kondisi palka bersih (Contamination-Free Hold). Proses loading & unloading aman tanpa klaim kerugian.',
    highlightsEN: 'Contamination-free hold inspection passed. Zero-loss loading & unloading operation.'
  }
];

export const ProjectTimeline: React.FC<ProjectTimelineProps> = ({ lang }) => {
  const [activeTab, setActiveTab] = useState<'timeline' | 'operations'>('timeline');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [activeMilestoneId, setActiveMilestoneId] = useState<string>('m-2026-1');

  const filteredMilestones = milestonesData.filter((m) => {
    if (selectedYear === 'all') return true;
    return m.year === selectedYear;
  });

  const activeMilestone = milestonesData.find(m => m.id === activeMilestoneId) || milestonesData[0];

  return (
    <div className="mt-16 pt-12 border-t border-white/10">
      
      {/* Sub-header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/60 backdrop-blur-md border border-indigo-400/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-2 shadow-md">
            <Activity className="w-3.5 h-3.5 text-indigo-300 animate-pulse" />
            <span>{lang === 'ID' ? 'Visualisasi Lini Masa & Rekam Jejak' : 'Interactive Timeline & Operational Milestones'}</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {lang === 'ID' ? 'Milestone Perkembangan & Operasional Proyek' : 'Company Milestones & Active Operational Track'}
          </h3>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            {lang === 'ID' 
              ? 'Pantau riwayat pertumbuhan legalitas, ekspansi armada, serta contoh operasional nyata pengangkutan kargo maritim PT. Billion Ocean Shipping.' 
              : 'Explore our historic timeline, safety compliance achievements, and real-time operational project showcases.'}
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-2 bg-slate-900/60 backdrop-blur-md p-1.5 rounded-xl border border-white/10 shrink-0">
          <button
            onClick={() => setActiveTab('timeline')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all backdrop-blur-md flex items-center gap-2 ${
              activeTab === 'timeline'
                ? 'bg-cyan-600 text-white shadow-lg border border-cyan-400/40'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>{lang === 'ID' ? 'Lini Masa Sejarah' : 'Historical Timeline'}</span>
          </button>
          <button
            onClick={() => setActiveTab('operations')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all backdrop-blur-md flex items-center gap-2 ${
              activeTab === 'operations'
                ? 'bg-cyan-600 text-white shadow-lg border border-cyan-400/40'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Ship className="w-3.5 h-3.5" />
            <span>{lang === 'ID' ? 'Proyek Operasional Active' : 'Live Operations'}</span>
          </button>
        </div>
      </div>

      {/* TAB 1: HISTORICAL TIMELINE VISUALIZATION */}
      {activeTab === 'timeline' && (
        <div className="space-y-8 animate-in fade-in duration-300">
          
          {/* Year Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2 pb-2">
            <span className="text-xs font-semibold text-slate-400 mr-2 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5 text-cyan-400" />
              <span>Filter Tahun:</span>
            </span>
            {['all', '2024', '2025', '2026'].map((yearStr) => (
              <button
                key={yearStr}
                onClick={() => setSelectedYear(yearStr)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all border backdrop-blur-md ${
                  selectedYear === yearStr
                    ? 'bg-amber-500/20 text-amber-300 border-amber-400/50 shadow-md'
                    : 'bg-slate-950/60 text-slate-400 border-white/10 hover:border-white/20 hover:bg-slate-900/60'
                }`}
              >
                {yearStr === 'all' ? (lang === 'ID' ? 'Semua Tahun (2024 - 2026)' : 'All Years') : `Tahun ${yearStr}`}
              </button>
            ))}
          </div>

          {/* Interactive Node Track Visual */}
          <div className="bg-slate-900/40 backdrop-blur-xl border border-white/12 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full filter blur-3xl pointer-events-none" />
            
            {/* Horizontal Timeline Connector */}
            <div className="relative py-4 overflow-x-auto">
              <div className="min-w-[700px] flex items-center justify-between relative px-6">
                <div className="absolute top-1/2 left-10 right-10 h-1 bg-gradient-to-r from-cyan-500/40 via-blue-500/40 to-amber-500/40 -translate-y-1/2 -z-0" />

                {filteredMilestones.map((m, idx) => {
                  const isSelected = activeMilestoneId === m.id;
                  return (
                    <div
                      key={m.id}
                      onClick={() => setActiveMilestoneId(m.id)}
                      className="relative z-10 flex flex-col items-center cursor-pointer group"
                    >
                      {/* Node Button */}
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-xs transition-all duration-300 backdrop-blur-md shadow-xl ${
                        isSelected
                          ? 'bg-gradient-to-br from-amber-400 via-amber-500 to-yellow-600 text-slate-950 scale-125 ring-4 ring-amber-400/30 border border-white font-black'
                          : m.status === 'ongoing'
                          ? 'bg-cyan-950 text-cyan-300 border border-cyan-400/50 group-hover:scale-110'
                          : 'bg-slate-950 text-slate-300 border border-white/15 group-hover:border-amber-400/40 group-hover:scale-105'
                      }`}>
                        {m.year}
                      </div>

                      {/* Year & Short Title */}
                      <span className={`mt-3 text-[11px] font-bold text-center max-w-[120px] transition-colors ${
                        isSelected ? 'text-amber-300' : 'text-slate-400 group-hover:text-slate-200'
                      }`}>
                        {m.dateStr}
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium line-clamp-1 max-w-[110px] text-center">
                        {lang === 'ID' ? m.categoryLabelID : m.categoryLabelEN}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Active Milestone Card Detail */}
            <div className="mt-8 pt-6 border-t border-white/10 bg-slate-950/60 backdrop-blur-md rounded-xl p-6 border border-white/10 transition-all">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-white/10">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded-md bg-amber-400/20 text-amber-300 border border-amber-400/30 text-[10px] font-bold uppercase tracking-wider">
                      {activeMilestone.dateStr}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-md bg-cyan-950/80 text-cyan-300 border border-cyan-500/30 text-[10px] font-bold uppercase">
                      {lang === 'ID' ? activeMilestone.categoryLabelID : activeMilestone.categoryLabelEN}
                    </span>
                  </div>
                  <h4 className="text-xl font-extrabold text-white mt-1">
                    {lang === 'ID' ? activeMilestone.titleID : activeMilestone.titleEN}
                  </h4>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{lang === 'ID' ? 'Verified Milestone' : 'Verified Milestone'}</span>
                  </span>
                </div>
              </div>

              <p className="text-slate-300 text-xs sm:text-sm mt-4 leading-relaxed">
                {lang === 'ID' ? activeMilestone.descriptionID : activeMilestone.descriptionEN}
              </p>

              {/* Highlights & Metrics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-6">
                
                {/* Key Highlights list */}
                <div className="md:col-span-7 bg-slate-900/60 rounded-xl p-4 border border-white/10">
                  <h5 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <Award className="w-4 h-4" />
                    <span>{lang === 'ID' ? 'Poin Kunci Capaian:' : 'Key Operational Highlights:'}</span>
                  </h5>
                  <ul className="space-y-2">
                    {(lang === 'ID' ? activeMilestone.keyHighlightsID : activeMilestone.keyHighlightsEN).map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Metrics boxes */}
                <div className="md:col-span-5 grid grid-cols-2 gap-3">
                  {activeMilestone.metrics?.map((metric, idx) => (
                    <div key={idx} className="bg-slate-900/60 rounded-xl p-4 border border-white/10 flex flex-col justify-center text-center">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                        {lang === 'ID' ? metric.labelID : metric.labelEN}
                      </span>
                      <span className="text-lg font-black text-cyan-300">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>
      )}

      {/* TAB 2: LIVE & COMPLETED OPERATIONAL CASE STUDIES */}
      {activeTab === 'operations' && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {operationalCaseStudies.map((op) => {
              return (
                <div
                  key={op.id}
                  className="bg-slate-900/40 backdrop-blur-xl border border-white/12 rounded-2xl p-6 flex flex-col justify-between shadow-2xl hover:border-cyan-400/40 transition-all group"
                >
                  <div className="space-y-4">
                    {/* Header Code & Badge */}
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono text-[10px] font-bold text-slate-400 bg-white/5 px-2.5 py-1 rounded border border-white/10">
                        {op.code}
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 border ${
                        op.statusBadge === 'in_voyage'
                          ? 'bg-cyan-950/80 text-cyan-300 border-cyan-500/40'
                          : op.statusBadge === 'discharging'
                          ? 'bg-amber-950/80 text-amber-300 border-amber-500/40'
                          : 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40'
                      }`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-current animate-ping" />
                        <span>{lang === 'ID' ? op.statusID : op.statusEN}</span>
                      </span>
                    </div>

                    {/* Vessel & Cargo info */}
                    <div>
                      <h4 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors flex items-center gap-2">
                        <Ship className="w-4 h-4 text-cyan-400 shrink-0" />
                        <span>{op.vesselName}</span>
                      </h4>
                      <p className="text-xs text-amber-400 font-semibold mt-0.5">
                        {op.cargoType} • {op.tonnage}
                      </p>
                    </div>

                    {/* Route */}
                    <div className="p-3 bg-slate-950/60 backdrop-blur-md rounded-xl border border-white/10 space-y-1">
                      <span className="text-[10px] font-bold uppercase text-slate-400 block">Rute Pelayaran (Route):</span>
                      <p className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                        <span dangerouslySetInnerHTML={{ __html: lang === 'ID' ? op.routeID : op.routeEN }} />
                      </p>
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[11px] font-semibold">
                        <span className="text-slate-400">Progress Shipping Voyage</span>
                        <span className="text-cyan-300">{op.progressPercentage}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-white/10">
                        <div
                          className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-emerald-400 rounded-full transition-all duration-500"
                          style={{ width: `${op.progressPercentage}%` }}
                        />
                      </div>
                      <span className="text-[10px] text-slate-400 block text-right">
                        {op.completionDate}
                      </span>
                    </div>

                    {/* Highlights */}
                    <p className="text-xs text-slate-300 leading-relaxed border-t border-white/10 pt-3">
                      {lang === 'ID' ? op.highlightsID : op.highlightsEN}
                    </p>
                  </div>

                  <div className="mt-6 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                    <span className="flex items-center gap-1 text-[11px]">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>SPAL & Insurance Covered</span>
                    </span>
                    <a
                      href="#kalkulator"
                      className="text-cyan-300 hover:text-cyan-200 font-semibold inline-flex items-center gap-1"
                    >
                      <span>Sewa Rute Ini</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* BOTTOM SUMMARY TICKER METRICS BAR */}
      <div className="mt-10 bg-gradient-to-r from-slate-900/60 via-blue-950/60 to-slate-900/60 backdrop-blur-xl border border-cyan-400/30 rounded-2xl p-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center shadow-2xl">
        <div className="space-y-1 border-r border-white/10 last:border-0 pr-2">
          <span className="text-2xl sm:text-3xl font-black text-cyan-300 tracking-tight">100%</span>
          <p className="text-xs font-bold text-slate-300 uppercase tracking-wider">SIUPAL & Legal Valid</p>
          <p className="text-[10px] text-slate-400">Standard Operasional Nasional</p>
        </div>
        <div className="space-y-1 border-r border-white/10 last:border-0 pr-2">
          <span className="text-2xl sm:text-3xl font-black text-amber-300 tracking-tight">5M+ MT</span>
          <p className="text-xs font-bold text-slate-300 uppercase tracking-wider">Target Kapasitas / Tahun</p>
          <p className="text-[10px] text-slate-400">Muatan Mineral Bulk</p>
        </div>
        <div className="space-y-1 border-r border-white/10 last:border-0 pr-2">
          <span className="text-2xl sm:text-3xl font-black text-emerald-300 tracking-tight">Zero LTI</span>
          <p className="text-xs font-bold text-slate-300 uppercase tracking-wider">Insiden Keselamatan</p>
          <p className="text-[10px] text-slate-400">IMO IMSBC Code Compliant</p>
        </div>
        <div className="space-y-1">
          <span className="text-2xl sm:text-3xl font-black text-indigo-300 tracking-tight">24/7</span>
          <p className="text-xs font-bold text-slate-300 uppercase tracking-wider">Voyage GPS Tracking</p>
          <p className="text-[10px] text-slate-400">Daily Noon Position Report</p>
        </div>
      </div>

    </div>
  );
};
