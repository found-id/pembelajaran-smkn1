const categories = [
  {
    id: "hand-tool",
    name: "Alat Tangan",
    englishName: "Hand Tools",
    code: "MOD-01",
    description: "Peralatan dasar mekanik yang dioperasikan menggunakan tenaga tangan manusia tanpa bantuan listrik atau pneumatik. Penguasaan hand tools adalah fondasi kompetensi utama teknisi otomotif.",
    icon: "Wrench",
    color: "#2563EB",
    badgeTone: "badge-info",
    toolCount: 10,
    slug: "hand-tool"
  },
  {
    id: "power-tool",
    name: "Alat Listrik & Pneumatik",
    englishName: "Power Tools",
    code: "MOD-02",
    description: "Peralatan bertenaga listrik atau udara bertekanan untuk mempercepat pembongkaran, pengeboran, penggerindaan, dan penyempurnaan permukaan komponen bengkel.",
    icon: "Zap",
    color: "#10B981",
    badgeTone: "badge-success",
    toolCount: 5,
    slug: "power-tool"
  },
  {
    id: "measuring-tool",
    name: "Alat Ukur Presisi",
    englishName: "Measuring Tools",
    code: "MOD-03",
    description: "Instrumen pengukuran mekanis, pneumatis, dan elektrikal berketelitian tinggi untuk memeriksa keausan komponen mesin, celah katup, keolengan poros, dan kelistrikan kendaraan.",
    icon: "Ruler",
    color: "#7C3AED",
    badgeTone: "badge-accent",
    toolCount: 5,
    slug: "measuring-tool"
  },
  {
    id: "workshop-equipment",
    name: "Peralatan Bengkel",
    englishName: "Workshop Equipment",
    code: "MOD-04",
    description: "Perlengkapan penunjang utama operasional bengkel otomotif meliputi pengangkat hidrolik, penopang keselamatan, kompresor udara, derek mesin, dan mesin servis ban.",
    icon: "Settings",
    color: "#F59E0B",
    badgeTone: "badge-warning",
    toolCount: 6,
    slug: "workshop-equipment"
  },
  {
    id: "sst",
    name: "Special Service Tool",
    englishName: "SST (Alat Khusus Pabrikan)",
    code: "MOD-05",
    description: "Alat khusus berstandar pabrikan (OEM) untuk pembongkaran dan perakitan komponen spesifik seperti bearing press-fit, pegas katup, ring piston, dan uji kompresi silinder.",
    icon: "Cpu",
    color: "#EF4444",
    badgeTone: "badge-danger",
    toolCount: 5,
    slug: "sst"
  }
];

export default categories;
