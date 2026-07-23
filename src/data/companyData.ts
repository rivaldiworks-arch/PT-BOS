import { CompanyInfo, LegalData, ServiceItem, CargoItem, WorkflowStep, VisionPillar } from '../types';

export const companyInfo: CompanyInfo = {
  name: "PT. BILLION OCEAN SHIPPING",
  shortName: "PT. BOS",
  established: "2024",
  email: "Billionoceanshipping@gmail.com",
  phone: "087-888-9-88-599",
  whatsappNumber: "6287888988599",
  address: "JL. Permata Sari Block B 17A Lantai II",
  city: "Tangerang",
  province: "Banten",
  descriptionShort: "PT. Billion Ocean Shipping adalah perusahaan yang bergerak di bidang perkapalan sebagai operator kapal. Kami berkomitmen untuk memberikan layanan transportasi laut yang aman, efisien, dan terpercaya guna mendukung kebutuhan logistik dan distribusi di berbagai wilayah di Indonesia.",
  descriptionFull: [
    "PT. Billion Ocean Shipping adalah perusahaan yang bergerak di bidang perkapalan sebagai operator kapal yang didirikan pada tahun 2024. Kami hadir sebagai solusi profesional dalam mendukung kebutuhan transportasi laut dan logistik maritim yang semakin berkembang di Indonesia.",
    "Sebagai perusahaan yang berfokus pada operasional kapal, kami mengedepankan keselamatan, keandalan, dan efisiensi dalam setiap aktivitas pelayaran. Dengan pendekatan yang profesional dan terstruktur, kami berkomitmen untuk memberikan layanan terbaik yang mampu memenuhi standar industri maritim nasional maupun internasional.",
    "Dalam menjalankan kegiatan usaha, PT. Billion Ocean Shipping didukung oleh tim yang kompeten dan berpengalaman di bidang pelayaran, serta sistem operasional yang dirancang untuk memastikan setiap proses berjalan secara optimal, tepat waktu, dan sesuai dengan regulasi yang berlaku.",
    "Kami memahami bahwa industri logistik laut memiliki peran strategis dalam mendukung pertumbuhan ekonomi, sehingga kami terus berupaya menjadi mitra terpercaya bagi berbagai sektor industri, mulai dari distribusi barang, proyek logistik, hingga kebutuhan transportasi maritim lainnya.",
    "Seiring dengan perkembangan perusahaan, kami berkomitmen untuk terus meningkatkan kualitas layanan, memperluas jaringan operasional, serta mengadopsi inovasi yang relevan guna memberikan nilai tambah bagi pelanggan dan mitra bisnis.",
    "Dengan semangat profesionalisme dan integritas, PT. Billion Ocean Shipping siap menjadi bagian dari solusi logistik maritim yang handal, efisien, dan berkelanjutan."
  ]
};

export const legalData: LegalData = {
  nib: "2511240044066",
  akta: "C-134.HT.03.01 - Th 2003",
  aktaDate: "3 Februari 2003",
  skKemenkumham: "AHU - 0093143.AH.01.01 Tahun 2024",
  npwp: "21.071.066.1-451.000",
  siupKbli: "50131 - Angkutan Dalam Negeri Untuk Barang Umum",
  businessForm: "Perseroan Terbatas (PT)",
  compliancePrinciples: [
    "Kepatuhan Hukum Perundang-undangan Indonesia",
    "Transparansi Operasional Maritim",
    "Standar Keselamatan Pelayaran Internasional (IMO)",
    "Tata Kelola Perusahaan Yang Baik (Good Corporate Governance / GCG)"
  ]
};

export const visionPillars: VisionPillar[] = [
  {
    title: "Menjadi Terpercaya",
    subtitle: "Dikenal karena integritas, konsistensi layanan, dan reputasi unggul",
    points: [
      "Menyediakan layanan transportasi laut yang aman dan tepat waktu",
      "Mengutamakan keselamatan pelayaran dan kepuasan pelanggan",
      "Mengelola armada kapal secara profesional dan efisien",
      "Membangun kerja sama jangka panjang dengan mitra bisnis & stakeholder"
    ]
  },
  {
    title: "Unggul Dalam Operasional",
    subtitle: "Memiliki standar kerja tinggi, efisiensi, dan profesionalisme di setiap lini",
    points: [
      "Operasional kapal berstandar keselamatan & keamanan tinggi",
      "Manajemen transportasi laut barang terintegrasi",
      "Manajemen armada kapal yang terawat dan siap layar",
      "Layanan logistik laut yang tanggap dan efisien"
    ]
  },
  {
    title: "Berkolaborasi",
    subtitle: "Mampu beradaptasi dan membangun sinergi di industri maritim",
    points: [
      "Tim profesional berdedikasi tinggi di bidang maritim",
      "Komitmen tinggi terhadap standar keselamatan pelayaran",
      "Pelayanan responsif, transparan, dan cepat",
      "Operasional efisien yang dipercaya oleh klien & vendor"
    ]
  },
  {
    title: "Berperan Strategis",
    subtitle: "Mendukung distribusi logistik dan pertumbuhan ekonomi maritim Indonesia",
    points: [
      "Terus meningkatkan kualitas layanan maritim berkelanjutan",
      "Menjaga kepercayaan pelanggan melalui profesionalisme",
      "Menerapkan standar operasional tertinggi di industri pelayaran",
      "Mendukung rantai pasok energi dan distribusi komoditas nasional"
    ]
  }
];

export const servicesData: ServiceItem[] = [
  {
    id: "ship-operation",
    title: "Operasional Kapal",
    subtitle: "Ship Operation",
    description: "PT. Billion Ocean Shipping menyediakan layanan operasional kapal yang dikelola secara profesional dan berintegritas. Kami memastikan setiap kegiatan pelayaran berjalan dengan baik berstandar keselamatan tinggi, efisiensi operasional, serta kepatuhan terhadap regulasi maritime.",
    features: [
      "Pengelolaan jadwal pelayaran (Sailing Schedule Management)",
      "Monitoring operasional kapal real-time",
      "Pengawasan keselamatan pelayaran (Safety Compliance)",
      "Koordinasi dengan pelabuhan dan otoritas maritim terkait"
    ],
    badge: "Professional Operation"
  },
  {
    id: "sea-freight",
    title: "Transportasi Laut Barang",
    subtitle: "Sea Freight Services",
    description: "Kami melayani pengangkutan berbagai jenis muatan melalui jalur laut dengan sistem yang aman dan tepat waktu. Layanan ini dirancang untuk memenuhi kebutuhan logistik baik skala kecil maupun besar di seluruh Indonesia.",
    features: [
      "Pengangkutan muatan curah & mineral cargo skala besar",
      "Sistem jaminan keamanan kargo dan tepat waktu",
      "Jangkauan rute pelayaran antar pulau di Indonesia",
      "Penanganan profesional sesuai spesifikasi muatan"
    ],
    highlights: [
      "Batu Bara", "Nickel Ore", "Batu Split", "Bauksit", "Cangkang Sawit", "Pasir Silica", "Biji Besi"
    ],
    badge: "Cargo Transport"
  },
  {
    id: "vessel-charter",
    title: "Charter Kapal",
    subtitle: "Sewa Kapal / Vessel Chartering",
    description: "PT. Billion Ocean Shipping menyediakan layanan penyewaan kapal (charter) untuk berbagai kebutuhan distribusi jangka pendek maupun jangka panjang dengan armada terawat baik.",
    features: [
      "Fleksibilitas skema charter sesuai kebutuhan spesifik klien",
      "Armada kapal dikelola dan dirawat sesuai standar maritim",
      "Dukungan operasional penuh 24/7 dari tim teknis experienced"
    ],
    types: [
      {
        code: "TC",
        name: "Time Charter",
        desc: "Penyewaan kapal berdasarkan kurun waktu tertentu dengan pengoperasian oleh crew berdedikasi."
      },
      {
        code: "FC",
        name: "Freight Charter",
        desc: "Penyewaan kapal berdasarkan volume/tonase muatan dari pelabuhan muat ke pelabuhan bongkar."
      }
    ],
    badge: "Flexible Chartering"
  }
];

export const cargoData: CargoItem[] = [
  {
    id: "coal",
    name: "Coal Bulk Cargo",
    code: "BATU BARA",
    description: "Kami melayani angkutan batu bara untuk kebutuhan industri energi dalam negeri, luar negeri, serta manufaktur.",
    clients: ["PLN", "PLTU", "SMELTER", "PABRIK DI INDONESIA"],
    iconName: "Flame",
    properties: ["High Energy Industry Supply", "Safe Moisture Control", "Large Capacity Bulk Transport"]
  },
  {
    id: "nickel",
    name: "Nickel Ore Bulk",
    code: "NICKEL ORE",
    description: "Kami melayani angkutan Nickel Ore untuk kebutuhan industri energi dalam negeri, luar negeri, dan manufaktur smelter.",
    clients: ["PLN", "PLTU", "SMELTER", "PABRIK DI INDONESIA"],
    iconName: "ShieldCheck",
    properties: ["Liquefaction Control IMO Compliant", "Strategic Smelter Supply Chain", "Custom Barging Route"]
  },
  {
    id: "bauxite",
    name: "Bauksit Bulk Cargo",
    code: "BAUKSIT",
    description: "Kami melayani angkutan Bauksit untuk kebutuhan industri energi dan pengolahan dalam negeri, luar negeri, dan manufaktur.",
    clients: ["PLN", "PLTU", "SMELTER", "PABRIK DI INDONESIA"],
    iconName: "Box",
    properties: ["Alumina Smelter Feedstock", "High Bulk Transport Efficiency", "Strict Weight & Volume Verification"]
  },
  {
    id: "silica",
    name: "Pasir Silica Bulk",
    code: "PASIR SILICA",
    description: "Kami melayani angkutan Pasir Silica untuk kebutuhan industri energi dalam negeri, luar negeri, dan manufaktur kaca/semen.",
    clients: ["PLN", "PLTU", "SMELTER", "PABRIK DI INDONESIA"],
    iconName: "Layers",
    properties: ["Contamination-Free Hold", "Dry Bulk Shipping Protocol", "Precision Loading Procedure"]
  },
  {
    id: "iron-ore",
    name: "Biji Besi (Iron Ore)",
    code: "BIJI BESI",
    description: "Kami melayani angkutan Biji Besi (Iron Ore) untuk kebutuhan industri energi dalam negeri, luar negeri, dan manufaktur baja.",
    clients: ["PLN", "PLTU", "SMELTER", "PABRIK DI INDONESIA"],
    iconName: "Cpu",
    properties: ["Heavy Density Cargo Protocol", "Hold Structural Safety Inspection", "Fast Discharge Turnaround"]
  }
];

export const mineralHandlingStandards: string[] = [
  "Kepatuhan terhadap regulasi IMO (International Maritime Organization)",
  "Pengendalian risiko liquefaction dan keselamatan muatan (Insurance & Safe Moisture Limit)",
  "Monitoring kondisi muatan secara berkelanjutan selama pelayaran (24/7 Voyage Tracking)",
  "Prosedur loading & unloading yang aman, presisi, dan efisien"
];

export const workflowSteps: WorkflowStep[] = [
  {
    step: 1,
    code: "CLIENT",
    title: "Permintaan Klien",
    description: "Klien menyampaikan spesifikasi muatan, rute pelayaran, tonase, dan jadwal pengiriman.",
    detail: "Permintaan diawal dari pihak penyewa/klien dengan menyampaikan detail jenis cargo, pelabuhan muat/bongkar, dan target laycan."
  },
  {
    step: 2,
    code: "SHIPPING INSTRUCTION (SI)",
    title: "Instruksi Pengiriman",
    description: "Penerbitan dokumen Instruksi Pengiriman (SI) yang memuat rincian operasional kargo.",
    detail: "Dokumen acuan resmi dari klien yang berisi data muatan, shipper, consignee, pelabuhan muat & bongkar, serta estimasi kuantitas."
  },
  {
    step: 3,
    code: "SPAL",
    title: "Surat Perjanjian Angkutan Laut",
    description: "Penandatanganan SPAL sebagai kesepakatan hukum resmi chartering antara Klien dan Operator Kapal.",
    detail: "Kontrak kerja sama maritim yang mengikat hak & kewajiban pemilik cargo dan operator kapal termasuk besaran freight rate, demurrage & laytime."
  },
  {
    step: 4,
    code: "LAYCAN",
    title: "Laydays & Cancelling Date",
    description: "Penetapan rentang waktu kesiapan kapal tiba di pelabuhan muat (Laycan Window).",
    detail: "Periode di mana kapal harus tiba dan bersiap untuk memuat kargo (NOR - Notice of Readiness)."
  },
  {
    step: 5,
    code: "LOADING",
    title: "Proses Pemuatan Kargo",
    description: "Pelaksanaan pemuatan kargo ke palka/tongkang dengan pengawasan keselamatan & draft survey.",
    detail: "Pemuatan diawasi tim operasional & surveyor independen untuk memastikan stabilitas kapal, distribusi muatan, dan jumlah tonase tepat."
  },
  {
    step: 6,
    code: "SAILING",
    title: "Pelayaran Berlayar",
    description: "Kapal berlayar menuju pelabuhan tujuan dengan monitoring kondisi kargo 24/7.",
    detail: "Proses voyaging yang dipantau real-time oleh tim operasional BOS untuk memastikan keselamatan pelayaran dan update ETA kepada klien."
  },
  {
    step: 7,
    code: "UNLOADING",
    title: "Proses Pembongkaran",
    description: "Pembongkaran kargo secara efisien dan aman di pelabuhan pembongkaran tujuan.",
    detail: "Selesainya proses pengiriman dengan penyerahan kargo kepada consignee, dilanjutkan dengan penyelesaian administrasi & outturn survey."
  }
];
