export const apdItems = [
  {
    id: 'apd-wearpack',
    code: 'APD-01',
    name: 'Wearpack / Pakaian Kerja Bengkel',
    mandatory: 'WAJIB',
    standard: 'SNI / Katun Drill Tebal Pas Badan',
    purpose: 'Melindungi tubuh dari percikan oli panas, cairan kimia aki, gesekan komponen tajam, dan mencegah pakaian tersangkut komponen berputar.',
    inspection: 'Pastikan kancing/ritsleting tertutup rapat, tidak ada kain robek menjuntai, dan bebas rendaman bensin.'
  },
  {
    id: 'apd-shoes',
    code: 'APD-02',
    name: 'Safety Shoes (Sepatu Pelindung Baja)',
    mandatory: 'WAJIB',
    standard: 'EN ISO 20345 (Steel Toe Cap 200 Joule & Oil Resistant Sole)',
    purpose: 'Melindungi jari kaki dari kejatuhan komponen mesin/kunci berat serta mencegah terpeleset di lantai berminyak.',
    inspection: 'Periksa ketebalan sol anti-slip, kondisi pelindung ujung baja, dan tali sepatu terikat kuat.'
  },
  {
    id: 'apd-glasses',
    code: 'APD-03',
    name: 'Safety Glasses / Goggles',
    mandatory: 'WAJIB SAAT GERINDA/BOR/UDARA TEKAN',
    standard: 'ANSI Z87.1 Impact Resistant Polycarbonate',
    purpose: 'Melindungi mata dari serpihan bram logam, percikan elektrolit baterai (H2SO4), karat kolong mobil, dan semprotan karburator cleaner.',
    inspection: 'Pastikan lensa jernih tidak buram/retak dan karet penyangga rapat.'
  },
  {
    id: 'apd-gloves',
    code: 'APD-04',
    name: 'Sarung Tangan Mekanik / Nitrile',
    mandatory: 'SESUAI PEKERJAAN',
    standard: 'Cut-Resistant Mechanics / Chemical Nitrile',
    purpose: 'Mencegah luka gores plat tajam, panas komponen knalpot/mesin, dan iritasi kulit akibat oli bekas karsinogenik.',
    inspection: 'DILARANG memakai sarung tangan kain longgar saat mengoperasikan mesin bor duduk atau gerinda berputar.'
  },
  {
    id: 'apd-ear',
    code: 'APD-05',
    name: 'Earplug / Earmuff (Pelindung Pendengaran)',
    mandatory: 'AREA > 85 dB',
    standard: 'NRR 25–30 dB Hearing Protection',
    purpose: 'Mencegah gangguan pendengaran permanen saat menggunakan impact wrench pneumatik, kompresor besar, atau uji mesin RPM tinggi.',
    inspection: 'Bersihkan bantalan earmuff sebelum dan sesudah praktikum.'
  },
  {
    id: 'apd-mask',
    code: 'APD-06',
    name: 'Masker Respirator Debu & Uap Kimia',
    mandatory: 'AREA REM/CAT/EMISI',
    standard: 'N95 / Half-Mask Organic Vapor Cartridge',
    purpose: 'Menyaring debu kampas rem/kopling, asap gas buang (CO/HC), pengamplasan dempul bodi, dan uap pelarut pembersih.',
    inspection: 'Pastikan ventilasi bengkel atau exhaust hose terpasang pada pipa knalpot saat mesin hidup.'
  }
];

export const budaya5R = [
  {
    code: 'R1',
    jp: 'Seiri',
    idName: 'Ringkas',
    desc: 'Memilah peralatan dan komponen di meja kerja: pisahkan alat yang dipakai praktikum hari ini dari alat rusak atau barang tidak perlu.',
    action: 'Beri label merah (Red Tag) pada kunci yang retak/aus dan laporkan ke Toolman.'
  },
  {
    code: 'R2',
    jp: 'Seiton',
    idName: 'Rapi',
    desc: 'Menempatkan setiap alat sesuai garis siluet (shadow board) dan ukuran metrik pada tool caddy sehingga mudah diambil dalam < 30 detik.',
    action: 'Susun kunci pas/ring berurutan dari 8 mm s.d. 24 mm di papan alat.'
  },
  {
    code: 'R3',
    jp: 'Seiso',
    idName: 'Resik',
    desc: 'Membersihkan kunci dari oli/gemuk dengan kain majun dan menyerap tumpahan oli di lantai segera menggunakan serbuk gergaji/oil absorbent.',
    action: '15 menit sebelum jam praktik usai wajib dilaksanakan pembersihan area stall.'
  },
  {
    code: 'R4',
    jp: 'Seiketsu',
    idName: 'Rawat',
    desc: 'Menjaga konsistensi standar kalibrasi alat ukur, pelumasan berkala mekanisme ratchet/ulir, dan pengembalian kunci torsi ke angka minimum.',
    action: 'Kembalikan skala Torque Wrench ke titik terendah sebelum masuk kotak penyimpanan.'
  },
  {
    code: 'R5',
    jp: 'Shitsuke',
    idName: 'Rajin',
    desc: 'Membentuk disiplin karakter mekanik SMK profesional: patuh SOP pabrikan, jujur melapor kerusakan, dan tertib pinjam-kembali kartu bon alat.',
    action: 'Audit kelengkapan toolset oleh ketua kelompok & instruktur sebelum meninggalkan bengkel.'
  }
];

export const safetyPyramid = [
  { level: 1, cls: 't-fatal', label: '1. Kecelakaan Berat / Tertimpa Unit', tip: 'Cegah dengan WAJIB memasang Jack Stand & pengunci mekanis Car Lift', target: '0 Kasus' },
  { level: 2, cls: 't-major', label: '2. Cedera Mata / Luka Bakar / Tersengat', tip: 'Cegah dengan Safety Glasses, lepas terminal negatif (-) aki & isolasi kabel', target: '0 Kasus' },
  { level: 3, cls: 't-minor', label: '3. Luka Lecet Jari Akibat Kunci Selip', tip: 'Cegah dengan ukuran kunci presisi & teknik menarik (Pull, Do Not Push)', target: '0 Kasus' },
  { level: 4, cls: 't-prop', label: '4. Kerusakan Baut Sleek / Alat Patah', tip: 'Cegah dengan tidak menyambung pipa ke kunci & patuhi tabel torsi', target: 'Pantau' },
  { level: 5, cls: 't-near', label: '5. Nearmiss (Tumpahan Oli & Kabel Melintang)', tip: 'Segera bersihkan tumpahan oli & rapikan selang udara setelah dipakai', target: 'Lapor Cepat' }
];

export const emergencyProcedures = [
  {
    title: 'Kebakaran Bahan Bakar / Oli (Kelas B & C)',
    badge: 'APAR CO2 / Dry Powder',
    tone: 'badge-danger',
    steps: [
      'Matikan sakelar panel kelistrikan utama bengkel dan tutup keran jalur bahan bakar.',
      'JANGAN menyiram kebakaran bensin atau oli dengan air karena api akan menyebar.',
      'Gunakan APAR Dry Chemical Powder atau CO2 dengan metode PASS (Pull, Aim, Squeeze, Sweep).',
      'Evakuasi seluruh siswa menuju Titik Kumpul (Assembly Point) sekolah.'
    ]
  },
  {
    title: 'Tumpahan Oli Bekas & Elektrolit Aki (Limbah B3)',
    badge: 'Penanganan B3',
    tone: 'badge-warning',
    steps: [
      'Pasang tanda peringatan lantai licin di sekitar area tumpahan.',
      'Taburkan serbuk penyerap (oil spill absorbent / pasir kering), jangan dibuang ke saluran drainase umum.',
      'Untuk tumpahan air aki (asam sulfat), netralkan dengan larutan soda kue (natrium bikarbonat) dan bilas air mengalir jika terkena kulit.',
      'Kumpulkan residu ke wadah khusus Limbah B3 bengkel.'
    ]
  },
  {
    title: 'Kendaraan Miring pada Dongkrak / Lift',
    badge: 'Stop Work Authority',
    tone: 'badge-info',
    steps: [
      'Hentikan pekerjaan seketika! Dilarang menahan beban kendaraan dengan anggota tubuh.',
      'Jauhkan seluruh siswa minimal 3 meter dari radius kendaraan.',
      'Laporkan segera ke Guru/Instruktur untuk penurunan terkontrol dan reposisi titik tumpu rangka (jacking point).'
    ]
  }
];

export const torqueReferenceTable = [
  { component: 'Busi Mesin Bensin (M12 / M14)', size: '14 mm / 16 mm', torqueNm: '18 – 25 Nm', torqueKgfm: '1.8 – 2.5 kgf·m', notes: 'Jangan over-torque pada kepala silinder aluminium' },
  { component: 'Baut Pembuangan Oli Mesin (Oil Drain Plug)', size: '14 mm / 17 mm', torqueNm: '30 – 40 Nm', torqueKgfm: '3.0 – 4.0 kgf·m', notes: 'Wajib ganti gasket ring aluminium/tembaga baru' },
  { component: 'Baut Kaliper Rem Cakram (Slide Pin)', size: '12 mm / 14 mm', torqueNm: '26 – 34 Nm', torqueKgfm: '2.7 – 3.5 kgf·m', notes: 'Lumasi slide pin dengan grease khusus karet silikon' },
  { component: 'Baut Kepala Silinder (Cylinder Head Bolt)', size: '10 mm / 12 point', torqueNm: '45 – 75 Nm (+90°)', torqueKgfm: '4.6 – 7.6 kgf·m', notes: 'Kencangkan menyilang bertahap dari tengah keluar' },
  { component: 'Mur Roda Mobil Penumpang (Wheel Lug Nut)', size: '19 mm / 21 mm', torqueNm: '95 – 115 Nm', torqueKgfm: '9.7 – 11.7 kgf·m', notes: 'Kencangkan pola bintang (star pattern) dengan kunci torsi' },
  { component: 'Mur As Roda Belakang Sepeda Motor', size: '17 mm / 19 mm', torqueNm: '55 – 88 Nm', torqueKgfm: '5.6 – 9.0 kgf·m', notes: 'Pastikan ketegangan rantai sesuai spesifikasi' }
];

export const jobsheets = [
  {
    id: 'js-01',
    code: 'LKPD-OTO-01',
    title: 'Identifikasi, Penggunaan & Perawatan Hand Tools',
    phase: 'Fase E (Kelas X)',
    duration: '2 × 45 Menit',
    category: 'hand-tool',
    competency: 'Peserta didik mampu memilih, menggunakan kunci pas, ring, kombinasi, socket, dan kunci torsi sesuai standar K3 dan spesifikasi momen pengencangan.',
    requiredTools: ['kunci-pas', 'kunci-ring', 'kunci-kombinasi', 'kunci-socket', 'kunci-torsi'],
    apd: ['Wearpack Kerja', 'Safety Shoes', 'Sarung Tangan Mekanik'],
    steps: [
      'Siapkan kartu bon peminjaman alat dan periksa kelengkapan 1 set Hand Tools pada caddy.',
      'Identifikasi perbedaan profil rahang Kunci Pas, Kunci Ring 12-point, dan Socket 6-point beserta kondisinya.',
      'Lakukan pelepasan 4 baut latihan menggunakan Kunci Ring/Socket dengan posisi menarik gagang ke arah badan.',
      'Setel Kunci Torsi pada nilai 35 Nm dan lakukan pengencangan akhir hingga terdengar bunyi klik.',
      'Kembalikan setelan Kunci Torsi ke angka terendah (nol), bersihkan seluruh kunci dengan majun kering, dan tata sesuai shadow board (5R).'
    ]
  },
  {
    id: 'js-02',
    code: 'LKPD-OTO-02',
    title: 'Pengukuran Presisi Komponen Mesin (Mekanik)',
    phase: 'Fase E (Kelas X)',
    duration: '3 × 45 Menit',
    category: 'measuring-tool',
    competency: 'Peserta didik mampu melakukan kalibrasi nol dan membaca hasil pengukuran Jangka Sorong, Mikrometer Sekrup, Dial Indicator, serta Cylinder Bore Gauge.',
    requiredTools: ['jangka-sorong', 'mikrometer-sekrup', 'dial-indicator', 'cylinder-bore-gauge'],
    apd: ['Wearpack Kerja', 'Safety Shoes'],
    steps: [
      'Bersihkan permukaan benda ukur (cakram rem, piston, poros, silinder) dan anvil alat ukur dengan tisu/kain bersih bebas debu.',
      'Ukur ketebalan piringan cakram rem menggunakan Mikrometer Luar (0–25 mm) setelah melakukan kalibrasi titik nol.',
      'Ukur kedalaman alur tapak ban dan diameter dalam komponen menggunakan Jangka Sorong ketelitian 0.05 mm.',
      'Pasang Dial Indicator pada magnetic base dan periksa keolengan (run-out) piringan cakram rem.',
      'Bandingkan seluruh hasil pengukuran aktual terhadap batas servis buku manual (Service Limit) dan tentukan kesimpulan kelayakan.'
    ]
  },
  {
    id: 'js-03',
    code: 'LKPD-OTO-03',
    title: 'Prosedur Pengangkatan Kendaraan Aman (Jacking & Lifting)',
    phase: 'Fase E / F (Kelas X–XI)',
    duration: '2 × 45 Menit',
    category: 'workshop-equipment',
    competency: 'Peserta didik mampu mengangkat dan menopang kendaraan pada titik tumpu pabrikan (jacking point) menggunakan Dongkrak Hidrolik, Jack Stand, dan Two-Post Lift.',
    requiredTools: ['hydraulic-jack', 'jack-stand', 'hydraulic-lift'],
    apd: ['Wearpack Kerja', 'Safety Shoes Baja', 'Helm Kerja (Bila di bawah Lift)'],
    steps: [
      'Parkirkan kendaraan di permukaan rata, aktifkan rem parkir (handbrake), dan pasang ganjal roda (wheel chock).',
      'Identifikasi titik angkat rangka (pinch weld / crossmember) sesuai buku pedoman reparasi kendaraan.',
      'Pompa Dongkrak Hidrolik secara perlahan, pasang sepasang Jack Stand dengan pin pengaman terkunci sempurna.',
      'Turunkan dongkrak perlahan hingga beban bertumpu penuh pada Jack Stand, lalu goyangkan ringan kendaraan untuk uji stabilitas.',
      'Pada penggunaan Hydraulic Lift, naikkan 15 cm pertama untuk cek keseimbangan arm sebelum mengangkat penuh dan mengunci safety lock mekanis.'
    ]
  },
  {
    id: 'js-04',
    code: 'LKPD-OTO-04',
    title: 'Diagnosa Tekanan Kompresi & Pembongkaran Katup (SST)',
    phase: 'Fase F (Kelas XI–XII)',
    duration: '4 × 45 Menit',
    category: 'sst',
    competency: 'Peserta didik mampu menguji tekanan kompresi silinder mesin dan menggunakan SST Valve Spring Compressor serta Piston Ring Compressor tanpa merusak komponen.',
    requiredTools: ['compression-tester', 'valve-spring-compressor', 'piston-ring-compressor', 'kunci-socket'],
    apd: ['Wearpack Kerja', 'Safety Shoes', 'Safety Glasses (Wajib saat kompresi pegas)'],
    steps: [
      'Panaskan mesin hingga suhu kerja normal, matikan mesin, cabut relai pompa bensin & soket koil pengapian.',
      'Lepas seluruh busi, pasang ulir Compression Tester pada silinder #1 dengan tangan, buka katup gas penuh (WOT), dan starter mesin 4–6 kompresi.',
      'Catat tekanan kompresi silinder #1 s.d. #4 dan hitung selisih antar silinder (maksimal 1.0 bar / 10%).',
      'Pada trainer kepala silinder, pasang Valve Spring Compressor secara tegak lurus untuk melepas kuku katup (cotter) dengan aman.',
      'Rakit kembali ring piston dengan sudut celah 120° dan masukkan piston menggunakan Piston Ring Compressor.'
    ]
  },
  {
    id: 'js-05',
    code: 'LKPD-OTO-05',
    title: 'Pemeriksaan Baterai, Sekring & Sensor dengan Multimeter',
    phase: 'Fase E / F (Kelas X–XI)',
    duration: '2 × 45 Menit',
    category: 'measuring-tool',
    competency: 'Peserta didik mampu mengukur tegangan DC baterai, sistem pengisian alternator, kontinuitas sekring, dan tahanan sensor menggunakan Multimeter Digital.',
    requiredTools: ['multimeter-digital', 'obeng', 'tang'],
    apd: ['Wearpack Kerja', 'Safety Shoes', 'Safety Glasses'],
    steps: [
      'Atur selektor Multimeter Digital ke posisi DC Volt (20V), hubungkan probe merah ke positif (+) dan hitam ke negatif (-) baterai; catat tegangan terbuka (standar 12.4V–12.8V).',
      'Hidupkan mesin pada 2000 RPM dan periksa tegangan pengisian alternator (standar 13.8V–14.5V).',
      'Matikan kunci kontak, cabut sekring dari kotak fuse, putar selektor ke mode Ohm / Continuity Buzzer untuk menguji hubungan sekring.',
      'Ukur nilai resistansi (kΩ) sensor suhu air pendingin (ECT) atau koil pengapian dan cocokkan dengan spesifikasi manual.',
      'Matikan selektor Multimeter ke posisi OFF setelah selesai agar baterai internal alat ukur tidak habis.'
    ]
  }
];
