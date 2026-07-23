import React, { useState, useEffect } from 'react';
import { 
  Radar, 
  Radio, 
  Ship, 
  Navigation, 
  Compass, 
  MapPin, 
  Wind, 
  Waves, 
  ShieldCheck, 
  Eye, 
  Maximize2, 
  RefreshCw, 
  Layers, 
  Info, 
  ArrowRight,
  Anchor,
  Zap,
  Globe,
  Clock
} from 'lucide-react';

interface LiveMaritimeTrafficWidgetProps {
  lang: 'ID' | 'EN';
}

interface VesselTelemetry {
  id: string;
  name: string;
  imo: string;
  mmsi: string;
  vesselType: string;
  flag: string;
  status: 'underway' | 'anchorage' | 'discharging' | 'loading';
  statusLabelID: string;
  statusLabelEN: string;
  origin: string;
  destination: string;
  cargo: string;
  quantity: string;
  lat: number; // For canvas relative positioning % (0-100)
  lng: number; // For canvas relative positioning % (0-100)
  headingDeg: number;
  speedKnots: number;
  draftMeters: number;
  eta: string;
  seaCondition: string;
  windSpeed: string;
  lastUpdated: string;
}

const initialVessels: VesselTelemetry[] = [
  {
    id: 'v-1',
    name: 'TB. OCEAN TITAN 08 / BG. BILLION 3001',
    imo: 'IMO 9821042',
    mmsi: 'MMSI 525019821',
    vesselType: 'Tug & Barge 300 Feet',
    flag: 'Indonesia 🇮🇩',
    status: 'underway',
    statusLabelID: 'Berlayar (Underway)',
    statusLabelEN: 'Underway',
    origin: 'Jetty Samarinda (Kaltim)',
    destination: 'PLTU Cilegon (Banten)',
    cargo: 'Coal Bulk Cargo (5.200 GAR)',
    quantity: '7,850 WMT',
    lat: 48, // Rel % on map
    lng: 32, // Rel % on map
    headingDeg: 245,
    speedKnots: 7.6,
    draftMeters: 4.3,
    eta: '24 Jul 2026 - 14:30 WIB',
    seaCondition: 'Gelombang 0.8m (Tenang)',
    windSpeed: '11 Knots Barat Daya',
    lastUpdated: '1 menit lalu via Satellite AIS'
  },
  {
    id: 'v-2',
    name: 'TB. OCEAN PIONEER 03 / BG. BILLION 3002',
    imo: 'IMO 9784110',
    mmsi: 'MMSI 525014772',
    vesselType: 'Tug & Barge 300 Feet',
    flag: 'Indonesia 🇮🇩',
    status: 'discharging',
    statusLabelID: 'Bongkar Muatan (Discharging)',
    statusLabelEN: 'Discharging',
    origin: 'Jetty Kolaka (Sultra)',
    destination: 'Smelter Morowali (Sulteng)',
    cargo: 'Nickel Ore High Grade (1.8% Ni)',
    quantity: '7,920 MT',
    lat: 52,
    lng: 68,
    headingDeg: 310,
    speedKnots: 0.2,
    draftMeters: 4.5,
    eta: 'Tiba - Proses Bongkar',
    seaCondition: 'Pelabuhan Perairan Tenang',
    windSpeed: '6 Knots Selatan',
    lastUpdated: 'Baru saja via Port Radar'
  },
  {
    id: 'v-3',
    name: 'TB. MARINE CHAMPION / BG. BILLION 3005',
    imo: 'IMO 9912044',
    mmsi: 'MMSI 525028910',
    vesselType: 'Tug & Barge 300 Feet',
    flag: 'Indonesia 🇮🇩',
    status: 'underway',
    statusLabelID: 'Berlayar (Underway)',
    statusLabelEN: 'Underway',
    origin: 'Pelabuhan Belitung (Babel)',
    destination: 'Pelabuhan Gresik (Jatim)',
    cargo: 'Pasir Silica Bulk',
    quantity: '7,600 MT',
    lat: 58,
    lng: 38,
    headingDeg: 135,
    speedKnots: 8.1,
    draftMeters: 4.1,
    eta: '25 Jul 2026 - 08:00 WIB',
    seaCondition: 'Gelombang 1.1m (Sedang)',
    windSpeed: '14 Knots Tenggara',
    lastUpdated: '2 menit lalu via Satellite AIS'
  },
  {
    id: 'v-4',
    name: 'TB. BILLION EXPRESS 09 / BG. BILLION 3008',
    imo: 'IMO 9855320',
    mmsi: 'MMSI 525031129',
    vesselType: 'Tug & Barge 300 Feet',
    flag: 'Indonesia 🇮🇩',
    status: 'loading',
    statusLabelID: 'Proses Pemuatan (Loading)',
    statusLabelEN: 'Loading Cargo',
    origin: 'Jetty Halmahera (Malut)',
    destination: 'Smelter Halmahera Barat',
    cargo: 'Bauxite Bulk Cargo',
    quantity: '8,100 MT',
    lat: 38,
    lng: 82,
    headingDeg: 45,
    speedKnots: 0.0,
    draftMeters: 3.2,
    eta: 'Estimasi Berangkat Besok 10:00',
    seaCondition: 'Kondisi Cuaca Cerah',
    windSpeed: '8 Knots Timur',
    lastUpdated: '3 menit lalu via AIS Class A'
  },
  {
    id: 'v-5',
    name: 'TB. OCEAN VENTURE 12 / BG. BILLION 3010',
    imo: 'IMO 9931882',
    mmsi: 'MMSI 525044210',
    vesselType: 'Tug & Barge 300 Feet',
    flag: 'Indonesia 🇮🇩',
    status: 'anchorage',
    statusLabelID: 'Labuh Jangkar (Anchorage)',
    statusLabelEN: 'At Anchor',
    origin: 'Banjarmasin (Kalsel)',
    destination: 'Waiting NOR Order',
    cargo: 'Coal Bulk Cargo (4.200 GAR)',
    quantity: '7,700 WMT',
    lat: 68,
    lng: 48,
    headingDeg: 180,
    speedKnots: 0.1,
    draftMeters: 4.4,
    eta: 'Menunggu Antrean Sandar',
    seaCondition: 'Gelombang 0.5m',
    windSpeed: '9 Knots Barat',
    lastUpdated: '5 menit lalu via Coastal Radar'
  }
];

export const LiveMaritimeTrafficWidget: React.FC<LiveMaritimeTrafficWidgetProps> = ({ lang }) => {
  const [vessels, setVessels] = useState<VesselTelemetry[]>(initialVessels);
  const [selectedVesselId, setSelectedVesselId] = useState<string>('v-1');
  const [mapMode, setMapMode] = useState<'nautical' | 'satellite' | 'dark'>('dark');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isLiveActive, setIsLiveActive] = useState<boolean>(true);
  const [lastScanTime, setLastScanTime] = useState<string>('03:37:11 WIB');

  const selectedVessel = vessels.find(v => v.id === selectedVesselId) || vessels[0];

  // Simulate real-time position updates and telemetry jitter
  useEffect(() => {
    if (!isLiveActive) return;

    const interval = setInterval(() => {
      setVessels(prev => prev.map(v => {
        if (v.status === 'underway') {
          // Slight movement shift along heading
          const latShift = (Math.random() - 0.5) * 0.12;
          const lngShift = (Math.random() - 0.5) * 0.18;
          const speedVar = Number((v.speedKnots + (Math.random() - 0.5) * 0.2).toFixed(1));
          return {
            ...v,
            lat: Math.min(85, Math.max(15, v.lat + latShift)),
            lng: Math.min(90, Math.max(10, v.lng + lngShift)),
            speedKnots: Math.max(6.5, Math.min(9.5, speedVar)),
            lastUpdated: 'Baru saja (Satellite AIS Direct)'
          };
        }
        return v;
      }));

      const now = new Date();
      setLastScanTime(`${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')} WIB`);
    }, 4000);

    return () => clearInterval(interval);
  }, [isLiveActive]);

  const filteredVessels = vessels.filter(v => {
    const matchesStatus = filterStatus === 'all' || v.status === filterStatus;
    const matchesSearch = !searchQuery || 
      v.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      v.cargo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.destination.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <section id="traffic" className="py-20 bg-slate-950 text-white relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/80 backdrop-blur-md border border-cyan-400/40 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-3 shadow-md">
            <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>{lang === 'ID' ? 'Live AIS Radar & Telemetri Pelayaran' : 'Live Maritime AIS Radar Traffic'}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            {lang === 'ID'
              ? 'Monitoring Real-Time Armada Kapal & Koridor Logistik Maritim'
              : 'Real-Time Fleet Positioning & Maritime Corridor Radar'}
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            {lang === 'ID'
              ? 'Pantau pergerakan armada Tug & Barge PT. Billion Ocean Shipping secara presisi melalui integrasi satelit AIS Class A, melayani pengangkutan nikel, batu bara, bauksit, dan pasir silica lintas perairan Indonesia.'
              : 'Track real-time vessel positioning, voyage speeds, payload status, and weather telemetry across Indonesian Cabotage routes via satellite AIS integration.'}
          </p>
        </div>

        {/* Main Radar Dashboard Container */}
        <div className="bg-slate-900/40 backdrop-blur-xl border border-white/12 rounded-2xl p-4 sm:p-6 shadow-2xl space-y-6">
          
          {/* Top Control Bar */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-white/10">
            
            {/* Live Indicator Status */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/80 border border-emerald-500/30 text-emerald-300 text-xs font-bold backdrop-blur-md">
                <span className="relative flex h-2.5 w-2.5">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${isLiveActive ? 'bg-emerald-400' : 'bg-amber-400'} opacity-75`} />
                  <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${isLiveActive ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                </span>
                <span>{isLiveActive ? 'SINKRONISASI AIS SATELIT ACTIVE' : 'PAUSED'}</span>
              </div>
              <span className="text-xs text-slate-400 font-mono hidden sm:inline">
                Pindai Terakhir: <strong className="text-cyan-300">{lastScanTime}</strong>
              </span>
            </div>

            {/* Filter & View Mode Controls */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              
              <button
                onClick={() => setIsLiveActive(!isLiveActive)}
                className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/15 rounded-xl font-semibold text-slate-200 backdrop-blur-md transition-all flex items-center gap-1.5"
              >
                <RefreshCw className={`w-3.5 h-3.5 text-cyan-300 ${isLiveActive ? 'animate-spin' : ''}`} />
                <span>{isLiveActive ? 'Pause Stream' : 'Resume Stream'}</span>
              </button>

              {/* Map Theme Toggle */}
              <div className="flex items-center bg-slate-950/80 p-1 rounded-xl border border-white/10 backdrop-blur-md">
                <button
                  onClick={() => setMapMode('dark')}
                  className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition-all ${
                    mapMode === 'dark' ? 'bg-cyan-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Dark Radar
                </button>
                <button
                  onClick={() => setMapMode('nautical')}
                  className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition-all ${
                    mapMode === 'nautical' ? 'bg-cyan-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Nautical
                </button>
                <button
                  onClick={() => setMapMode('satellite')}
                  className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition-all ${
                    mapMode === 'satellite' ? 'bg-cyan-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Satellite
                </button>
              </div>

            </div>

          </div>

          {/* Grid Layout: Left Radar Map + Right Vessel Telemetry Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* LEFT 7-COLS: SIMULATED AIS MAP RADAR DISPLAY */}
            <div className="lg:col-span-7 flex flex-col space-y-4">
              
              {/* Filter Pills above Map */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-semibold text-slate-400 mr-1">Status:</span>
                {[
                  { key: 'all', label: 'Semua Armada' },
                  { key: 'underway', label: 'Berlayar (Underway)' },
                  { key: 'discharging', label: 'Bongkar' },
                  { key: 'loading', label: 'Muat' },
                  { key: 'anchorage', label: 'Labuh Jangkar' },
                ].map(item => (
                  <button
                    key={item.key}
                    onClick={() => setFilterStatus(item.key)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all border backdrop-blur-md ${
                      filterStatus === item.key
                        ? 'bg-amber-500/20 text-amber-300 border-amber-400/50 shadow-md'
                        : 'bg-slate-950/60 text-slate-400 border-white/10 hover:border-white/20'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Map Canvas Frame */}
              <div className={`relative h-[420px] sm:h-[480px] rounded-2xl border overflow-hidden shadow-2xl transition-all ${
                mapMode === 'satellite'
                  ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 border-indigo-500/30'
                  : mapMode === 'nautical'
                  ? 'bg-gradient-to-br from-cyan-950 via-slate-950 to-blue-950 border-cyan-500/30'
                  : 'bg-slate-950 border-white/15'
              }`}>
                
                {/* Radar Grid Graphic Lines Overlay */}
                <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] bg-[size:32px_32px] opacity-15 pointer-events-none" />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#0284c715_1px,transparent_1px),linear-gradient(to_bottom,#0284c715_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />

                {/* Radar Rotating Sweep Animation Effect */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-cyan-500/10 pointer-events-none">
                  <div className="w-full h-full rounded-full border border-cyan-500/20 flex items-center justify-center">
                    <div className="w-2/3 h-2/3 rounded-full border border-cyan-500/30 flex items-center justify-center">
                      <div className="w-1/3 h-1/3 rounded-full border border-cyan-500/40" />
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-conic-gradient from-cyan-500/20 via-transparent to-transparent rounded-full animate-[spin_8s_linear_infinite] opacity-40" />
                </div>

                {/* Indonesian Archipelago Vector Mock Contour Illustrations */}
                <div className="absolute inset-0 pointer-events-none opacity-25 flex items-center justify-center p-8">
                  <svg className="w-full h-full text-cyan-400" viewBox="0 0 800 400" fill="currentColor">
                    {/* Sumatra */}
                    <path d="M 120,160 Q 180,240 240,290 L 220,310 L 100,190 Z" />
                    {/* Java */}
                    <path d="M 230,320 L 380,335 L 390,325 L 240,310 Z" />
                    {/* Kalimantan */}
                    <path d="M 290,170 Q 360,150 390,210 Q 370,270 300,260 Q 270,220 290,170 Z" />
                    {/* Sulawesi */}
                    <path d="M 430,190 Q 480,180 470,220 Q 510,230 490,260 Q 450,280 440,240 Z" />
                    {/* Maluku & Halmahera */}
                    <path d="M 530,170 Q 560,160 550,200 Q 580,210 560,240 Z" />
                    {/* Papua */}
                    <path d="M 600,190 Q 720,200 750,260 Q 680,290 610,240 Z" />
                  </svg>
                </div>

                {/* Compass Rose Indicator */}
                <div className="absolute top-4 left-4 p-2 bg-slate-950/80 backdrop-blur-md rounded-xl border border-white/10 text-slate-400 text-[10px] font-mono flex items-center gap-1.5 z-10">
                  <Compass className="w-4 h-4 text-cyan-400 animate-spin" style={{ animationDuration: '20s' }} />
                  <span>AIS RADAR MAP 108° E / 2° S</span>
                </div>

                {/* Sea Labels */}
                <div className="absolute bottom-4 left-6 text-[10px] font-bold text-cyan-400/50 tracking-widest uppercase pointer-events-none font-mono">
                  Laut Jawa • Selat Makassar • Laut Banda
                </div>

                {/* Vessel Markers Overlay */}
                {filteredVessels.map((vessel) => {
                  const isSelected = selectedVesselId === vessel.id;
                  
                  return (
                    <div
                      key={vessel.id}
                      onClick={() => setSelectedVesselId(vessel.id)}
                      style={{ top: `${vessel.lat}%`, left: `${vessel.lng}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 group transition-all duration-300`}
                    >
                      {/* Pulse ring for selected vessel */}
                      {isSelected && (
                        <div className="absolute -inset-4 rounded-full bg-amber-400/20 border border-amber-400/60 animate-ping pointer-events-none" />
                      )}

                      {/* Vessel Pin Box */}
                      <div className={`p-2 rounded-xl flex items-center gap-2 backdrop-blur-md transition-all border shadow-xl ${
                        isSelected
                          ? 'bg-amber-400 text-slate-950 border-white scale-125 z-30 font-bold ring-2 ring-amber-300/50'
                          : vessel.status === 'underway'
                          ? 'bg-cyan-950/90 text-cyan-300 border-cyan-400/60 hover:scale-110 hover:border-cyan-300'
                          : vessel.status === 'discharging' || vessel.status === 'loading'
                          ? 'bg-emerald-950/90 text-emerald-300 border-emerald-400/60 hover:scale-110'
                          : 'bg-slate-900/90 text-slate-300 border-white/20 hover:scale-110'
                      }`}>
                        <Ship 
                          className="w-4 h-4 shrink-0 transition-transform" 
                          style={{ transform: `rotate(${vessel.headingDeg}deg)` }} 
                        />
                        <div className="hidden sm:block text-left pr-1">
                          <p className="text-[10px] font-bold whitespace-nowrap leading-none">
                            {vessel.name.split('/')[0]}
                          </p>
                          <p className="text-[8px] opacity-80 whitespace-nowrap mt-0.5 font-mono">
                            {vessel.speedKnots} Kts • {vessel.cargo.split(' ')[0]}
                          </p>
                        </div>
                      </div>

                      {/* Tooltip on hover */}
                      <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block z-40 bg-slate-950 text-white text-[10px] p-2 rounded-lg border border-white/20 whitespace-nowrap shadow-2xl backdrop-blur-md">
                        <p className="font-bold text-amber-300">{vessel.name}</p>
                        <p className="text-slate-300">{vessel.origin} &rarr; {vessel.destination}</p>
                        <p className="text-cyan-400 font-mono">{vessel.cargo} ({vessel.quantity})</p>
                      </div>

                    </div>
                  );
                })}

                {/* Map Legend */}
                <div className="absolute bottom-4 right-4 bg-slate-950/90 backdrop-blur-md p-2.5 rounded-xl border border-white/10 text-[10px] space-y-1 z-10 font-medium">
                  <div className="flex items-center gap-1.5 text-cyan-300">
                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                    <span>Underway (Berlayar)</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-300">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span>Loading / Discharging</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <span className="w-2 h-2 rounded-full bg-slate-400" />
                    <span>Anchorage (Labuh Jangkar)</span>
                  </div>
                </div>

              </div>

            </div>

            {/* RIGHT 5-COLS: SELECTED VESSEL TELEMETRY INSPECTION PANEL */}
            <div className="lg:col-span-5 bg-slate-950/70 backdrop-blur-md rounded-2xl p-5 border border-white/10 flex flex-col justify-between space-y-5 shadow-2xl">
              
              <div>
                {/* Header Title */}
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <Radar className="w-5 h-5 text-amber-400" />
                    <h3 className="font-extrabold text-sm text-white">Telemetri Detail Kapal</h3>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border uppercase ${
                    selectedVessel.status === 'underway'
                      ? 'bg-cyan-950 text-cyan-300 border-cyan-500/40'
                      : selectedVessel.status === 'discharging' || selectedVessel.status === 'loading'
                      ? 'bg-emerald-950 text-emerald-300 border-emerald-500/40'
                      : 'bg-slate-900 text-slate-300 border-white/20'
                  }`}>
                    {lang === 'ID' ? selectedVessel.statusLabelID : selectedVessel.statusLabelEN}
                  </span>
                </div>

                {/* Vessel Identifiers */}
                <div className="space-y-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase text-slate-400 block">Nama Kapal & Armada:</span>
                    <h4 className="text-base font-extrabold text-white text-cyan-300 mt-0.5">
                      {selectedVessel.name}
                    </h4>
                    <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-1 font-mono">
                      <span>{selectedVessel.imo}</span>
                      <span>•</span>
                      <span>{selectedVessel.mmsi}</span>
                      <span>•</span>
                      <span>{selectedVessel.flag}</span>
                    </div>
                  </div>

                  {/* Route & Cargo Box */}
                  <div className="p-3.5 bg-slate-900/80 rounded-xl border border-white/10 space-y-2">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">Pelabuhan Muat:</span>
                        <span className="font-semibold text-slate-200">{selectedVessel.origin}</span>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">Pelabuhan Bongkar:</span>
                        <span className="font-semibold text-amber-300">{selectedVessel.destination}</span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-white/10 flex justify-between items-center text-xs">
                      <span className="text-slate-400 font-medium">Komoditas & Tonase:</span>
                      <span className="font-bold text-emerald-400">{selectedVessel.cargo} ({selectedVessel.quantity})</span>
                    </div>
                  </div>

                  {/* Live Telemetry Meters Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-center text-xs">
                    <div className="p-2.5 bg-slate-900/60 rounded-xl border border-white/10">
                      <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Kecepatan (SOG)</span>
                      <span className="text-sm font-black text-cyan-300 flex items-center justify-center gap-1">
                        <Zap className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{selectedVessel.speedKnots} Knots</span>
                      </span>
                    </div>

                    <div className="p-2.5 bg-slate-900/60 rounded-xl border border-white/10">
                      <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Arah (COG)</span>
                      <span className="text-sm font-black text-amber-300 flex items-center justify-center gap-1">
                        <Compass className="w-3.5 h-3.5 text-amber-400" />
                        <span>{selectedVessel.headingDeg}° NNE</span>
                      </span>
                    </div>

                    <div className="p-2.5 bg-slate-900/60 rounded-xl border border-white/10 col-span-2 sm:col-span-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Sarat Kapal (Draft)</span>
                      <span className="text-sm font-black text-emerald-300 flex items-center justify-center gap-1">
                        <Waves className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{selectedVessel.draftMeters} Meter</span>
                      </span>
                    </div>
                  </div>

                  {/* Environmental & ETA Info */}
                  <div className="space-y-2 text-xs pt-1">
                    <div className="flex justify-between items-center text-slate-300">
                      <span className="flex items-center gap-1 text-slate-400">
                        <Wind className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Cuaca Laut & Angin:</span>
                      </span>
                      <span className="font-semibold text-slate-200">{selectedVessel.seaCondition} • {selectedVessel.windSpeed}</span>
                    </div>

                    <div className="flex justify-between items-center text-slate-300">
                      <span className="flex items-center gap-1 text-slate-400">
                        <Clock className="w-3.5 h-3.5 text-amber-400" />
                        <span>Estimasi Tiba (ETA):</span>
                      </span>
                      <span className="font-bold text-amber-300">{selectedVessel.eta}</span>
                    </div>
                  </div>

                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-3 border-t border-white/10 space-y-3">
                <a
                  href="#kalkulator"
                  className="w-full py-3 px-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold text-xs rounded-xl shadow-lg border border-cyan-400/30 backdrop-blur-md flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
                >
                  <Ship className="w-4 h-4" />
                  <span>Sewa Kapal / Minta Quote Rute Ini</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <div className="flex items-center justify-between text-[10px] text-slate-400">
                  <span className="flex items-center gap-1 text-emerald-400 font-medium">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>IMO & Insured Certified</span>
                  </span>
                  <span>{selectedVessel.lastUpdated}</span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
