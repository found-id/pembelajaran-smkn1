const tools = [
  // ===== HAND TOOLS =====
  {
    id: "kunci-pas",
    name: "Kunci Pas (Open-end Wrench)",
    category: "hand-tool",
    image: "/images/tools/01_Kunci_Pas.png",
    shortDescription: "Kunci terbuka dua sisi dengan ukuran berbeda untuk mengencangkan baut dan mur.",
    function: "Digunakan untuk mengencangkan atau mengendurkan baut dan mur pada kendaraan dan mesin.",
    description: "Kunci pas adalah alat tangan dasar yang memiliki dua kepala terbuka di kedua ujungnya dengan ukuran yang berbeda. Alat ini terbuat dari baja karbon tinggi atau baja alloy yang telah diproses dengan perlakuan panas untuk mendapatkan kekerasan optimal. Kunci pas tersedia dalam berbagai ukuran mulai dari 6mm hingga 32mm untuk standar metrik.",
    advantages: [
      "Dapat digunakan di ruang sempit karena tidak memerlukan akses dari atas",
      "Tersedia dalam berbagai ukuran untuk berbagai aplikasi",
      "Dua ukuran berbeda dalam satu alat menghemat biaya",
      "Mudah dibawa dan disimpan",
      "Tahan lama jika dirawat dengan baik"
    ],
    disadvantages: [
      "Hanya dapat bekerja pada sudut terbatas (sekitar 30 derajat per ayunan)",
      "Risiko selip lebih tinggi dibanding kunci ring",
      "Tidak cocok untuk torsi tinggi",
      "Dapat merusak sudut baut jika tidak pas ukurannya"
    ],
    workingPrinciple: "Kunci pas bekerja berdasarkan prinsip momen gaya. Gaya yang diberikan pada gagang kunci dikalikan dengan panjang lengan menghasilkan torsi yang digunakan untuk memutar baut atau mur. Kepala terbuka mencengkeram dua sisi paralel dari kepala baut.",
    usageInstructions: [
      "Pilih ukuran kunci yang tepat sesuai kepala baut atau mur",
      "Pastikan kunci benar-benar masuk ke kepala baut dengan pas",
      "Tarik kunci ke arah badan (pull don't push) untuk menghindari cedera jika selip",
      "Gunakan ayunan pendek di ruang terbatas",
      "Jangan gunakan pipa atau ekstensi sebagai panjang tambahan"
    ],
    maintenance: [
      "Bersihkan dengan lap kering setelah digunakan",
      "Lumasi dengan minyak tipis secara berkala untuk mencegah karat",
      "Simpan di tempat kering dan terorganisir",
      "Periksa secara berkala apakah ada keretakan atau deformasi",
      "Jangan gunakan alat yang sudah rusak atau deformasi"
    ],
    safetyTips: [
      "Selalu tarik kunci, jangan dorong",
      "Pastikan posisi kaki stabil saat menggunakan kunci",
      "Gunakan ukuran yang tepat, jangan gunakan yang longgar",
      "Gunakan sarung tangan jika bekerja dengan baut berkarat",
      "Pastikan tidak ada orang di belakang Anda saat kunci selip"
    ],
    commonMistakes: [
      "Menggunakan ukuran yang tidak pas (terlalu besar) sehingga merusak sudut baut",
      "Mendorong kunci alih-alih menariknya",
      "Menambahkan pipa untuk menambah momen, menyebabkan kerusakan alat",
      "Tidak membersihkan alat setelah digunakan sehingga berkarat"
    ],
    interestingFacts: [
      "Kunci pas pertama dipatenkan pada tahun 1835 oleh Solymon Merrick",
      "Standar metrik (mm) dan imperial (inch) adalah dua sistem ukuran yang berbeda",
      "Kunci pas baja vanadium chromium adalah yang paling kuat dan tahan lama"
    ],
    youtubeVideoId: "z1wIiUmT0ZE",
    relatedTools: ["kunci-ring", "kunci-kombinasi", "kunci-adjustable"],
    quizQuestions: [
      {
        id: "kp-q1",
        type: "multiple-choice",
        question: "Apa fungsi utama kunci pas?",
        options: ["Memotong baut", "Mengencangkan atau mengendurkan baut dan mur", "Mengukur diameter baut", "Membersihkan ulir baut"],
        correctAnswer: 1,
        explanation: "Kunci pas digunakan untuk mengencangkan atau mengendurkan baut dan mur pada kendaraan dan mesin."
      },
      {
        id: "kp-q2",
        type: "true-false",
        question: "Kunci pas dapat digunakan untuk memberikan torsi yang sangat tinggi dengan aman.",
        correctAnswer: false,
        explanation: "Kunci pas tidak cocok untuk torsi tinggi karena risikonya selip yang dapat merusak baut atau menyebabkan cedera."
      },
      {
        id: "kp-q3",
        type: "multiple-choice",
        question: "Bagaimana cara yang benar menggunakan kunci pas?",
        options: ["Mendorong kunci menjauh dari badan", "Menarik kunci ke arah badan", "Memutar dengan kedua tangan", "Menggunakan pipa tambahan untuk torsi lebih besar"],
        correctAnswer: 1,
        explanation: "Selalu tarik kunci ke arah badan untuk menghindari cedera jika kunci tiba-tiba selip."
      }
    ]
  },
  {
    id: "kunci-ring",
    name: "Kunci Ring (Ring Wrench)",
    category: "hand-tool",
    image: "/images/tools/02_Kunci_Ring.png",
    shortDescription: "Kunci dengan kepala tertutup berbentuk ring untuk mencengkeram seluruh sisi kepala baut.",
    function: "Mengencangkan dan mengendurkan baut dan mur dengan mencengkeram seluruh sisi kepala baut secara merata.",
    description: "Kunci ring memiliki kepala tertutup berbentuk cincin yang mencengkeram seluruh 6 sisi kepala baut atau mur. Desain tertutup ini memberikan kekuatan cengkraman yang jauh lebih baik dibanding kunci pas, sehingga mengurangi risiko selip dan kerusakan pada kepala baut. Tersedia dalam ukuran 8mm hingga 36mm.",
    advantages: [
      "Mencengkeram 6 sisi baut secara merata, mengurangi risiko selip",
      "Dapat memberikan torsi lebih tinggi dibanding kunci pas",
      "Lebih aman digunakan karena tidak mudah selip",
      "Ideal untuk baut yang sangat ketat atau berkarat"
    ],
    disadvantages: [
      "Membutuhkan akses dari atas kepala baut",
      "Tidak bisa digunakan di posisi yang sangat terbatas",
      "Lebih berat dibanding kunci pas",
      "Harus diangkat dan dipasang ulang setiap ayunan"
    ],
    workingPrinciple: "Kepala ring yang berbentuk 12 titik (double hexagonal) atau 6 titik (hexagonal) mencengkeram seluruh permukaan kepala baut. Ini mendistribusikan gaya secara merata ke semua sisi, memungkinkan torsi lebih tinggi dengan risiko kerusakan yang lebih rendah.",
    usageInstructions: [
      "Pilih ukuran kunci yang tepat - pastikan pas dengan kepala baut",
      "Pasang kepala ring dengan benar ke atas kepala baut",
      "Tarik gagang ke arah yang diperlukan",
      "Angkat dan putar ulang posisi kunci untuk ayunan berikutnya",
      "Untuk ruang sempit, gunakan kunci ring dengan offset (kepala miring)"
    ],
    maintenance: [
      "Bersihkan kotoran dan oli setelah setiap penggunaan",
      "Lumasi kepala dan gagang dengan minyak ringan",
      "Simpan teratur di panel alat atau wadah khusus",
      "Periksa kepala ring dari keausan secara berkala"
    ],
    safetyTips: [
      "Pastikan kepala ring terpasang sempurna sebelum memberikan gaya",
      "Gunakan kunci dengan panjang gagang yang sesuai kebutuhan torsi",
      "Hindari penggunaan pipa tambahan pada gagang",
      "Selalu tarik, jangan dorong"
    ],
    commonMistakes: [
      "Menggunakan kunci ring yang ukurannya tidak tepat",
      "Tidak memeriksa kondisi kunci sebelum digunakan",
      "Memberikan torsi berlebihan yang melebihi kapasitas kunci"
    ],
    interestingFacts: [
      "Kunci ring 12 titik memungkinkan penempatan setiap 30 derajat, lebih fleksibel di ruang sempit",
      "Material vanadium chromium membuat kunci ring sangat kuat dan anti karat"
    ],
    youtubeVideoId: "5KyeM8yK4Rg",
    relatedTools: ["kunci-pas", "kunci-kombinasi", "kunci-socket"],
    quizQuestions: [
      {
        id: "kr-q1",
        type: "multiple-choice",
        question: "Apa keunggulan utama kunci ring dibanding kunci pas?",
        options: ["Lebih ringan", "Mencengkeram seluruh sisi baut sehingga tidak mudah selip", "Lebih murah", "Bisa digunakan di ruang sangat sempit"],
        correctAnswer: 1,
        explanation: "Kunci ring mencengkeram seluruh 6 sisi kepala baut secara merata, sehingga jauh lebih kecil kemungkinan selip dibanding kunci pas."
      },
      {
        id: "kr-q2",
        type: "true-false",
        question: "Kunci ring bisa langsung digunakan tanpa mengangkatnya setelah setiap ayunan.",
        correctAnswer: false,
        explanation: "Kunci ring harus diangkat dan dipindahkan setelah setiap ayunan karena kepala tertutupnya tidak bisa di-ratchet."
      }
    ]
  },
  {
    id: "kunci-kombinasi",
    name: "Kunci Kombinasi (Combination Wrench)",
    category: "hand-tool",
    image: "/images/tools/03_Kunci_Kombinasi.png",
    shortDescription: "Kunci dengan satu sisi pas dan satu sisi ring dalam ukuran yang sama.",
    function: "Menggabungkan fungsi kunci pas dan kunci ring dalam satu alat, sangat serbaguna untuk berbagai situasi kerja.",
    description: "Kunci kombinasi menggabungkan kelebihan kunci pas (cocok untuk ruang sempit) dan kunci ring (kekuatan cengkraman lebih baik) dalam satu alat. Kedua ujungnya memiliki ukuran yang sama, sehingga teknisi hanya perlu membawa satu kunci untuk setiap ukuran baut.",
    advantages: [
      "Dua fungsi dalam satu alat",
      "Efisiensi waktu - tidak perlu berganti alat",
      "Sangat serbaguna untuk berbagai situasi",
      "Hemat ruang penyimpanan"
    ],
    disadvantages: [
      "Lebih berat dari masing-masing kunci tunggal",
      "Harga lebih mahal per unit dibanding kunci tunggal"
    ],
    workingPrinciple: "Sisi ring menggunakan 12 titik untuk mencengkeram kepala baut secara penuh, sedangkan sisi pas memiliki dua jaw terbuka untuk aplikasi di ruang terbatas. Kedua sisi memiliki ukuran yang identik.",
    usageInstructions: [
      "Gunakan sisi ring untuk tahap awal pengencangan atau pembukaan baut yang sangat ketat",
      "Beralih ke sisi pas untuk pengencangan akhir di ruang sempit",
      "Pilih ukuran yang tepat untuk baut yang akan dikerjakan"
    ],
    maintenance: [
      "Bersihkan setelah digunakan",
      "Simpan di tempat kering",
      "Lumasi secara berkala"
    ],
    safetyTips: [
      "Pastikan menggunakan ukuran yang tepat",
      "Selalu tarik, jangan dorong",
      "Periksa kondisi alat sebelum digunakan"
    ],
    commonMistakes: [
      "Menggunakan sisi yang salah untuk situasi yang tidak tepat"
    ],
    interestingFacts: [
      "Kunci kombinasi adalah yang paling umum dimiliki oleh teknisi otomotif profesional"
    ],
    youtubeVideoId: "midJc3nayPo",
    relatedTools: ["kunci-pas", "kunci-ring", "kunci-socket"],
    quizQuestions: [
      {
        id: "kkomb-q1",
        type: "multiple-choice",
        question: "Apa yang membuat kunci kombinasi disebut 'kombinasi'?",
        options: ["Memiliki dua ukuran berbeda", "Menggabungkan sisi pas dan sisi ring dalam ukuran yang sama", "Dapat dikombinasikan dengan alat lain", "Memiliki tiga fungsi sekaligus"],
        correctAnswer: 1,
        explanation: "Kunci kombinasi menggabungkan sisi pas (open-end) dan sisi ring dalam satu alat dengan ukuran yang sama di kedua ujungnya."
      }
    ]
  },
  {
    id: "kunci-socket",
    name: "Kunci Socket (Socket Wrench)",
    category: "hand-tool",
    image: "/images/tools/04_Kunci_Socket.png",
    shortDescription: "Sistem kunci dengan socket yang dapat diganti-ganti dan drive ratchet untuk kecepatan kerja tinggi.",
    function: "Mengencangkan dan mengendurkan baut dengan kecepatan tinggi menggunakan mekanisme ratchet, cocok untuk pekerjaan bervolume tinggi.",
    description: "Kunci socket adalah sistem alat yang terdiri dari handle ratchet dan berbagai socket yang dapat dipertukarkan. Socket tersedia dalam ukuran 6mm hingga 32mm atau lebih, dengan drive size 1/4\", 3/8\", dan 1/2\". Mekanisme ratchet memungkinkan penggunaan terus-menerus tanpa perlu melepas socket dari baut.",
    advantages: [
      "Mekanisme ratchet memungkinkan kerja cepat tanpa melepas socket",
      "Satu handle dapat digunakan dengan berbagai ukuran socket",
      "Tersedia ekstensi dan adaptor untuk akses ke area sulit",
      "Tersedia dalam set lengkap yang ekonomis",
      "Deep socket untuk baut dengan batang yang panjang"
    ],
    disadvantages: [
      "Memerlukan investasi awal yang lebih besar untuk set lengkap",
      "Mekanisme ratchet bisa aus dan perlu perawatan",
      "Tidak cocok untuk ruang yang sangat sempit tanpa aksesori tambahan"
    ],
    workingPrinciple: "Mekanisme ratchet menggunakan pawl (pengunci satu arah) yang memungkinkan gagang berputar ke satu arah untuk mengencangkan/mengendurkan, dan melewati gigi saat dibalik. Socket menghubungkan ke drive ratchet melalui drive square yang mengunci saat ada torsi.",
    usageInstructions: [
      "Pilih ukuran socket yang sesuai dengan kepala baut",
      "Pasang socket ke drive ratchet dengan cara menekan dan mengklik",
      "Atur arah ratchet (mengencangkan/mengendurkan) dengan tuas selector",
      "Pasang socket ke kepala baut dan putar handle bolak-balik",
      "Gunakan ekstensi jika baut berada di tempat yang dalam"
    ],
    maintenance: [
      "Bersihkan socket dan ratchet dari kotoran dan oli",
      "Lumasi mekanisme ratchet dengan oli ringan secara berkala",
      "Simpan dalam kotak atau panel yang teratur",
      "Periksa dan perbaiki mekanisme ratchet yang tidak berfungsi baik"
    ],
    safetyTips: [
      "Pastikan socket terkunci sempurna di drive ratchet sebelum digunakan",
      "Gunakan ukuran drive yang sesuai dengan besarnya torsi yang dibutuhkan",
      "Jangan gunakan ekstensi yang terlalu panjang tanpa penopang"
    ],
    commonMistakes: [
      "Menggunakan socket ukuran 1/4\" drive untuk baut yang membutuhkan torsi tinggi",
      "Tidak memasang socket dengan sempurna sehingga lepas saat digunakan",
      "Tidak membersihkan socket sehingga kotoran masuk ke mekanisme ratchet"
    ],
    interestingFacts: [
      "Ratchet pertama dipatenkan pada tahun 1863",
      "Mekanisme ratchet modern memiliki hingga 120 gigi, memungkinkan kerja di ruang 3 derajat"
    ],
    youtubeVideoId: "oNk2AGNVoG0",
    relatedTools: ["kunci-torsi", "kunci-ring", "kunci-pas"],
    quizQuestions: [
      {
        id: "ks-q1",
        type: "multiple-choice",
        question: "Apa keunggulan utama kunci socket dibanding kunci ring biasa?",
        options: ["Lebih kuat", "Lebih murah", "Mekanisme ratchet memungkinkan kerja tanpa melepas socket dari baut", "Lebih ringan"],
        correctAnswer: 2,
        explanation: "Mekanisme ratchet memungkinkan pengguna memutar handle bolak-balik tanpa perlu melepas dan memindahkan socket, sehingga pekerjaan menjadi lebih cepat."
      },
      {
        id: "ks-q2",
        type: "multiple-choice",
        question: "Berapa ukuran drive yang umum digunakan pada kunci socket?",
        options: ["6mm, 12mm, 24mm", "1/4\", 3/8\", 1/2\"", "Small, Medium, Large", "A, B, C"],
        correctAnswer: 1,
        explanation: "Kunci socket menggunakan standar drive 1/4\", 3/8\", dan 1/2\" yang menentukan kapasitas torsinya."
      }
    ]
  },
  {
    id: "kunci-torsi",
    name: "Kunci Torsi (Torque Wrench)",
    category: "hand-tool",
    image: "/images/tools/05_Kunci_Torsi.png",
    shortDescription: "Kunci pengukur torsi yang memungkinkan pengencangan baut dengan presisi sesuai spesifikasi pabrikan.",
    function: "Mengencangkan baut dan mur dengan nilai torsi yang terukur dan tepat sesuai spesifikasi yang ditentukan pabrikan kendaraan.",
    description: "Kunci torsi adalah instrumen presisi yang digunakan untuk mengencangkan baut dengan nilai torsi tertentu. Ini sangat penting dalam perawatan kendaraan karena pengencangan yang kurang atau berlebih dapat menyebabkan kebocoran, kerusakan komponen, atau bahkan kegagalan fungsi. Tersedia dalam tipe klik (click type), beam type, dan digital.",
    advantages: [
      "Memastikan torsi yang tepat sesuai spesifikasi pabrikan",
      "Mencegah kerusakan akibat pengencangan berlebih atau kurang",
      "Meningkatkan keselamatan kendaraan",
      "Tersedia dalam berbagai rentang torsi",
      "Tipe klik memberikan konfirmasi audio saat torsi tercapai"
    ],
    disadvantages: [
      "Harga lebih mahal dibanding kunci biasa",
      "Perlu kalibrasi berkala untuk akurasi",
      "Tidak boleh digunakan untuk mengendurkan baut (kecuali yang dirancang untuk itu)",
      "Memerlukan tabel spesifikasi torsi yang akurat"
    ],
    workingPrinciple: "Kunci torsi klik menggunakan mekanisme pegas yang dikalibrasi. Saat torsi yang ditetapkan tercapai, mekanisme internal 'klik' dan gagang bergerak, memberikan sinyal kepada teknisi untuk berhenti. Kunci torsi beam menggunakan defleksi batang logam untuk menunjukkan torsi pada skala.",
    usageInstructions: [
      "Baca spesifikasi torsi dari buku panduan kendaraan",
      "Set nilai torsi pada kunci sesuai spesifikasi",
      "Pasang socket yang sesuai pada kunci torsi",
      "Kencangkan baut secara bertahap hingga terdengar/terasa 'klik'",
      "Segera berhenti saat terdengar klik - jangan melanjutkan",
      "Reset kunci ke nilai terendah setelah digunakan untuk menjaga akurasi pegas"
    ],
    maintenance: [
      "Kalibrasi kunci torsi setiap 5.000 siklus penggunaan atau setahun sekali",
      "Simpan di case khusus pada nilai torsi terendah",
      "Jangan menjatuhkan kunci torsi - dapat mengubah akurasi kalibrasi",
      "Bersihkan dengan lap lembab, jangan rendam dalam cairan"
    ],
    safetyTips: [
      "Selalu gunakan kunci torsi untuk baut kritis seperti baut roda, baut kepala silinder",
      "Jangan gunakan sebagai kunci biasa untuk mengendurkan baut sangat ketat",
      "Periksa kalibrasi sebelum digunakan untuk pekerjaan kritis"
    ],
    commonMistakes: [
      "Menyimpan kunci torsi pada nilai torsi tinggi, merusak pegas",
      "Mengabaikan bunyi klik dan melanjutkan pengencangan",
      "Tidak mengkalibrasi kunci torsi secara berkala",
      "Menggunakan kunci torsi untuk mengendurkan baut"
    ],
    interestingFacts: [
      "Baut roda mobil umumnya membutuhkan torsi 80-120 Nm tergantung spesifikasi",
      "Baut kepala silinder sering memerlukan prosedur pengencangan khusus dalam beberapa tahap",
      "Kunci torsi digital modern dapat menyimpan hingga 100 nilai torsi preset"
    ],
    youtubeVideoId: "774ihmEI_VI",
    relatedTools: ["kunci-socket", "kunci-ring", "kunci-pas"],
    quizQuestions: [
      {
        id: "kt-q1",
        type: "multiple-choice",
        question: "Mengapa kunci torsi sangat penting dalam perawatan kendaraan?",
        options: ["Karena lebih kuat dari kunci biasa", "Karena memastikan pengencangan yang tepat sesuai spesifikasi pabrikan", "Karena lebih cepat dari kunci biasa", "Karena bisa membuka semua ukuran baut"],
        correctAnswer: 1,
        explanation: "Kunci torsi memastikan baut dikencangkan dengan nilai torsi yang tepat sesuai spesifikasi pabrikan, mencegah kerusakan akibat pengencangan berlebih atau kurang."
      },
      {
        id: "kt-q2",
        type: "true-false",
        question: "Kunci torsi harus disimpan pada nilai torsi maksimum agar pegas tetap tertekan dan akurat.",
        correctAnswer: false,
        explanation: "Kunci torsi harus disimpan pada nilai torsi terendah atau nol untuk mencegah pegas melemah akibat terkompresi terus-menerus."
      },
      {
        id: "kt-q3",
        type: "multiple-choice",
        question: "Apa yang harus dilakukan saat kunci torsi jenis klik berbunyi 'klik'?",
        options: ["Teruskan mengencangkan beberapa putaran lagi", "Segera berhenti - torsi yang ditentukan telah tercapai", "Ganti ke kunci yang lebih besar", "Mulai dari awal"],
        correctAnswer: 1,
        explanation: "Bunyi 'klik' pada kunci torsi menandakan torsi yang ditentukan telah tercapai. Melanjutkan pengencangan akan menyebabkan torsi berlebih."
      }
    ]
  },
  {
    id: "allen-key",
    name: "Kunci Allen (Allen Key / Hex Key)",
    category: "hand-tool",
    image: "/images/tools/06_Kunci_Allen.png",
    shortDescription: "Kunci heksagonal berbentuk L untuk baut dengan lubang segi enam di kepala bautnya.",
    function: "Mengencangkan dan mengendurkan baut socket head (baut dengan lubang heksagonal di tengah kepala bautnya).",
    description: "Allen key atau hex key adalah alat berbentuk L sederhana dengan penampang segi enam. Alat ini dirancang khusus untuk baut socket head cap screw yang memiliki lubang segi enam di kepala bautnya. Sangat umum digunakan pada kendaraan modern, furnitur rakitan, dan peralatan presisi.",
    advantages: [
      "Desain kompak cocok untuk ruang yang sangat sempit",
      "Dapat memberikan torsi tinggi menggunakan sisi panjang sebagai gagang",
      "Tersedia dalam berbagai ukuran dalam satu set yang kompak",
      "Tidak mudah selip jika ukuran tepat"
    ],
    disadvantages: [
      "Hanya cocok untuk baut socket head",
      "Kepala baut mudah rusak jika menggunakan ukuran yang tidak tepat",
      "Versi L biasa tidak memiliki ratchet"
    ],
    workingPrinciple: "Ujung segi enam masuk ke dalam lubang segi enam pada kepala baut. Saat diputar, gaya ditransfer secara merata ke seluruh dinding lubang, memungkinkan pengencangan dengan torsi yang relatif tinggi untuk ukurannya.",
    usageInstructions: [
      "Pilih ukuran yang benar-benar pas dengan lubang baut",
      "Gunakan sisi pendek untuk akses lebih mudah di ruang sempit",
      "Gunakan sisi panjang untuk torsi lebih besar",
      "Jangan gunakan dengan memaksa jika tidak muat"
    ],
    maintenance: [
      "Simpan dalam set yang teratur",
      "Bersihkan dari kotoran dan oli",
      "Ganti jika ujung sudah aus atau membulat"
    ],
    safetyTips: [
      "Pastikan ukuran tepat sebelum memberikan gaya",
      "Jangan menggunakan pipa tambahan pada allen key"
    ],
    commonMistakes: [
      "Menggunakan ukuran yang sedikit berbeda sehingga merusak lubang baut",
      "Tidak menyimpan dalam set terorganisir sehingga sulit menemukan ukuran yang tepat"
    ],
    interestingFacts: [
      "Nama 'Allen' berasal dari perusahaan Allen Manufacturing Company yang mempopulerkan baut ini",
      "Digunakan secara luas di sepeda, furnitur IKEA, dan komponen otomotif modern"
    ],
    youtubeVideoId: "Ta707y2CUO0",
    relatedTools: ["kunci-socket", "kunci-kombinasi"],
    quizQuestions: [
      {
        id: "ak-q1",
        type: "multiple-choice",
        question: "Bentuk penampang kunci Allen adalah?",
        options: ["Segitiga", "Segi empat", "Segi enam (heksagonal)", "Bintang"],
        correctAnswer: 2,
        explanation: "Allen key memiliki penampang segi enam (heksagonal), sesuai dengan bentuk lubang pada baut socket head yang dirancang untuk digunakan bersama."
      }
    ]
  },
  {
    id: "obeng",
    name: "Obeng (Screwdriver)",
    category: "hand-tool",
    image: "/images/tools/07_Obeng.png",
    shortDescription: "Alat untuk mengencangkan dan mengendurkan sekrup dengan berbagai jenis kepala.",
    function: "Mengencangkan dan mengendurkan sekrup pada berbagai jenis kepala sekrup termasuk plus, minus, torx, dan lainnya.",
    description: "Obeng adalah alat tangan esensial yang digunakan untuk memasang dan melepas sekrup. Tersedia dalam dua jenis utama: obeng plus (Phillips) dengan kepala berbentuk tanda plus, dan obeng minus (flathead/slotted) dengan kepala berbentuk garis lurus. Pada kendaraan modern, juga digunakan obeng torx dan obeng tri-wing.",
    advantages: [
      "Esensial untuk hampir semua pekerjaan perbaikan",
      "Tersedia dalam berbagai ukuran dan jenis",
      "Harga terjangkau",
      "Mudah digunakan"
    ],
    disadvantages: [
      "Obeng yang salah ukuran dapat merusak kepala sekrup",
      "Tidak cocok untuk torsi tinggi",
      "Kepala obeng dapat aus seiring waktu"
    ],
    workingPrinciple: "Mata obeng masuk ke dalam alur pada kepala sekrup. Rotasi gagang ditransfer melalui batang ke mata obeng, yang kemudian memutar sekrup. Gaya aksial (tekanan) diperlukan untuk menjaga kontak antara mata obeng dan sekrup.",
    usageInstructions: [
      "Pilih jenis dan ukuran obeng yang tepat",
      "Berikan tekanan aksial yang cukup saat memutar",
      "Gunakan obeng presisi untuk sekrup kecil",
      "Untuk sekrup yang sangat ketat, gunakan obeng impact"
    ],
    maintenance: [
      "Jaga mata obeng tetap tajam dan tidak aus",
      "Bersihkan setelah digunakan",
      "Simpan dalam wadah yang teratur"
    ],
    safetyTips: [
      "Jangan gunakan sebagai pahat atau lever",
      "Pastikan mata obeng sesuai dengan sekrup"
    ],
    commonMistakes: [
      "Menggunakan obeng minus untuk sekrup plus",
      "Tidak memberikan tekanan yang cukup sehingga sekrup rusak"
    ],
    interestingFacts: [
      "Obeng Phillips dirancang untuk slip saat torsi berlebih, mencegah kerusakan sekrup",
      "Sistem Torx dikembangkan untuk memberikan torsi lebih tinggi tanpa kerusakan"
    ],
    youtubeVideoId: "_tAUfmIJM2I",
    relatedTools: ["kunci-allen", "kunci-pas"],
    quizQuestions: [
      {
        id: "ob-q1",
        type: "multiple-choice",
        question: "Apa perbedaan obeng plus (Phillips) dan obeng minus (flathead)?",
        options: ["Perbedaan ukuran saja", "Bentuk kepala: plus berbentuk tanda +, minus berbentuk garis lurus", "Bahan yang berbeda", "Obeng plus lebih kuat"],
        correctAnswer: 1,
        explanation: "Obeng plus (Phillips) memiliki mata berbentuk tanda plus (+) untuk sekrup dengan alur silang, sedangkan obeng minus (flathead) memiliki mata berbentuk garis lurus untuk sekrup beralur tunggal."
      }
    ]
  },
  {
    id: "palu",
    name: "Palu (Hammer)",
    category: "hand-tool",
    image: "/images/tools/08_Palu.png",
    shortDescription: "Alat pemukul untuk memasang, melepas, atau membentuk komponen dengan gaya impak.",
    function: "Memberikan gaya impak untuk memukul pasak, memasang komponen press-fit, melepas komponen yang macet, atau membentuk logam.",
    description: "Palu adalah alat tangan fundamental yang menggunakan prinsip gaya impak. Dalam otomotif, tersedia beberapa jenis: palu baja (ball-peen hammer) untuk pekerjaan logam umum, palu karet (rubber mallet) untuk memukul komponen tanpa merusak permukaan, dan palu tembaga atau plastik untuk pekerjaan presisi.",
    advantages: [
      "Memberikan gaya besar dalam waktu singkat",
      "Tersedia dalam berbagai jenis untuk berbagai kebutuhan",
      "Alat yang sangat serbaguna",
      "Tahan lama jika dirawat dengan baik"
    ],
    disadvantages: [
      "Dapat merusak komponen jika tidak digunakan dengan benar",
      "Membutuhkan keterampilan untuk digunakan secara efektif",
      "Berat yang berlebih dapat menyebabkan kelelahan"
    ],
    workingPrinciple: "Palu bekerja berdasarkan transfer energi kinetik. Saat palu diayunkan dan kepala palu menyentuh benda kerja, energi kinetik yang tersimpan dalam gerakan palu ditransfer sebagai gaya impak. Semakin berat kepala palu dan semakin cepat diayun, semakin besar gaya yang ditransfer.",
    usageInstructions: [
      "Pilih jenis dan berat palu yang sesuai",
      "Pegang gagang palu dengan kuat di ujung gagang untuk leverage maksimal",
      "Ayunkan dari siku, bukan pergelangan tangan",
      "Gunakan palu karet untuk komponen yang tidak boleh tergores",
      "Gunakan pelindung (dolly atau balok kayu) antara palu dan komponen sensitif"
    ],
    maintenance: [
      "Periksa kepala palu dari keretakan sebelum digunakan",
      "Pastikan kepala palu terpasang kuat di gagangnya",
      "Ganti gagang yang retak atau rusak segera"
    ],
    safetyTips: [
      "Selalu gunakan kacamata pelindung saat memukul",
      "Pastikan area di sekitar bebas dari orang lain",
      "Periksa kepala palu tidak longgar sebelum digunakan"
    ],
    commonMistakes: [
      "Menggunakan palu baja untuk memukul komponen yang mudah rusak",
      "Tidak menggunakan pelindung antara palu dan komponen",
      "Gagang palu yang longgar dari kepala"
    ],
    interestingFacts: [
      "Palu adalah salah satu alat tertua dalam sejarah manusia, digunakan lebih dari 2 juta tahun yang lalu",
      "Palu baja ball-peen dirancang khusus untuk pekerjaan logam dan memiliki dua sisi berbeda"
    ],
    youtubeVideoId: "j4bI0y5N2cU",
    relatedTools: ["obeng", "kunci-pas"],
    quizQuestions: [
      {
        id: "pl-q1",
        type: "multiple-choice",
        question: "Jenis palu apa yang sebaiknya digunakan untuk memukul komponen plastik atau komponen yang tidak boleh tergores?",
        options: ["Palu baja berat", "Palu bola baja", "Palu karet (rubber mallet)", "Palu tempa"],
        correctAnswer: 2,
        explanation: "Palu karet (rubber mallet) digunakan untuk memukul komponen yang tidak boleh tergores atau rusak, karena kepala karetnya menyerap sebagian energi dan tidak meninggalkan bekas."
      }
    ]
  },
  {
    id: "tang",
    name: "Tang (Pliers)",
    category: "hand-tool",
    image: "/images/tools/09_Tang.png",
    shortDescription: "Alat untuk mencengkeram, memotong, atau membengkokkan kawat dan komponen kecil.",
    function: "Mencengkeram, memotong kawat, memotong, atau membengkokkan komponen kecil yang tidak bisa dijangkau tangan.",
    description: "Tang adalah alat serbaguna dengan berbagai jenis untuk kebutuhan berbeda. Tang kombinasi (combination pliers) untuk penggunaan umum, tang lancip (needle-nose pliers) untuk ruang sempit, tang potong (cutting pliers) khusus untuk memotong kawat, tang snap ring untuk memasang dan melepas ring pengunci, dan tang water pump untuk pipa dan fitting.",
    advantages: [
      "Sangat serbaguna",
      "Tersedia dalam berbagai jenis khusus",
      "Memungkinkan cengkraman kuat pada benda kecil",
      "Dapat memotong kawat"
    ],
    disadvantages: [
      "Tidak untuk mengganti kunci (merusak kepala baut)",
      "Berpotensi merusak komponen jika tidak berhati-hati"
    ],
    workingPrinciple: "Tang menggunakan prinsip pengungkit (lever). Pivot point (titik tumpu) di tengah mengalikan gaya yang diberikan pada gagang menjadi gaya cengkraman yang lebih besar pada ujung rahang.",
    usageInstructions: [
      "Pilih jenis tang yang tepat untuk pekerjaan",
      "Jangan gunakan tang sebagai pengganti kunci untuk baut",
      "Gunakan tang lancip untuk pekerjaan di ruang sempit",
      "Untuk memotong kawat, gunakan tang potong khusus"
    ],
    maintenance: [
      "Lumasi pivot point secara berkala",
      "Bersihkan dari kotoran dan oli",
      "Periksa mata potong dari keausan"
    ],
    safetyTips: [
      "Gunakan kacamata saat memotong kawat (potongan kawat bisa melesat)",
      "Gunakan tang dengan insulasi untuk pekerjaan listrik"
    ],
    commonMistakes: [
      "Menggunakan tang biasa untuk mengencangkan baut (merusak sudut baut)",
      "Tidak menggunakan tang yang tepat untuk pekerjaan tertentu"
    ],
    interestingFacts: [
      "Tang snap ring memiliki dua versi: untuk ring dalam dan ring luar, dengan orientasi rahang yang berbeda"
    ],
    youtubeVideoId: "3bcCU1GpQf4",
    relatedTools: ["kunci-pas", "obeng"],
    quizQuestions: [
      {
        id: "tg-q1",
        type: "multiple-choice",
        question: "Jenis tang apa yang sebaiknya digunakan untuk bekerja di ruang yang sangat sempit?",
        options: ["Tang kombinasi", "Tang lancip (needle-nose pliers)", "Tang potong", "Tang water pump"],
        correctAnswer: 1,
        explanation: "Tang lancip (needle-nose pliers) memiliki rahang yang panjang dan ramping, sehingga ideal untuk bekerja di ruang yang sempit atau meraih komponen kecil yang sulit dijangkau."
      }
    ]
  },
  {
    id: "kunci-adjustable",
    name: "Kunci Adjustable (Adjustable Wrench)",
    category: "hand-tool",
    image: "/images/tools/10_Kunci_Adjustable.png",
    shortDescription: "Kunci dengan rahang yang dapat disesuaikan untuk berbagai ukuran baut.",
    function: "Mengencangkan dan mengendurkan baut dan mur dalam berbagai ukuran menggunakan satu kunci yang rahangnya dapat diatur.",
    description: "Kunci adjustable atau kunci inggris adalah kunci serbaguna yang memiliki satu rahang tetap dan satu rahang bergerak yang dapat diatur menggunakan worm gear di sisi gagang. Meskipun tidak sepresisi kunci pas atau ring, kunci ini sangat berguna sebagai kunci cadangan atau saat ukuran kunci yang tepat tidak tersedia.",
    advantages: [
      "Satu kunci untuk semua ukuran",
      "Berguna untuk baut dengan ukuran tidak standar",
      "Ideal sebagai alat darurat",
      "Cocok untuk fitting pipa dan plumbing"
    ],
    disadvantages: [
      "Tidak sepresisi kunci tetap",
      "Lebih mudah selip dibanding kunci pas atau ring",
      "Tidak cocok untuk torsi tinggi",
      "Dapat merusak sudut baut jika tidak diatur dengan benar"
    ],
    workingPrinciple: "Worm gear (ulir cacing) pada sisi gagang menggerakkan rahang bergerak mendekati atau menjauhi rahang tetap. Saat digunakan, gaya yang diberikan harus ke arah rahang tetap untuk mencegah rahang bergerak membuka dan selip.",
    usageInstructions: [
      "Atur lebar rahang tepat sesuai ukuran baut - tidak boleh longgar",
      "Pasang kunci agar gaya diberikan ke arah rahang tetap (bukan rahang bergerak)",
      "Tarik kunci ke arah badan",
      "Jangan gunakan untuk torsi yang sangat tinggi"
    ],
    maintenance: [
      "Lumasi mekanisme worm gear secara berkala",
      "Bersihkan dari kotoran",
      "Periksa mekanisme dari keausan"
    ],
    safetyTips: [
      "Selalu putar ke arah rahang tetap untuk mencegah selip",
      "Atur ukuran yang tepat - jangan longgar",
      "Tidak untuk menggantikan kunci tetap dalam penggunaan reguler"
    ],
    commonMistakes: [
      "Menggunakan kunci dalam posisi terbalik (gaya ke rahang bergerak)",
      "Membiarkan rahang longgar dari kepala baut"
    ],
    interestingFacts: [
      "Disebut 'kunci inggris' di Indonesia meskipun sebenarnya ditemukan oleh inventor Swedia, Johan Petter Johansson, pada tahun 1892"
    ],
    youtubeVideoId: "CZSHpNrtvPc",
    relatedTools: ["kunci-pas", "kunci-ring", "kunci-kombinasi"],
    quizQuestions: [
      {
        id: "ka-q1",
        type: "multiple-choice",
        question: "Ke arah mana gaya harus diberikan saat menggunakan kunci adjustable?",
        options: ["Ke arah rahang bergerak", "Ke arah rahang tetap", "Ke semua arah sama saja", "Ke atas"],
        correctAnswer: 1,
        explanation: "Gaya harus selalu diberikan ke arah rahang tetap agar rahang bergerak tidak membuka dan menyebabkan kunci selip dari kepala baut."
      }
    ]
  },

  // ===== POWER TOOLS =====
  {
    id: "bor-listrik",
    name: "Bor Listrik (Electric Drill)",
    category: "power-tool",
    image: "/images/tools/11_Bor_Listrik.jpeg",
    shortDescription: "Alat bor bertenaga listrik untuk membuat lubang pada berbagai material.",
    function: "Membuat lubang pada berbagai material seperti logam, kayu, plastik, dan beton, serta dapat digunakan sebagai obeng listrik.",
    description: "Bor listrik adalah alat bertenaga listrik yang memutar mata bor untuk membuat lubang. Tersedia dalam versi kabel (corded) untuk penggunaan terus-menerus dan versi baterai (cordless) untuk mobilitas. Dilengkapi dengan chuck untuk menjepit mata bor, pengatur kecepatan, dan pengatur torsi.",
    advantages: [
      "Jauh lebih cepat dari bor tangan",
      "Dapat membuat lubang yang seragam dan presisi",
      "Versi cordless memberikan mobilitas tinggi",
      "Multi-fungsi: bor dan obeng dalam satu alat",
      "Tersedia dalam berbagai kapasitas"
    ],
    disadvantages: [
      "Memerlukan sumber listrik atau baterai",
      "Lebih berat dari bor tangan",
      "Memerlukan perawatan lebih kompleks",
      "Harga lebih mahal"
    ],
    workingPrinciple: "Motor listrik mengubah energi listrik menjadi energi mekanik berupa putaran. Putaran ditransfer melalui gearbox ke chuck yang menjepit mata bor. Pengatur kecepatan mengontrol tegangan ke motor, sedangkan pengatur torsi memutus sambungan saat torsi tertentu tercapai.",
    usageInstructions: [
      "Pilih mata bor yang tepat untuk material yang akan dibor",
      "Jepit mata bor dengan kuat di chuck",
      "Tandai titik pengeboran dengan center punch",
      "Atur kecepatan sesuai material (lambat untuk logam, cepat untuk kayu)",
      "Berikan tekanan yang stabil dan tegak lurus",
      "Gunakan pendingin (oli/air) saat membor logam tebal"
    ],
    maintenance: [
      "Bersihkan ventilasi udara dari debu secara berkala",
      "Lumasi chuck dengan gemuk ringan",
      "Periksa dan ganti sikat karbon secara berkala (untuk motor dengan brush)",
      "Isi baterai sesuai panduan untuk menjaga kondisi baterai"
    ],
    safetyTips: [
      "Selalu gunakan kacamata pelindung",
      "Amankan benda kerja sebelum membor",
      "Jangan memakai sarung tangan saat membor (bisa tersangkut putaran)",
      "Pastikan listrik dimatikan sebelum mengganti mata bor"
    ],
    commonMistakes: [
      "Menggunakan mata bor yang tidak sesuai material",
      "Membor tanpa mengamankan benda kerja",
      "Kecepatan terlalu tinggi saat membor logam menyebabkan mata bor terbakar",
      "Tidak menggunakan pusat (center punch) sehingga mata bor meleset"
    ],
    interestingFacts: [
      "Bor listrik pertama dipatenkan pada tahun 1889",
      "Bor cordless modern menggunakan baterai lithium-ion yang lebih ringan dan tahan lama dari NiCad"
    ],
    youtubeVideoId: "bU8aFwj6p4o",
    relatedTools: ["gerinda", "impact-wrench"],
    quizQuestions: [
      {
        id: "bl-q1",
        type: "multiple-choice",
        question: "Mengapa kecepatan bor harus dikurangi saat membor logam dibanding kayu?",
        options: ["Logam lebih lunak dari kayu", "Kecepatan tinggi menghasilkan panas berlebih yang dapat merusak mata bor", "Logam lebih berat", "Baterai lebih cepat habis"],
        correctAnswer: 1,
        explanation: "Saat membor logam dengan kecepatan tinggi, gesekan menghasilkan panas berlebih yang dapat menumpulkan atau bahkan merusak mata bor. Kecepatan rendah dengan tekanan stabil menghasilkan pengeboran yang lebih baik pada logam."
      }
    ]
  },
  {
    id: "gerinda",
    name: "Gerinda (Angle Grinder)",
    category: "power-tool",
    image: "/images/tools/12_Gerinda.jpeg",
    shortDescription: "Alat gerinda sudut bertenaga listrik untuk memotong, mengasah, dan mengampelas logam.",
    function: "Memotong logam, menghaluskan permukaan las, mengampelas karat, dan mengasah alat menggunakan berbagai jenis disk.",
    description: "Gerinda sudut (angle grinder) adalah salah satu alat listrik paling serbaguna di bengkel otomotif. Dapat digunakan dengan berbagai jenis disk: cutting disk untuk memotong, grinding disk untuk menghaluskan, flap disk untuk mengampelas, dan wire brush untuk membersihkan karat. Tersedia dalam ukuran 100mm hingga 230mm.",
    advantages: [
      "Sangat serbaguna dengan berbagai jenis disk",
      "Mampu memotong logam dengan cepat",
      "Ideal untuk membersihkan karat dan bekas las",
      "Tersedia dalam versi cordless"
    ],
    disadvantages: [
      "Salah satu alat yang paling berbahaya di bengkel jika tidak digunakan dengan benar",
      "Disk dapat pecah jika digunakan dengan tekanan salah",
      "Menghasilkan percikan api dan debu yang banyak",
      "Kebisingan yang tinggi"
    ],
    workingPrinciple: "Motor listrik memutar spindle pada kecepatan sangat tinggi (8.000-12.000 RPM untuk 100mm). Disk atau mata yang terpasang pada spindle memutar dan melakukan pengerjaan melalui abrasif atau pemotongan. Kepala berputar pada sudut 90 derajat terhadap motor.",
    usageInstructions: [
      "Pasang disk yang tepat dan pastikan terkunci dengan aman",
      "Selalu pasang pelindung (guard) sebelum digunakan",
      "Pegang gerinda dengan dua tangan",
      "Arahkan percikan menjauhi bahan mudah terbakar",
      "Gerakkan gerinda dengan gerakan yang stabil",
      "Biarkan mesin berhenti sendiri sebelum meletakkannya"
    ],
    maintenance: [
      "Bersihkan ventilasi dari debu",
      "Periksa kondisi disk sebelum setiap penggunaan",
      "Periksa kabel listrik dari kerusakan",
      "Ganti sikat karbon sesuai jadwal"
    ],
    safetyTips: [
      "WAJIB menggunakan face shield atau kacamata khusus, bukan kacamata biasa",
      "Gunakan sarung tangan kulit tebal",
      "Gunakan pelindung telinga",
      "Pastikan benda kerja aman sebelum memulai",
      "Jangan pernah melepas guard pelindung"
    ],
    commonMistakes: [
      "Tidak menggunakan APD (Alat Pelindung Diri) yang lengkap",
      "Menggunakan cutting disk untuk menggerinda (gerakan menyamping pada cutting disk sangat berbahaya)",
      "Melepas guard pelindung untuk akses lebih mudah",
      "Menekan disk terlalu keras"
    ],
    interestingFacts: [
      "Gerinda sudut pertama kali dibuat oleh Ackermann & Schmitt dari Jerman pada tahun 1954",
      "Disk gerinda berputar dengan kecepatan yang dapat melebihi kecepatan suara di ujungnya"
    ],
    youtubeVideoId: "hQ7mdHIXBCk",
    relatedTools: ["bor-listrik", "impact-wrench"],
    quizQuestions: [
      {
        id: "gr-q1",
        type: "multiple-choice",
        question: "Apa APD yang WAJIB digunakan saat mengoperasikan gerinda sudut?",
        options: ["Sarung tangan tipis dan kacamata biasa", "Face shield, sarung tangan kulit, dan pelindung telinga", "Hanya kacamata biasa", "Tidak perlu APD jika berpengalaman"],
        correctAnswer: 1,
        explanation: "Gerinda sudut adalah alat yang sangat berbahaya. WAJIB menggunakan face shield (bukan hanya kacamata) untuk melindungi wajah dari percikan, sarung tangan kulit untuk melindungi tangan, dan pelindung telinga karena kebisingannya sangat tinggi."
      },
      {
        id: "gr-q2",
        type: "true-false",
        question: "Guard pelindung pada gerinda sudut boleh dilepas untuk memudahkan akses ke area yang sempit.",
        correctAnswer: false,
        explanation: "Guard pelindung TIDAK BOLEH PERNAH dilepas. Guard berfungsi melindungi operator dari pecahan disk yang dapat terlempar dengan kecepatan sangat tinggi."
      }
    ]
  },
  {
    id: "impact-wrench",
    name: "Impact Wrench",
    category: "power-tool",
    image: "/images/tools/13_Impact_Wrench.jpeg",
    shortDescription: "Kunci pengencang bertenaga listrik atau angin dengan mekanisme impak untuk torsi tinggi.",
    function: "Mengencangkan dan mengendurkan baut dengan torsi tinggi menggunakan mekanisme impak berulang, sangat ideal untuk baut roda dan baut mesin.",
    description: "Impact wrench menggunakan mekanisme hammer dan anvil internal yang memberikan impak rotasional berulang pada output shaft. Ini menghasilkan torsi yang jauh melebihi apa yang bisa dicapai dengan kunci manual. Tersedia dalam versi pneumatik (angin) dan listrik (kabel/baterai). Standar di bengkel otomotif untuk pembongkaran dan pemasangan roda.",
    advantages: [
      "Mampu menghasilkan torsi sangat tinggi (300-1000+ Nm)",
      "Jauh lebih cepat dari kunci manual",
      "Memudahkan pembukaan baut yang sangat ketat atau berkarat",
      "Mengurangi kelelahan operator"
    ],
    disadvantages: [
      "Tidak dapat mengontrol torsi secara presisi tanpa aksesori tambahan",
      "Memerlukan sumber udara bertekanan (versi pneumatik) atau baterai",
      "Kebisingan sangat tinggi",
      "Bisa merusak baut jika digunakan tanpa kontrol"
    ],
    workingPrinciple: "Motor memutar hammer internal. Saat resistansi meningkat, hammer terlepas dari anvil, terputar, lalu menghantam anvil kembali menghasilkan impak rotasional. Proses ini berulang ratusan kali per menit, menghasilkan torsi yang jauh lebih tinggi dari putaran motor saja.",
    usageInstructions: [
      "Pilih socket yang tepat - gunakan socket impact (bukan socket standar)",
      "Atur arah putaran sesuai kebutuhan",
      "Tahan alat dengan kuat menggunakan dua tangan",
      "Untuk pemasangan baut roda, gunakan kunci torsi untuk verifikasi akhir",
      "Jangan gunakan pada baut yang memerlukan torsi presisi tanpa kunci torsi untuk finishing"
    ],
    maintenance: [
      "Lumasi mekanisme impact sesuai panduan pabrikan",
      "Bersihkan dari debu dan kotoran",
      "Periksa selang udara dan konektor (versi pneumatik)"
    ],
    safetyTips: [
      "WAJIB menggunakan socket impact, bukan socket standar biasa",
      "Gunakan pelindung telinga",
      "Pastikan socket terpasang sempurna sebelum dioperasikan",
      "Amankan benda kerja dengan baik"
    ],
    commonMistakes: [
      "Menggunakan socket standar yang dapat pecah karena impact",
      "Mengandalkan impact wrench untuk torsi akhir tanpa verifikasi dengan kunci torsi",
      "Tidak menggunakan pelindung telinga"
    ],
    interestingFacts: [
      "Impact wrench pneumatik dapat menghasilkan torsi hingga 1.500 Nm atau lebih",
      "Diinvensikan oleh Robert H. Pott dari Amerika pada tahun 1940"
    ],
    youtubeVideoId: "FfI7iaEZ1pk",
    relatedTools: ["kunci-torsi", "kunci-socket", "gerinda"],
    quizQuestions: [
      {
        id: "iw-q1",
        type: "multiple-choice",
        question: "Mengapa harus menggunakan socket impact (impact socket) dan bukan socket biasa pada impact wrench?",
        options: ["Karena socket impact lebih murah", "Karena socket standar dapat pecah akibat gaya impak yang tinggi", "Karena socket impact lebih kecil", "Karena socket standar tidak cocok ukurannya"],
        correctAnswer: 1,
        explanation: "Socket standar terbuat dari baja yang lebih keras namun lebih rapuh. Gaya impak berulang dari impact wrench dapat menyebabkan socket standar retak atau pecah, yang sangat berbahaya. Socket impact terbuat dari baja yang lebih ulet untuk menyerap gaya impak."
      }
    ]
  },
  {
    id: "orbital-sander",
    name: "Orbital Sander",
    category: "power-tool",
    image: "/images/tools/14_Orbital_Sander.jpeg",
    shortDescription: "Alat ampelas getar untuk menghaluskan permukaan panel kendaraan sebelum pengecatan.",
    function: "Mengampelas dan menghaluskan permukaan panel kendaraan, membersihkan cat lama, dan mempersiapkan permukaan untuk pengecatan ulang.",
    description: "Orbital sander menggunakan gerakan orbit (elips) untuk mengampelas permukaan tanpa meninggalkan bekas goresan linear seperti yang dihasilkan sander biasa. Sangat penting dalam bodywork otomotif untuk mempersiapkan permukaan sebelum pengecatan. Tersedia dalam versi random orbital yang menghasilkan hasil terbaik.",
    advantages: [
      "Menghasilkan permukaan yang halus tanpa bekas goresan",
      "Jauh lebih cepat dari pengampelan manual",
      "Mudah dikendalikan",
      "Tersedia berbagai grit kertas ampelas"
    ],
    disadvantages: [
      "Menghasilkan banyak debu",
      "Tidak efektif untuk area sempit atau sudut",
      "Memerlukan dust collector untuk penggunaan optimal"
    ],
    workingPrinciple: "Motor memutar piringan yang bergerak dalam pola orbit elips secara acak. Gerakan acak ini mencegah terbentuknya pola goresan yang sama, menghasilkan permukaan yang sangat halus dan merata.",
    usageInstructions: [
      "Pilih grit kertas ampelas yang sesuai (mulai kasar, akhiri halus)",
      "Sambungkan ke dust collector jika tersedia",
      "Gerakan lambat dan merata di seluruh permukaan",
      "Jangan menekan terlalu keras",
      "Periksa kondisi kertas ampelas secara berkala"
    ],
    maintenance: [
      "Bersihkan pad sander dari debu setelah digunakan",
      "Periksa kondisi pad dari kerusakan",
      "Bersihkan ventilasi motor"
    ],
    safetyTips: [
      "Gunakan masker debu atau respirator",
      "Gunakan kacamata pelindung",
      "Sambungkan ke dust collector untuk mengurangi debu"
    ],
    commonMistakes: [
      "Menggunakan grit yang terlalu kasar untuk finishing",
      "Menekan terlalu keras sehingga meninggalkan bekas",
      "Tidak menggunakan masker debu"
    ],
    interestingFacts: [
      "Random orbital sander berputar dan berosilasi secara bersamaan, menghasilkan gerakan yang benar-benar tidak berulang"
    ],
    youtubeVideoId: "GtkvTeuDoS4",
    relatedTools: ["gerinda", "bor-listrik"],
    quizQuestions: [
      {
        id: "os-q1",
        type: "multiple-choice",
        question: "Apa keunggulan random orbital sander dibanding sander biasa?",
        options: ["Lebih cepat berputar", "Menghasilkan permukaan halus tanpa bekas goresan linear karena gerakan acaknya", "Lebih ringan", "Lebih murah"],
        correctAnswer: 1,
        explanation: "Gerakan orbit acak pada random orbital sander mencegah terbentuknya pola goresan yang sama, sehingga menghasilkan permukaan yang lebih halus tanpa bekas goresan searah."
      }
    ]
  },
  {
    id: "heat-gun",
    name: "Heat Gun",
    category: "power-tool",
    image: "/images/tools/15_Heat_Gun.jpeg",
    shortDescription: "Alat pemanas udara bertekanan tinggi untuk berbagai aplikasi seperti melepas sealant, membengkokkan plastik, dan shrink wrap.",
    function: "Menghasilkan aliran udara panas bertekanan untuk melepas sealant dan lem, membengkokkan plastik, mengecilkan shrink wrap, dan membantu melepas komponen yang macet akibat karat.",
    description: "Heat gun menggunakan elemen pemanas dan kipas untuk menghasilkan aliran udara panas antara 50°C hingga 700°C. Sangat berguna dalam pekerjaan otomotif untuk melepas stiker, memanaskan fitting yang karat agar lebih mudah dilepas, dan pekerjaan bodi seperti membalikkan dent kecil pada panel plastik.",
    advantages: [
      "Sangat serbaguna untuk berbagai aplikasi",
      "Temperatur dapat diatur sesuai kebutuhan",
      "Lebih aman dan terkontrol dari torch gas",
      "Tidak menghasilkan api terbuka"
    ],
    disadvantages: [
      "Tidak sepanas torch gas untuk aplikasi tertentu",
      "Dapat merusak material jika temperatur terlalu tinggi",
      "Memerlukan listrik"
    ],
    workingPrinciple: "Elemen pemanas (resistor) mengubah energi listrik menjadi panas. Kipas mendorong udara melalui elemen pemanas, menghasilkan aliran udara panas yang diarahkan melalui nozzle.",
    usageInstructions: [
      "Atur temperatur sesuai aplikasi",
      "Jaga jarak aman dari permukaan yang dipanaskan",
      "Gerakkan heat gun terus-menerus, jangan tahan di satu titik",
      "Gunakan nozzle yang sesuai untuk aplikasi spesifik",
      "Letakkan di tempat aman saat tidak digunakan dan masih panas"
    ],
    maintenance: [
      "Bersihkan nozzle dari kotoran yang terbakar",
      "Periksa kabel dari kerusakan",
      "Jangan meletakkan di permukaan yang mudah terbakar setelah digunakan"
    ],
    safetyTips: [
      "Jangan arahkan ke orang lain atau diri sendiri",
      "Jauhkan dari bahan yang mudah terbakar",
      "Biarkan mendingin sebelum disimpan",
      "Gunakan sarung tangan tahan panas"
    ],
    commonMistakes: [
      "Menahan heat gun di satu titik terlalu lama sehingga merusak material",
      "Menggunakan temperatur terlalu tinggi untuk aplikasi ringan"
    ],
    interestingFacts: [
      "Heat gun digunakan dalam proses pemasangan film jendela (window tinting) untuk membentuk film mengikuti kontur kaca"
    ],
    youtubeVideoId: "x-PONk-2yxE",
    relatedTools: ["gerinda", "bor-listrik"],
    quizQuestions: [
      {
        id: "hg-q1",
        type: "true-false",
        question: "Heat gun boleh ditahan di satu titik dalam waktu lama untuk pemanasan yang lebih intensif.",
        correctAnswer: false,
        explanation: "Heat gun harus selalu digerakkan terus-menerus untuk mencegah overheating yang dapat merusak atau bahkan membakar material yang sedang dipanaskan."
      }
    ]
  },

  // ===== WORKSHOP EQUIPMENT =====
  {
    id: "hydraulic-jack",
    name: "Dongkrak Hidrolik (Hydraulic Jack)",
    category: "workshop-equipment",
    image: "/images/tools/21_Dongkrak_Hidrolik.jpeg",
    shortDescription: "Alat pengangkat kendaraan menggunakan tekanan hidrolik untuk bekerja di bawah kendaraan.",
    function: "Mengangkat kendaraan agar teknisi dapat bekerja di bawahnya, seperti mengganti oli, memeriksa suspensi, dan mengganti ban.",
    description: "Dongkrak hidrolik menggunakan prinsip Pascal untuk mengangkat beban berat dengan gaya yang relatif kecil. Tersedia dalam tipe floor jack (buaya) yang rendah dan portabel, dan bottle jack yang lebih kompak. Kapasitas angkat umumnya 2-5 ton untuk kendaraan penumpang hingga 20+ ton untuk kendaraan berat.",
    advantages: [
      "Dapat mengangkat kendaraan berat dengan mudah",
      "Pengangkatan yang stabil dan terkontrol",
      "Portabel (terutama floor jack)",
      "Relatif aman jika digunakan dengan benar"
    ],
    disadvantages: [
      "TIDAK PERNAH aman sebagai penopang tunggal saat bekerja di bawah kendaraan",
      "Memerlukan permukaan yang rata dan keras",
      "Dapat kehilangan tekanan jika ada kebocoran pada seal",
      "Memerlukan pemeliharaan rutin"
    ],
    workingPrinciple: "Berdasarkan Hukum Pascal: tekanan yang diberikan pada fluida dalam ruang tertutup akan diteruskan sama besar ke segala arah. Piston kecil (pompa) memerlukan gaya kecil, namun menghasilkan tekanan tinggi pada piston besar (silinder angkat), menghasilkan gaya angkat yang besar.",
    usageInstructions: [
      "Pastikan permukaan rata dan keras",
      "Identifikasi titik angkat yang benar pada kendaraan (lihat buku panduan)",
      "Posisikan saddle jack tepat di titik angkat",
      "Angkat perlahan dan stabil",
      "SEGERA pasang jack stand setelah kendaraan terangkat",
      "JANGAN bekerja di bawah kendaraan yang hanya ditopang dongkrak"
    ],
    maintenance: [
      "Periksa level oli hidrolik secara berkala",
      "Periksa seal dari kebocoran",
      "Bersihkan dari kotoran",
      "Simpan dengan saddle dalam posisi turun"
    ],
    safetyTips: [
      "SELALU gunakan jack stand sebagai penopang tambahan",
      "JANGAN bekerja di bawah kendaraan yang hanya ditopang dongkrak",
      "Pastikan rem tangan aktif dan ganjal roda sebelum mengangkat",
      "Gunakan hanya di permukaan yang rata dan keras"
    ],
    commonMistakes: [
      "Bekerja di bawah kendaraan yang hanya ditopang dongkrak tanpa jack stand - INI FATAL",
      "Tidak mengidentifikasi titik angkat yang benar, menyebabkan kerusakan pada chasis",
      "Mengangkat di permukaan tidak rata"
    ],
    interestingFacts: [
      "Hukum Pascal yang menjadi dasar dongkrak hidrolik ditemukan oleh Blaise Pascal pada abad ke-17",
      "Dongkrak hidrolik pertama untuk otomotif dikembangkan pada awal abad ke-20"
    ],
    youtubeVideoId: "SRL6X4wBl2E",
    relatedTools: ["jack-stand", "hydraulic-lift"],
    quizQuestions: [
      {
        id: "hj-q1",
        type: "multiple-choice",
        question: "Apa yang WAJIB dilakukan setelah mengangkat kendaraan dengan dongkrak hidrolik?",
        options: ["Langsung mulai bekerja di bawah kendaraan", "Memasang jack stand sebagai penopang tambahan", "Mengurangi tekanan dongkrak", "Memindahkan dongkrak ke posisi lain"],
        correctAnswer: 1,
        explanation: "Setelah mengangkat kendaraan, WAJIB memasang jack stand sebelum bekerja di bawah kendaraan. Dongkrak hidrolik dapat gagal sewaktu-waktu, dan jack stand adalah satu-satunya penopang yang aman."
      },
      {
        id: "hj-q2",
        type: "true-false",
        question: "Aman untuk bekerja di bawah kendaraan yang hanya ditopang oleh dongkrak hidrolik.",
        correctAnswer: false,
        explanation: "INI SANGAT BERBAHAYA. Dongkrak hidrolik dapat kehilangan tekanan secara tiba-tiba. Selalu gunakan jack stand yang terpisah sebagai penopang saat bekerja di bawah kendaraan."
      }
    ]
  },
  {
    id: "jack-stand",
    name: "Jack Stand (Penopang Kendaraan)",
    category: "workshop-equipment",
    image: "/images/tools/22_Jack_Stand.jpeg",
    shortDescription: "Penopang mekanis untuk menahan kendaraan yang telah diangkat secara aman.",
    function: "Menopang kendaraan yang telah diangkat dengan dongkrak untuk memberikan kerja yang aman di bawah kendaraan.",
    description: "Jack stand adalah penopang mekanis yang menggunakan mekanisme ratchet atau pin untuk mengunci ketinggian. Setelah kendaraan diangkat dengan dongkrak, jack stand ditempatkan di titik penopang yang tepat pada rangka kendaraan. Menggunakan minimal dua jack stand untuk keamanan optimal.",
    advantages: [
      "Penopang yang sangat aman dan stabil",
      "Tidak tergantung pada tekanan hidrolik",
      "Mudah diatur ketinggiannya",
      "Terjangkau dan tahan lama"
    ],
    disadvantages: [
      "Tidak dapat mengangkat kendaraan sendiri - memerlukan dongkrak",
      "Memerlukan penempatan di titik yang tepat"
    ],
    workingPrinciple: "Menggunakan struktur mekanis yang kaku (biasanya baja) dengan mekanisme ratchet atau pin yang mengunci ketinggian. Gaya gravitasi kendaraan diterima langsung oleh struktur mekanis tanpa ketergantungan pada tekanan fluida.",
    usageInstructions: [
      "Angkat kendaraan dengan dongkrak terlebih dahulu",
      "Tempatkan jack stand di titik penopang yang tepat",
      "Atur ketinggian jack stand menggunakan ratchet atau pin",
      "Turunkan kendaraan perlahan hingga bertumpu pada jack stand",
      "Uji kestabilan sebelum masuk ke bawah kendaraan"
    ],
    maintenance: [
      "Periksa mekanisme ratchet atau pin dari keausan",
      "Bersihkan dari kotoran",
      "Cat jika ada karat untuk mencegah kerusakan lebih lanjut"
    ],
    safetyTips: [
      "Selalu gunakan berpasangan minimum",
      "Pastikan ditempatkan di titik penopang yang benar",
      "Periksa kondisi jack stand sebelum digunakan",
      "Jangan melampaui kapasitas beban yang tertera"
    ],
    commonMistakes: [
      "Menggunakan jack stand di tempat yang salah pada bodi kendaraan",
      "Menggunakan jack stand tunggal tanpa pasangan"
    ],
    interestingFacts: [
      "Jack stand yang baik dapat menopang beban beberapa kali kapasitas nominalnya sebagai faktor keamanan"
    ],
    youtubeVideoId: "JoX20MkHW1s",
    relatedTools: ["hydraulic-jack", "hydraulic-lift"],
    quizQuestions: [
      {
        id: "js-q1",
        type: "multiple-choice",
        question: "Berapa minimum jumlah jack stand yang sebaiknya digunakan saat bekerja di bawah kendaraan?",
        options: ["Satu cukup", "Dua atau lebih", "Tergantung jenis kendaraan", "Tidak diperlukan jika menggunakan dongkrak yang kuat"],
        correctAnswer: 1,
        explanation: "Minimal dua jack stand harus digunakan untuk memastikan kendaraan ditopang secara stabil dan seimbang. Satu jack stand dapat membuat kendaraan tidak stabil."
      }
    ]
  },
  {
    id: "air-compressor",
    name: "Kompresor Udara (Air Compressor)",
    category: "workshop-equipment",
    image: "/images/tools/23_Kompresor_Udara.jpeg",
    shortDescription: "Mesin yang mengkompresi udara untuk mengoperasikan alat pneumatik dan mengisi tekanan ban.",
    function: "Menyediakan udara bertekanan untuk mengoperasikan alat pneumatik seperti impact wrench, air ratchet, spray gun, dan untuk mengisi tekanan ban.",
    description: "Kompresor udara adalah peralatan bengkel yang tidak tergantikan. Mengubah udara atmosfer menjadi udara bertekanan yang disimpan dalam tangki. Digunakan untuk mengoperasikan berbagai alat pneumatik yang lebih ringan dan bertenaga dibanding alat listrik.",
    advantages: [
      "Mengoperasikan berbagai alat pneumatik",
      "Alat pneumatik umumnya lebih ringan dan tahan lama dari alat listrik",
      "Untuk mengisi tekanan ban dan komponen pneumatik lainnya",
      "Udara bertekanan untuk membersihkan komponen"
    ],
    disadvantages: [
      "Memerlukan investasi awal yang signifikan",
      "Kebisingan yang tinggi saat beroperasi",
      "Memerlukan perawatan rutin",
      "Perlu instalasi listrik yang memadai"
    ],
    workingPrinciple: "Motor elektrik memutar piston atau scroll untuk mengkompresi udara. Udara terkompresi disimpan dalam tangki penyimpan. Regulator mengontrol tekanan kerja yang keluar ke alat. Pressure switch otomatis menyalakan dan mematikan kompresor untuk menjaga tekanan tangki.",
    usageInstructions: [
      "Periksa level oli kompresor (reciprocating type) sebelum menyalakan",
      "Sambungkan selang dan alat dengan benar",
      "Atur tekanan kerja menggunakan regulator",
      "Biarkan tangki terisi hingga tekanan kerja sebelum menggunakan",
      "Buang kondensat dari tangki secara rutin (drain valve)"
    ],
    maintenance: [
      "Ganti oli sesuai jadwal (reciprocating type)",
      "Buang kondensat dari tangki setiap selesai penggunaan",
      "Bersihkan filter udara secara berkala",
      "Periksa dan kencangkan semua sambungan",
      "Periksa safety valve secara berkala"
    ],
    safetyTips: [
      "Jangan melampaui tekanan maksimum tangki",
      "Selalu gunakan komponen dengan rating tekanan yang sesuai",
      "Jangan arahkan udara bertekanan ke orang",
      "Pasang safety valve yang berfungsi dengan baik"
    ],
    commonMistakes: [
      "Tidak membuang kondensat sehingga menyebabkan karat dalam tangki",
      "Tidak mengganti filter udara sehingga kompressor kotor masuk ke alat",
      "Tidak memeriksa level oli sehingga kompresor rusak"
    ],
    interestingFacts: [
      "Kompresor udara scroll lebih senyap dan tidak memerlukan oli seperti jenis piston",
      "Udara bertekanan dapat mengandung uap air yang merusak alat - separator udara-air penting untuk alat presisi"
    ],
    youtubeVideoId: "82wwpciD5ew",
    relatedTools: ["impact-wrench", "hydraulic-jack"],
    quizQuestions: [
      {
        id: "ac-q1",
        type: "multiple-choice",
        question: "Mengapa kondensat dalam tangki kompresor harus dibuang secara rutin?",
        options: ["Untuk menambah kapasitas udara", "Untuk mencegah karat dalam tangki akibat penumpukan air", "Untuk mengurangi berat kompresor", "Kondensat tidak perlu dibuang"],
        correctAnswer: 1,
        explanation: "Saat udara dikompresi, uap air mengembun dan terkumpul di dasar tangki. Jika tidak dibuang, air ini akan menyebabkan karat pada tangki yang dapat melemahkan strukturnya dan berpotensi pecah."
      }
    ]
  },
  {
    id: "engine-crane",
    name: "Engine Crane (Derek Mesin)",
    category: "workshop-equipment",
    image: "/images/tools/24_Engine_Crane.jpeg",
    shortDescription: "Derek hidrolik beroda untuk mengangkat dan memindahkan mesin dari ruang mesin kendaraan.",
    function: "Mengangkat dan memindahkan mesin kendaraan secara aman dari ruang mesin, sangat penting dalam overhaul mesin.",
    description: "Engine crane atau engine hoist adalah derek beroda dengan lengan yang dapat diextend dan sistem hidrolik untuk pengangkatan. Menggunakan rantai atau sling untuk mengikat dan mengangkat mesin. Kapasitas umumnya 1-3 ton dengan jangkauan lengan yang dapat disesuaikan.",
    advantages: [
      "Memungkinkan pengangkatan mesin yang aman oleh satu teknisi",
      "Roda memudahkan pemindahan mesin",
      "Lengan yang extendable untuk jangkauan fleksibel",
      "Lebih aman dibanding metode improvisasi"
    ],
    disadvantages: [
      "Memerlukan ruang yang cukup luas",
      "Mesin harus diposisikan dengan benar sebelum diangkat"
    ],
    workingPrinciple: "Silinder hidrolik mengangkat lengan crane saat tuas pompa dioperasikan. Lengan yang dapat diextend mengubah kapasitas angkat (semakin diperpanjang, kapasitas turun). Roda berputar bebas memungkinkan pemindahan mudah.",
    usageInstructions: [
      "Lepaskan semua koneksi mesin (kabel, selang, dll) sebelum mengangkat",
      "Pasang sling atau rantai pada titik angkat mesin yang tepat",
      "Pastikan beban seimbang sebelum mengangkat penuh",
      "Angkat perlahan dan periksa keseimbangan",
      "Gerakkan engine crane dengan hati-hati"
    ],
    maintenance: [
      "Periksa level oli hidrolik",
      "Periksa rantai dan sling dari kerusakan",
      "Periksa roda dari keausan",
      "Lumasi titik pivot"
    ],
    safetyTips: [
      "Jangan pernah berdiri di bawah beban yang digantung",
      "Pastikan kapasitas tidak terlampaui",
      "Pastikan semua koneksi sudah dilepas sebelum mengangkat"
    ],
    commonMistakes: [
      "Tidak memastikan semua koneksi lepas sebelum mencoba mengangkat mesin",
      "Tidak menyeimbangkan mesin dengan benar sebelum mengangkat penuh",
      "Melampaui kapasitas angkat yang ditentukan"
    ],
    interestingFacts: [
      "Mesin mobil modern bisa memiliki berat antara 100-300 kg tergantung jenis dan ukurannya"
    ],
    youtubeVideoId: "jFjWCbf9zjM",
    relatedTools: ["hydraulic-jack", "jack-stand"],
    quizQuestions: [
      {
        id: "ec-q1",
        type: "true-false",
        question: "Boleh berdiri di bawah mesin yang sedang digantung oleh engine crane untuk memeriksa komponen.",
        correctAnswer: false,
        explanation: "SANGAT BERBAHAYA berdiri di bawah beban yang digantung crane. Jika rantai, sling, atau mekanisme hidrolik gagal, beban akan jatuh dengan gaya yang sangat besar."
      }
    ]
  },
  {
    id: "hydraulic-lift",
    name: "Lift Hidrolik (Hydraulic Lift)",
    category: "workshop-equipment",
    image: "/images/tools/25_Lift_Hidrolik.jpeg",
    shortDescription: "Platform pengangkat kendaraan permanen untuk memberikan akses lengkap ke bagian bawah kendaraan.",
    function: "Mengangkat seluruh kendaraan ke ketinggian yang nyaman untuk bekerja, memberikan akses penuh ke bagian bawah kendaraan.",
    description: "Lift hidrolik bengkel adalah peralatan permanen yang terpasang di lantai bengkel. Tersedia dalam jenis dua kolom (2-post) untuk akses samping dan empat kolom (4-post) untuk platform penuh. Kapasitas umumnya 3-5 ton untuk kendaraan penumpang.",
    advantages: [
      "Memberikan akses penuh ke bagian bawah kendaraan",
      "Tinggi yang dapat diatur sesuai kenyamanan teknisi",
      "Lebih aman dari dongkrak+jack stand untuk pekerjaan lama",
      "Meningkatkan produktivitas bengkel"
    ],
    disadvantages: [
      "Instalasi permanen yang mahal",
      "Memerlukan perawatan dan inspeksi berkala",
      "Memerlukan ruang lantai yang besar"
    ],
    workingPrinciple: "Silinder hidrolik besar mendorong kolom atau platform ke atas saat pompa hidrolik dioperasikan. Sistem pengunci mekanis mencegah turun secara tidak terduga. Tekanan hidrolik dari unit pompa elektrik mengontrol pengangkatan.",
    usageInstructions: [
      "Posisikan kendaraan dengan benar di atas arm atau platform",
      "Sesuaikan arm ke titik kontak yang tepat pada kendaraan",
      "Angkat perlahan dan periksa posisi kendaraan",
      "Aktifkan pengunci mekanis sebelum bekerja di bawah",
      "Pastikan tidak ada yang di bawah kendaraan saat menurunkan"
    ],
    maintenance: [
      "Inspeksi tahunan oleh teknisi bersertifikat",
      "Periksa level oli hidrolik dan kondisi selang",
      "Periksa sistem pengunci mekanis",
      "Periksa anchor bolt ke lantai"
    ],
    safetyTips: [
      "Selalu aktifkan pengunci mekanis sebelum bekerja",
      "Pastikan kapasitas beban tidak terlampaui",
      "Periksa kondisi arm dan pad sebelum mengangkat"
    ],
    commonMistakes: [
      "Menempatkan arm di posisi yang salah pada kendaraan",
      "Tidak mengaktifkan pengunci mekanis"
    ],
    interestingFacts: [
      "Lift 4-post sangat ideal untuk penyimpanan kendaraan bertingkat di garasi dengan langit-langit tinggi"
    ],
    youtubeVideoId: "UgggtlV3Ygk",
    relatedTools: ["hydraulic-jack", "jack-stand"],
    quizQuestions: [
      {
        id: "hl-q1",
        type: "multiple-choice",
        question: "Apa yang harus dilakukan sebelum mulai bekerja di bawah kendaraan yang ada di lift?",
        options: ["Langsung mulai bekerja", "Aktifkan pengunci mekanis lift", "Tambahkan jack stand", "Minta rekan memantau lift"],
        correctAnswer: 1,
        explanation: "Sebelum bekerja di bawah kendaraan di lift, WAJIB mengaktifkan pengunci mekanis untuk mencegah kendaraan turun jika terjadi kehilangan tekanan hidrolik."
      }
    ]
  },
  {
    id: "tire-changer",
    name: "Tire Changer (Mesin Ganti Ban)",
    category: "workshop-equipment",
    image: "/images/tools/26_Tire_Changer.jpeg",
    shortDescription: "Mesin untuk melepas dan memasang ban dari pelek kendaraan.",
    function: "Melepas dan memasang ban dari pelek secara mekanis dan aman tanpa merusak pelek atau ban.",
    description: "Tire changer atau mesin ganti ban adalah peralatan wajib di bengkel ban. Menggunakan kombinasi gerakan mekanis dan udara bertekanan untuk melepas bead ban dari dudukan pelek dan memasang ban baru. Tersedia untuk berbagai ukuran pelek dari 10 inci hingga 26 inci.",
    advantages: [
      "Penggantian ban yang cepat dan aman",
      "Mencegah kerusakan pada pelek dan ban",
      "Dapat menangani berbagai ukuran ban dan pelek",
      "Lebih efisien dibanding metode manual"
    ],
    disadvantages: [
      "Memerlukan investasi dan instalasi",
      "Memerlukan keterampilan pengoperasian",
      "Memerlukan udara bertekanan"
    ],
    workingPrinciple: "Pelek diklem pada turntable yang berputar. Bead breaker memecah segel antara ban dan pelek. Mount/demount head membantu melepas dan memasang ban saat turntable berputar. Udara bertekanan digunakan untuk proses seat bead.",
    usageInstructions: [
      "Pasang pelek pada chuck turntable dengan kuat",
      "Gunakan bead breaker untuk memecah bead",
      "Lepaskan ban dari pelek menggunakan mount head",
      "Beri pelumas pada bead ban baru sebelum dipasang",
      "Seat bead menggunakan udara bertekanan"
    ],
    maintenance: [
      "Lumasi chuck dan mekanisme bead breaker",
      "Periksa kondisi mount head dari keausan",
      "Bersihkan dari kotoran ban dan pelumas bekas"
    ],
    safetyTips: [
      "Jangan melebihi tekanan seat bead yang direkomendasikan",
      "Pastikan pelek terpasang dengan aman sebelum operasi",
      "Gunakan pelindung telinga saat proses seat bead"
    ],
    commonMistakes: [
      "Tidak memberi pelumas pada bead ban sehingga ban sulit dipasang dan pelek bisa rusak",
      "Menggunakan tekanan terlalu tinggi saat seat bead yang berbahaya"
    ],
    interestingFacts: [
      "Proses seat bead membutuhkan tekanan tinggi sesaat untuk mendorong bead ban masuk ke groove pelek"
    ],
    youtubeVideoId: "fW72wEgm55k",
    relatedTools: ["hydraulic-jack", "air-compressor"],
    quizQuestions: [
      {
        id: "tc-q1",
        type: "multiple-choice",
        question: "Mengapa bead ban harus diberi pelumas sebelum dipasang ke pelek?",
        options: ["Agar ban mengkilap", "Untuk memudahkan pemasangan dan mencegah kerusakan pada bead ban dan pelek", "Agar tidak berbunyi saat dikendarai", "Untuk mencegah kebocoran"],
        correctAnswer: 1,
        explanation: "Pelumas pada bead ban mengurangi gesekan antara bead dan pelek, sehingga ban lebih mudah dipasang dan mencegah kerusakan pada bead ban maupun permukaan pelek."
      }
    ]
  },

  // ===== SPECIAL SERVICE TOOLS =====
  {
    id: "bearing-puller",
    name: "Bearing Puller (Alat Penarik Bearing)",
    category: "sst",
    image: "/images/tools/27_Bearing_Puller.jpeg",
    shortDescription: "Alat khusus untuk melepas bearing yang terpasang press-fit tanpa merusak bearing atau housing.",
    function: "Melepas bearing, gear, pulley, dan komponen press-fit lainnya dari poros atau housing tanpa merusak komponen tersebut atau shaft-nya.",
    description: "Bearing puller adalah special service tool (SST) yang dirancang khusus untuk melepas komponen yang terpasang dengan interference fit (press-fit). Menggunakan prinsip mekanis dengan arm yang mencengkeram komponen dan center bolt yang mendorong poros, memungkinkan pengeluaran komponen secara paksa namun terkontrol.",
    advantages: [
      "Melepas bearing tanpa merusak komponen atau poros",
      "Lebih aman dari metode improvisasi (palu)",
      "Tersedia dalam berbagai ukuran",
      "Set universal yang dapat digunakan untuk berbagai komponen"
    ],
    disadvantages: [
      "Memerlukan akses yang cukup di sekitar komponen",
      "Set yang lengkap cukup mahal",
      "Perlu keterampilan untuk memilih attachment yang tepat"
    ],
    workingPrinciple: "Dua atau tiga arm mencengkeram di belakang bearing atau komponen. Center bolt dihubungkan ke pusat poros. Saat center bolt dikencangkan, arm yang mencengkeram tertarik keluar bersama komponen, sementara center bolt mendorong ujung poros.",
    usageInstructions: [
      "Pilih arm dan adapter yang sesuai dengan ukuran komponen",
      "Pasang arm dengan kuat di belakang komponen (bearing, gear, dll)",
      "Pasang center bolt ke pusat poros",
      "Kencangkan center bolt secara perlahan dan merata",
      "Jika sangat ketat, gunakan semprotan penetran dan biarkan beberapa menit",
      "Jangan memaksa jika terasa sangat berat - periksa kembali posisi arm"
    ],
    maintenance: [
      "Bersihkan arm dan thread center bolt setelah digunakan",
      "Lumasi thread center bolt dengan gemuk",
      "Simpan dalam kotak set yang teratur",
      "Periksa arm dari keretakan atau deformasi"
    ],
    safetyTips: [
      "Pastikan arm mencengkeram dengan kuat sebelum memberikan gaya",
      "Gunakan kacamata saat menarik komponen (dapat terpelanting tiba-tiba)",
      "Jangan memberikan pukulan ke center bolt untuk membantu pelepasan"
    ],
    commonMistakes: [
      "Arm tidak mencengkeram dengan benar sehingga meleset dan merusak komponen",
      "Memaksakan pelepasan tanpa penetran pada bearing berkarat",
      "Menggunakan ukuran arm yang tidak sesuai"
    ],
    interestingFacts: [
      "Bearing press-fit memiliki toleransi sangat ketat, umumnya kurang dari 0.05mm antara bearing dan housing/shaft",
      "Dalam kondisi darurat, bearing dapat dilepas dengan memanaskan housing menggunakan heat gun untuk mengembangkan housing sehingga bearing lebih mudah keluar"
    ],
    youtubeVideoId: "MbFgMvA4TgI",
    relatedTools: ["valve-spring-compressor", "compression-tester"],
    quizQuestions: [
      {
        id: "bp-q1",
        type: "multiple-choice",
        question: "Mengapa bearing puller digunakan alih-alih metode palu untuk melepas bearing?",
        options: ["Karena lebih murah", "Karena lebih cepat", "Untuk mencegah kerusakan pada bearing, housing, dan poros", "Karena lebih mudah"],
        correctAnswer: 2,
        explanation: "Memukul bearing dengan palu dapat merusak bearing itu sendiri, housing tempat bearing dipasang, atau poros. Bearing puller memberikan gaya yang terkontrol dan merata untuk melepas komponen dengan aman."
      },
      {
        id: "bp-q2",
        type: "multiple-choice",
        question: "Bagaimana prinsip kerja bearing puller?",
        options: ["Memanaskan bearing untuk mengembangkannya", "Arm mencengkeram komponen sementara center bolt mendorong poros", "Menyemprot dengan cairan penetran", "Menggetarkan komponen untuk melonggarkan fit"],
        correctAnswer: 1,
        explanation: "Arm bearing puller mencengkeram di belakang komponen (bearing/gear), sementara center bolt mendorong ujung poros. Pengencangan center bolt menyebabkan arm menarik komponen keluar dari poros."
      }
    ]
  },
  {
    id: "valve-spring-compressor",
    name: "Valve Spring Compressor",
    category: "sst",
    image: "/images/tools/28_Valve_Spring_Compressor.jpeg",
    shortDescription: "Alat khusus untuk mengompres pegas katup agar dapat melepas dan memasang retainer dan cotters.",
    function: "Mengompres pegas katup (valve spring) sehingga retainer dan cotters dapat dilepas atau dipasang selama overhaul kepala silinder.",
    description: "Valve spring compressor adalah SST yang tidak tergantikan dalam pekerjaan overhaul mesin, khususnya kepala silinder. Pegas katup memiliki tekanan yang sangat kuat dan tidak dapat ditekan dengan tangan. Alat ini memungkinkan teknisi untuk mengompres pegas secara aman agar retainer dan cotters (split keepers) dapat diakses.",
    advantages: [
      "Memungkinkan overhaul katup yang aman",
      "Mencegah cedera akibat pegas yang sangat kuat",
      "Tersedia dalam versi untuk on-engine dan off-engine (bench)",
      "Alat yang tidak tergantikan untuk pekerjaan ini"
    ],
    disadvantages: [
      "Spesifik untuk pekerjaan kepala silinder",
      "Diperlukan model yang sesuai dengan layout mesin"
    ],
    workingPrinciple: "Menggunakan mekanisme sekrup atau lever untuk mengompres pegas katup di antara dua pad. Satu pad menahan retainer di atas, pad lain menahan dari bawah (atau dari kepala silinder). Saat diompres, retainer dan cotters menjadi bebas dan dapat dilepas.",
    usageInstructions: [
      "Lepaskan kepala silinder dari mesin jika diperlukan",
      "Posisikan alat di sekitar pegas katup yang akan dilepas",
      "Kompres pegas menggunakan sekrup atau lever alat",
      "Lepaskan cotters (collet/retainer clip) menggunakan magnet atau pinset",
      "Lepaskan tekanan secara perlahan",
      "Angkat retainer, pegas, dan katup"
    ],
    maintenance: [
      "Periksa kondisi pad dari keausan",
      "Lumasi thread sekrup",
      "Periksa sambungan dari keretakan"
    ],
    safetyTips: [
      "Wajib menggunakan kacamata - cotters dapat terpelanting jika alat selip",
      "Jangan pernah menekan dengan jari dalam posisi pegas terompres",
      "Pastikan alat terpasang dengan benar sebelum dikompres"
    ],
    commonMistakes: [
      "Tidak menggunakan kacamata - cotters bisa terpelanting dengan cepat",
      "Alat tidak terpasang dengan benar sehingga selip saat dikompres"
    ],
    interestingFacts: [
      "Pegas katup mesin modern dapat memiliki tekanan preload 200-400 N bahkan dalam posisi tertutup",
      "Cotters (split keepers) yang kecil ini harus dipasang dengan sempurna untuk mencegah katup jatuh ke dalam silinder"
    ],
    youtubeVideoId: "qEe8C5u1LWg",
    relatedTools: ["bearing-puller", "compression-tester"],
    quizQuestions: [
      {
        id: "vsc-q1",
        type: "multiple-choice",
        question: "Untuk pekerjaan apa valve spring compressor digunakan?",
        options: ["Menguji tekanan pegas suspensi", "Melepas dan memasang pegas katup saat overhaul kepala silinder", "Mengukur tegangan pegas", "Membuat pegas baru"],
        correctAnswer: 1,
        explanation: "Valve spring compressor digunakan khusus untuk melepas dan memasang pegas katup (valve spring) beserta retainer dan cotters saat melakukan overhaul pada kepala silinder mesin."
      }
    ]
  },
  {
    id: "compression-tester",
    name: "Compression Tester",
    category: "sst",
    image: "/images/tools/29_Compression_Tester.jpeg",
    shortDescription: "Alat pengukur tekanan kompresi mesin untuk mendiagnosis kondisi silinder mesin.",
    function: "Mengukur tekanan kompresi setiap silinder mesin untuk mendiagnosis masalah seperti keausan ring piston, kebocoran katup, atau kerusakan gasket kepala silinder.",
    description: "Compression tester adalah alat diagnostik penting yang mengukur tekanan puncak yang dapat dicapai di setiap silinder mesin. Dibandingkan dengan spesifikasi pabrikan, hasil pengukuran dapat mengidentifikasi silinder yang bermasalah. Dilengkapi dengan selang fleksibel dan adapter untuk berbagai ukuran lubang busi.",
    advantages: [
      "Diagnosa mesin yang akurat dan cepat",
      "Mengidentifikasi masalah sebelum membongkar mesin",
      "Dapat menentukan silinder yang bermasalah secara spesifik",
      "Tersedia dalam versi digital dan analog"
    ],
    disadvantages: [
      "Hasil bisa tidak akurat jika prosedur tidak diikuti dengan benar",
      "Tidak memberi informasi tentang penyebab pasti masalah"
    ],
    workingPrinciple: "Adapter dipasang menggantikan busi. Saat mesin distarter (tanpa bahan bakar), piston yang naik mengkompresi udara. Tekanan maksimum terbaca pada gauge. Check valve dalam alat mempertahankan tekanan tertinggi yang tercapai.",
    usageInstructions: [
      "Panaskan mesin hingga suhu operasional",
      "Lepas semua busi",
      "Buka throttle penuh",
      "Pasang adapter compression tester di lubang busi pertama",
      "Starter mesin 4-6 putaran (tanpa pengapian dan bahan bakar aktif)",
      "Catat tekanan tertinggi",
      "Ulangi untuk semua silinder"
    ],
    maintenance: [
      "Bersihkan adapter dari kotoran",
      "Periksa kondisi O-ring adapter",
      "Kalibrasi gauge secara berkala"
    ],
    safetyTips: [
      "Pastikan pengapian dan injeksi bahan bakar tidak aktif saat testing",
      "Jangan berdiri di depan ruang mesin saat starter"
    ],
    commonMistakes: [
      "Mesin belum mencapai suhu operasional sehingga hasilnya tidak akurat",
      "Throttle tidak dibuka penuh saat testing",
      "Tidak menonaktifkan sistem pengapian sehingga mesin menyala"
    ],
    interestingFacts: [
      "Tekanan kompresi mesin bensin normal umumnya antara 10-12 bar (1000-1200 kPa)",
      "Perbedaan tekanan antar silinder yang melebihi 10% menunjukkan masalah"
    ],
    youtubeVideoId: "hzvfsJMjWB8",
    relatedTools: ["bearing-puller", "valve-spring-compressor", "oil-filter-wrench"],
    quizQuestions: [
      {
        id: "ct-q1",
        type: "multiple-choice",
        question: "Apa yang diindikasikan jika hasil compression test menunjukkan satu silinder memiliki tekanan jauh lebih rendah dari silinder lainnya?",
        options: ["Mesin dalam kondisi sempurna", "Kemungkinan keausan ring piston, kebocoran katup, atau kerusakan gasket pada silinder tersebut", "Busi perlu diganti", "Filter udara tersumbat"],
        correctAnswer: 1,
        explanation: "Tekanan kompresi yang rendah pada satu silinder menunjukkan ada kebocoran kompresi pada silinder tersebut. Penyebab umum adalah keausan ring piston, katup yang tidak menutup sempurna, atau gasket kepala silinder yang bocor."
      }
    ]
  },
  {
    id: "oil-filter-wrench",
    name: "Oil Filter Wrench",
    category: "sst",
    image: "/images/tools/30_Oil_Filter_Wrench.jpeg",
    shortDescription: "Alat khusus untuk melepas filter oli mesin yang ketat.",
    function: "Melepas dan memasang filter oli mesin yang sering terpasang sangat ketat akibat ekspansi termal dan tekanan kerja.",
    description: "Oil filter wrench adalah alat khusus untuk filter oli yang tidak dapat dilepas dengan tangan. Tersedia dalam berbagai jenis: strap wrench yang menggunakan tali untuk mencengkeram, cap wrench yang pas dengan ujung filter, dan chain wrench untuk berbagai diameter. Diperlukan karena filter oli dipasang ketat dan sering tidak bisa dibuka dengan tangan.",
    advantages: [
      "Memudahkan pelepasan filter oli yang sangat ketat",
      "Mencegah kerusakan pada filter oli",
      "Tersedia dalam berbagai jenis untuk berbagai filter",
      "Strap wrench tidak merusak permukaan filter"
    ],
    disadvantages: [
      "Perlu ukuran yang tepat untuk setiap filter",
      "Akses terbatas di beberapa mesin"
    ],
    workingPrinciple: "Strap/chain/cap wrench memberikan cengkraman pada bodi filter oli. Dengan gagang sebagai lengan momen, teknisi dapat memberikan torsi yang cukup untuk melonggarkan filter yang terpasang ketat.",
    usageInstructions: [
      "Pilih jenis dan ukuran yang tepat untuk filter yang akan dilepas",
      "Pasang alat pada filter dengan kuat",
      "Putar berlawanan arah jarum jam untuk membuka",
      "Saat memasang filter baru, kencangkan dengan tangan + 3/4 putaran",
      "Periksa kebocoran setelah mesin dihidupkan"
    ],
    maintenance: [
      "Bersihkan dari oli bekas",
      "Periksa kondisi strap atau chain dari keausan"
    ],
    safetyTips: [
      "Siapkan wadah untuk menampung oli yang tumpah",
      "Beri waktu mesin mendingin sebelum mengganti filter (oli panas)"
    ],
    commonMistakes: [
      "Menggunakan kunci pas biasa yang merusak body filter",
      "Tidak menyiapkan wadah penampung oli sehingga oli tumpah ke lantai"
    ],
    interestingFacts: [
      "Filter oli baru harus dilumasi ring O-ring-nya dengan oli bersih sebelum dipasang untuk mencegah kebocoran dan memudahkan penggantian berikutnya"
    ],
    youtubeVideoId: "PCdaH9kHTbs",
    relatedTools: ["compression-tester", "bearing-puller"],
    quizQuestions: [
      {
        id: "ofw-q1",
        type: "multiple-choice",
        question: "Saat memasang filter oli baru, seberapa kuat filter harus dikencangkan?",
        options: ["Sekuat mungkin dengan kunci", "Kencangkan dengan tangan sampai mentok + 3/4 putaran tambahan", "Cukup dengan tangan saja", "Dikencangkan dengan torsi 50 Nm"],
        correctAnswer: 1,
        explanation: "Filter oli cukup dikencangkan dengan tangan hingga gasket menyentuh blok mesin, lalu tambahkan 3/4 putaran. Pengencangan berlebihan dapat merusak gasket dan menyulitkan pembukaan berikutnya."
      }
    ]
  },
  {
    id: "piston-ring-compressor",
    name: "Piston Ring Compressor",
    category: "sst",
    image: "/images/tools/31_Piston_Ring_Compressor.jpeg",
    shortDescription: "Alat untuk mengompres ring piston agar piston dapat dimasukkan ke dalam silinder.",
    function: "Mengompres ring piston sementara piston dimasukkan ke dalam silinder mesin, mencegah ring patah atau rusak saat pemasangan.",
    description: "Piston ring compressor adalah SST yang digunakan saat overhaul mesin untuk memasukkan piston ke dalam silinder. Ring piston memiliki diameter sedikit lebih besar dari bore silinder dan harus dikompres untuk bisa masuk. Alat ini mengompres ring secara merata menggunakan band adjustable.",
    advantages: [
      "Mencegah ring piston patah saat pemasangan",
      "Memastikan ring terkompres merata",
      "Memudahkan pemasangan piston yang presisi",
      "Tersedia untuk berbagai diameter bore"
    ],
    disadvantages: [
      "Hanya digunakan untuk satu jenis pekerjaan",
      "Diperlukan ukuran yang tepat"
    ],
    workingPrinciple: "Band logam adjustable dilingkarkan di sekitar ring piston yang telah dipasang pada piston. Saat dikencangkan, band mengompres semua ring piston secara merata. Piston kemudian dapat didorong masuk ke silinder dengan hati-hati menggunakan gagang palu kayu.",
    usageInstructions: [
      "Pasang ring piston baru sesuai urutan dan orientasi yang benar",
      "Atur posisi celah (gap) ring pada sudut yang benar (umumnya diatur 120 derajat antar ring)",
      "Lingkarkan ring compressor dan kencangkan hingga rata dengan permukaan piston",
      "Posisikan piston di atas bore silinder",
      "Dorong piston masuk menggunakan gagang palu kayu",
      "Lepaskan ring compressor segera setelah piston masuk"
    ],
    maintenance: [
      "Bersihkan dari oli",
      "Periksa kondisi band dari kerusakan",
      "Pastikan mekanisme kunci berfungsi baik"
    ],
    safetyTips: [
      "Jangan memukul keras - hanya perlu tekanan ringan",
      "Pastikan cincin terkompres merata sebelum mendorong",
      "Periksa posisi ring compressor sejajar dengan block silinder"
    ],
    commonMistakes: [
      "Ring gap tidak diposisikan dengan benar sebelum pemasangan",
      "Memukul terlalu keras sehingga ring patah",
      "Ring compressor tidak sejajar dengan bore sehingga ring tersangkut di tepi"
    ],
    interestingFacts: [
      "Ring gap piston dikonfigurasi pada sudut tertentu untuk mengoptimalkan kompresi dan mencegah blowby berlebihan",
      "Ring kompresion atas umumnya terbuat dari cast iron atau baja dengan lapisan khusus"
    ],
    youtubeVideoId: "5pYY7__QFjo",
    relatedTools: ["valve-spring-compressor", "compression-tester", "bearing-puller"],
    quizQuestions: [
      {
        id: "prc-q1",
        type: "multiple-choice",
        question: "Mengapa piston ring compressor diperlukan saat memasukkan piston ke silinder?",
        options: ["Agar piston tidak tergores", "Karena ring piston berdiameter sedikit lebih besar dari bore silinder sehingga harus dikompres", "Untuk melumasi piston", "Untuk mengukur diameter bore"],
        correctAnswer: 1,
        explanation: "Ring piston memiliki diameter sedikit lebih besar dari bore silinder (ini yang menciptakan seal). Ring compressor mengompres ring sementara sehingga piston dapat didorong masuk ke silinder tanpa merusak ring."
      }
    ]
  },

  // ===== MEASURING TOOLS (ALAT UKUR PRESISI) =====
  {
    id: "jangka-sorong",
    name: "Jangka Sorong (Vernier Caliper)",
    category: "measuring-tool",
    image: "/images/tools/16_Jangka_Sorong.png",
    shortDescription: "Alat ukur mekanik presisi 3-fungsi untuk mengukur diameter luar, diameter dalam, dan kedalaman komponen.",
    function: "Mengukur dimensi luar, diameter dalam, serta kedalaman alur/lubang komponen otomotif dengan ketelitian 0,05 mm atau 0,02 mm.",
    description: "Jangka sorong (Vernier Caliper) adalah alat ukur presisi paling serbaguna di bengkel otomotif. Memiliki rahang bawah untuk diameter luar (misalnya diameter pena piston, ketebalan kampas kopling), rahang atas untuk diameter dalam (lubang tromol/bushing), dan tangkai pengukur kedalaman (depth bar) untuk mengukur alur tapak ban atau kedalaman paku keling.",
    advantages: [
      "Tiga fungsi pengukuran sekaligus (luar, dalam, kedalaman) dalam satu alat",
      "Rentang ukur lebar (0–150 mm hingga 0–300 mm)",
      "Konstruksi baja tahan karat (stainless steel) yang awet tanpa baterai (versi manual)",
      "Akurasi tinggi hingga 0,02 mm atau 0,05 mm"
    ],
    disadvantages: [
      "Memerlukan ketelitian mata agar tidak terjadi kesalahan baca paralaks",
      "Kurang presisi dibanding mikrometer untuk toleransi seperseratus milimeter (0,01 mm)"
    ],
    workingPrinciple: "Menggunakan selisih pembagian antara skala utama (Main Scale dalam satuan mm) dengan skala nonius/vernier yang digeser sepanjang batang ukur. Garis skala nonius yang paling sejajar lurus dengan garis skala utama menunjukkan nilai pecahan desimal pengukuran.",
    usageInstructions: [
      "Bersihkan rahang ukur dan benda kerja dari debu, oli, atau geram logam",
      "Rapatkan rahang dan pastikan angka 0 skala nonius sejajar sempurna dengan angka 0 skala utama",
      "Jepit benda kerja tegak lurus pada bagian tengah rahang ukur tanpa menekan berlebihan",
      "Kencangkan sekrup pengunci (lock screw) sebelum membaca skala secara tegak lurus",
      "Jumlahkan bacaan skala utama sebelum titik nol nonius dengan garis nonius yang paling berimpit"
    ],
    maintenance: [
      "Lap kering dan ulasi lapisan tipis oli anti-karat setelah praktikum",
      "Jangan menumpuk jangka sorong dengan kunci besi atau palu di meja kerja",
      "Simpan di dalam kotak pelindung khusus dengan rahang sedikit renggang (0,5–1 mm)"
    ],
    safetyTips: [
      "Jangan pernah mengukur benda kerja yang sedang berputar pada mesin bubut/roda",
      "Hati-hati terhadap ujung rahang dalam dan tangkai kedalaman yang runcing",
      "Jangan gunakan rahang jangka sorong sebagai penggaris gores atau pembuka mur"
    ],
    commonMistakes: [
      "Membaca skala dari sudut miring sehingga timbul kesalahan paralaks",
      "Mengukur benda kerja yang masih panas sehingga memuai",
      "Menekan rahang geser terlalu keras hingga benda miring"
    ],
    interestingFacts: [
      "Skala Vernier ditemukan oleh matematikawan Prancis Pierre Vernier pada tahun 1631",
      "Di bengkel modern, Digital Caliper menampilkan angka LCD hingga resolusi 0,01 mm"
    ],
    youtubeVideoId: "ICEjGIKHxEM",
    relatedTools: ["mikrometer-sekrup", "dial-indicator", "cylinder-bore-gauge"],
    quizQuestions: [
      {
        id: "js-m-q1",
        type: "multiple-choice",
        question: "Bagian jangka sorong manakah yang digunakan untuk mengukur kedalaman alur tapak ban?",
        options: ["Rahang luar (bawah)", "Rahang dalam (atas)", "Depth bar (tangkai pengukur kedalaman)", "Sekrup pengunci"],
        correctAnswer: 2,
        explanation: "Tangkai pengukur kedalaman (depth bar) yang keluar di ujung ekor batang jangka sorong dirancang khusus untuk mengukur kedalaman lubang, celah, atau alur tapak ban."
      },
      {
        id: "js-m-q2",
        type: "true-false",
        question: "Jangka sorong boleh digunakan untuk mengukur komponen mesin yang sedang berputar.",
        correctAnswer: false,
        explanation: "Mengukur benda yang sedang berputar sangat berbahaya bagi keselamatan praktikan dan akan merusak kepresisian rahang alat ukur."
      }
    ]
  },
  {
    id: "mikrometer-sekrup",
    name: "Mikrometer Luar (Outside Micrometer)",
    category: "measuring-tool",
    image: "/images/tools/17_Mikrometer_Luar.png",
    shortDescription: "Instrumen ukur ulir presisi tinggi hingga 0,01 mm untuk mengukur diameter piston, jurnal poros engkol, dan tebal cakram.",
    function: "Mengukur ketebalan dan diameter luar komponen mesin yang menuntut presisi sangat ketat hingga ketelitian 0,01 mm ( bahkan 0,001 mm).",
    description: "Outside Micrometer adalah alat ukur wajib saat overhaul mesin otomotif, digunakan untuk mengukur diameter luar piston, keausan crankpin/main journal poros engkol, ketebalan shim katup, hingga tebal piringan cakram rem. Tersedia dalam rentang bertingkat setiap 25 mm (0–25 mm, 25–50 mm, 50–75 mm, 75–100 mm).",
    advantages: [
      "Akurasi jauh lebih tinggi dibanding jangka sorong (ketelitian standar 0,01 mm)",
      "Dilengkapi ratchet stopper agar tekanan jepit pengukuran selalu seragam",
      "Pembacaan skala sleeve dan thimble jelas dan minim paralaks"
    ],
    disadvantages: [
      "Rentang ukur terbatas hanya 25 mm per unit alat",
      "Hanya dapat mengukur dimensi luar (tidak bisa kedalaman/diameter dalam)",
      "Sangat sensitif terhadap benturan atau jatuh"
    ],
    workingPrinciple: "Bekerja berdasarkan ulir mikrometrik berpresisi tinggi dengan pitch 0,5 mm. Satu putaran penuh tabung putar (thimble) menggerakkan poros ukur (spindle) sejauh 0,50 mm, yang dibagi menjadi 50 garis pada keliling thimble sehingga 1 garis bernilai 0,01 mm.",
    usageInstructions: [
      "Pilih rentang mikrometer yang sesuai (misal 50–75 mm untuk diameter piston)",
      "Lakukan kalibrasi titik nol menggunakan batang standar kalibrasi (standard gauge rod) dan kunci penyetel",
      "Tempatkan komponen di antara landasan (anvil) dan poros ukur (spindle)",
      "Putar thimble hingga mendekati permukaan benda, lalu putar Ratchet Stopper 2–3 klik agar tekanan konstan",
      "Aktifkan tuas pengunci (lock clamp) lalu baca skala utama (sleeve) + skala putar (thimble)"
    ],
    maintenance: [
      "Selalu kalibrasi nol sebelum sesi pengukuran komponen mesin",
      "Jangan memutar rangka mikrometer secara memutar-mutar untuk mempercepat bukaan",
      "Simpan dalam kotak kayu/plastik berlapis busa dengan celah anvil-spindle terbuka 1 mm"
    ],
    safetyTips: [
      "Pegang rangka mikrometer pada pelapis isolator panas plastik agar suhu tangan tidak memuaikan rangka logam",
      "Jangan memutar paksa thimble saat spindle sudah menyentuh benda ukur (selalu gunakan ratchet)"
    ],
    commonMistakes: [
      "Mengencangkan dengan thimble, bukan ratchet stopper, sehingga hasil ukur terlalu kecil dan merusak ulir",
      "Tidak melakukan kalibrasi nol sebelum dipakai"
    ],
    interestingFacts: [
      "Panas telapak tangan manusia selama beberapa menit saja mampu memuaikan rangka baja mikrometer sebesar beberapa mikron, itulah sebabnya terdapat pelapis isolator panas pada frame-nya"
    ],
    youtubeVideoId: "MvKwNAYXErg",
    relatedTools: ["jangka-sorong", "dial-indicator", "cylinder-bore-gauge"],
    quizQuestions: [
      {
        id: "ms-q1",
        type: "multiple-choice",
        question: "Apa fungsi Ratchet Stopper pada ujung mikrometer luar?",
        options: ["Mengunci spindle agar tidak bergerak", "Membatasi dan menyeragamkan tekanan jepit spindle terhadap benda ukur", "Mengkalibrasi titik nol", "Membersihkan debu pada ulir"],
        correctAnswer: 1,
        explanation: "Ratchet stopper akan berbunyi klik dan selip otomatis saat tekanan jepit standar tercapai, sehingga hasil pengukuran konsisten siapa pun operatornya dan ulir presisi tidak rusak."
      }
    ]
  },
  {
    id: "dial-indicator",
    name: "Dial Indicator (Dial Test Gauge)",
    category: "measuring-tool",
    image: "/images/tools/18_Dial_Indicator.png",
    shortDescription: "Alat ukur jarum jam berketelitian 0,01 mm untuk memeriksa keolengan (run-out), kebengkokan poros, dan gerak bebas (backlash).",
    function: "Mengukur penyimpangan permukaan, keolengan cakram rem/flywheel (run-out), kebengkokan poros engkol, end-play, dan backlash roda gigi diferensial.",
    description: "Dial Indicator mengubah gerakan linier kecil pada poros sentuh (plunger/spindle) menjadi gerakan putar jarum penunjuk pada piringan jam berskala 0,01 mm. Dalam praktik bengkel otomotif, alat ini selalu dipasangkan dengan penyangga bermagnet (Magnetic Base Stand) agar posisinya kokoh pada blok mesin atau knuckle suspensi.",
    advantages: [
      "Mampu membaca perubahan gerak dinamis/keolengan secara real-time saat komponen diputar",
      "Ketelitian tinggi hingga 0,01 mm",
      "Bezel skala luar dapat diputar untuk menyetel titik nol dengan cepat"
    ],
    disadvantages: [
      "Tidak dapat mengukur dimensi absolut sendirian (hanya mengukur selisih/simpangan)",
      "Wajib menggunakan dudukan Magnetic Base yang stabil"
    ],
    workingPrinciple: "Gerakan naik-turun spindle diteruskan melalui mekanisme rack-and-pinion presisi tinggi serta susunan roda gigi pembesar ke jarum panjang (0,01 mm per strip) dan jarum penghitung putaran pendek (1 mm per putaran penuh).",
    usageInstructions: [
      "Pasang Dial Indicator pada lengan Magnetic Base dan aktifkan sakelar magnet ke posisi ON pada bidang besi rata",
      "Atur ujung kontak spindle tegak lurus (90 derajat) menyentuh permukaan komponen dengan preload awal 1–2 mm",
      "Putar ring luar (outer bezel) hingga angka 0 tepat berada di ujung jarum panjang",
      "Putar komponen (misal piringan cakram atau poros) satu putaran penuh secara perlahan",
      "Hitung total simpangan terjauh ke kiri dan kanan jarum sebagai nilai keolengan (run-out)"
    ],
    maintenance: [
      "JANGAN memberikan oli atau gemuk pada batang spindle dial indicator karena akan mengikat debu dan membuat macet",
      "Bersihkan spindle hanya dengan kain lembut kering bebas serat",
      "Matikan magnet (OFF) dan lepas dial dari stand setelah selesai digunakan"
    ],
    safetyTips: [
      "Pastikan sakelar Magnetic Base benar-benar mencengkeram kuat sebelum melepas pegangan tangan agar dial tidak terjatuh",
      "Hindari menekan atau melepas plunger secara mendadak (kejut)"
    ],
    commonMistakes: [
      "Memasang posisi spindle miring terhadap bidang ukur sehingga menimbulkan cosine error",
      "Melumasi batang plunger dengan oli sehingga debu menempel dan jarum tersendat"
    ],
    interestingFacts: [
      "Batas servis keolengan (run-out) piringan cakram rem mobil umumnya hanya sekitar 0,05 mm hingga 0,10 mm — setebal sehelai rambut manusia!"
    ],
    youtubeVideoId: "vtcsKhiDhQo",
    relatedTools: ["cylinder-bore-gauge", "mikrometer-sekrup", "jangka-sorong"],
    quizQuestions: [
      {
        id: "di-q1",
        type: "multiple-choice",
        question: "Pekerjaan manakah di bawah ini yang WAJIB menggunakan Dial Indicator?",
        options: ["Mengukur diameter luar piston", "Memeriksa keolengan (run-out) piringan cakram rem dan backlash gardan", "Mengukur tekanan angin ban", "Mengencangkan baut kepala silinder"],
        correctAnswer: 1,
        explanation: "Dial indicator dirancang untuk mengukur penyimpangan posisi dinamis seperti keolengan (run-out) piringan rem/flywheel, kebengkokan poros, dan celah bebas (backlash) roda gigi."
      }
    ]
  },
  {
    id: "cylinder-bore-gauge",
    name: "Cylinder Bore Gauge",
    category: "measuring-tool",
    image: "/images/tools/19_Cylinder_Bore_Gauge.png",
    shortDescription: "Alat ukur khusus diameter dalam lubang silinder mesin untuk menentukan tingkat keausan, keovalan, dan ketirusan silinder.",
    function: "Mengukur diameter dalam dinding silinder blok mesin secara presisi (0,01 mm) guna menganalisis keausan, ketirusan (taper), dan keovalan (out-of-round).",
    description: "Cylinder Bore Gauge mengombinasikan Dial Indicator di bagian atas tangkai dengan mekanisme cam pengubah arah gerak, replacement rod (batang ukur pengganti), washer penyesuai, serta measuring point bersistem pegas di bagian bawah. Alat ini merupakan instrumen penentu apakah blok silinder masih standar atau harus di-oversize (korter).",
    advantages: [
      "Dapat menjangkau bagian atas, tengah, dan bawah dinding lubang silinder dengan akurat",
      "Mendeteksi keovalan (sumbu X vs Y) dan ketirusan (atas vs bawah) hingga 0,01 mm",
      "Dilengkapi set replacement rod untuk berbagai ukuran bore mesin motor hingga truk"
    ],
    disadvantages: [
      "Prosedur penyetelan awal memerlukan bantuan jangka sorong dan mikrometer luar",
      "Membutuhkan latihan teknik mengayun (rocking) untuk menemukan titik diameter terkecil yang tepat"
    ],
    workingPrinciple: "Measuring point di ujung bawah tertekan masuk saat berada di dalam silinder dan menggerakkan batang penerus di dalam tangkai menuju dial indicator. Penyimpangan jarum dari titik nol kalibrasi mikrometer menunjukkan selisih ukuran aktual diameter silinder.",
    usageInstructions: [
      "Ukur diameter kasar lubang silinder menggunakan jangka sorong untuk menentukan ukuran standar",
      "Pilih kombinasi Replacement Rod dan Washer yang mendekati ukuran standar (+0,5 s.d. 1,0 mm)",
      "Setel Mikrometer Luar tepat pada ukuran standar pabrikan, lalu masukkan ujung Bore Gauge di antara mikrometer dan setel jarum dial ke angka 0",
      "Masukkan Bore Gauge secara miring ke dalam silinder lalu tegakkan pada posisi ukur (Atas, Tengah, Bawah pada arah X dan Y)",
      "Goyangkan ringan tangkai ke kiri-kanan dan baca titik balik jarum terjauh sebagai nilai aktual"
    ],
    maintenance: [
      "Susun kembali seluruh replacement rod dan washer tipis sesuai slot ukurannya agar tidak hilang",
      "Bersihkan measuring point dan lumasi tipis batang rod baja agar bebas karat"
    ],
    safetyTips: [
      "Lepas dial indicator dari tangkai bore gauge segera setelah selesai dipakai agar pegas internal tidak tertekan terus",
      "Jangan menjatuhkan kotak washer tipis karena ketebalan 0,5 mm sangat mudah hilang"
    ],
    commonMistakes: [
      "Salah membaca arah jarum saat jarum bergerak melewati/kurang dari titik nol kalibrasi",
      "Tidak mengukur pada 6 titik (Atas-Tengah-Bawah pada arah aksial & melintang) sehingga keovalan tidak terdeteksi"
    ],
    interestingFacts: [
      "Keausan silinder paling besar selalu terjadi di posisi Titik Mati Atas (TMA) karena tekanan ledakan pembakaran tertinggi dan minimnya lapisan film oli"
    ],
    youtubeVideoId: "1vejKSxzGC8",
    relatedTools: ["dial-indicator", "mikrometer-sekrup", "compression-tester"],
    quizQuestions: [
      {
        id: "cbg-q1",
        type: "multiple-choice",
        question: "Apa yang dimaksud dengan keovalan (out-of-round) pada pengukuran silinder menggunakan Cylinder Bore Gauge?",
        options: [
          "Selisih diameter bagian atas dan bawah silinder",
          "Selisih diameter arah melintang (X) dan arah memanjang poros engkol (Y) pada ketinggian yang sama",
          "Selisih kompresi antar silinder",
          "Selisih diameter piston dan pen piston"
        ],
        correctAnswer: 1,
        explanation: "Keovalan adalah selisih hasil pengukuran sumbu X (dorong samping piston) terhadap sumbu Y (sejajar poros engkol) pada level kedalaman yang sama, sedangkan selisih atas dan bawah disebut ketirusan (taper)."
      }
    ]
  },
  {
    id: "multimeter-digital",
    name: "Multimeter Digital (AVO Meter Otomotif)",
    category: "measuring-tool",
    image: "/images/tools/20_Multimeter_Digital.png",
    shortDescription: "Alat ukur kelistrikan multifungsi untuk memeriksa tegangan (Volt), arus (Ampere), hambatan (Ohm), dan kontinuitas kabel.",
    function: "Mendiagnosis sistem kelistrikan bodi, baterai, pengisian alternator, motor starter, kontinuitas sekring/kabel, serta sensor-sensor sistem injeksi EFI.",
    description: "Multimeter Digital (sering disebut AVO Meter: Ampere, Volt, Ohm) adalah instrumen utama teknisi kelistrikan dan manajemen mesin modern (EFI/EMS). Layar numerik digital memberikan pembacaan presisi tinggi dan impedansi input tinggi (10 MegaOhm) yang aman untuk sirkuit komputer ECU kendaraan tanpa membebani komponen elektronik sensitif.",
    advantages: [
      "Pembacaan angka digital akurat dan cepat tanpa risiko salah baca skala jarum",
      "Impedansi tinggi sehingga aman untuk memeriksa sensor dan jalur kabel ECU/ECM",
      "Dilengkapi buzzer kontinuitas suara untuk melacak kabel putus atau sekring putus dengan cepat",
      "Proteksi polaritas terbalik otomatis (menampilkan tanda minus '-' tanpa merusak jarum)"
    ],
    disadvantages: [
      "Membutuhkan baterai internal (9V / AA) yang harus dipantau kondisinya",
      "Sekring internal bisa putus jika salah mencolokkan lubang probe saat mengukur arus (Ampere)"
    ],
    workingPrinciple: "Sirkuit Analog-to-Digital Converter (ADC) di dalam multimeter mengubah besaran tegangan, arus melalui shunt resistor, atau penurunan tegangan uji resistansi menjadi sinyal digital yang ditampilkan secara presisi pada layar LCD.",
    usageInstructions: [
      "Pastikan kabel hitam terpasang di terminal COM dan kabel merah di terminal V/Ω (kecuali saat ukur arus Ampere)",
      "Putar sakelar selektor ke besaran yang tepat: DCV untuk aki/kelistrikan kendaraan, Ω untuk tahanan sensor/koil",
      "Saat mengukur tegangan (Volt), hubungkan probe secara PARALEL terhadap beban atau terminal baterai",
      "Saat mengukur tahanan (Ohm) atau kontinuitas, pastikan rangkaian TIDAK berarus listrik (kunci kontak OFF / komponen dilepas)",
      "Putar selektor kembali ke posisi OFF setelah selesai digunakan"
    ],
    maintenance: [
      "Ganti baterai internal segera jika muncul ikon baterai lemah di layar LCD agar bacaan tetap akurat",
      "Periksa isolasi kabel probe merah/hitam dari sobekan atau kabel serabut yang putus di dalam",
      "Simpan di tempat kering jauh dari medan magnet kuat dan suhu ruang mesin panas"
    ],
    safetyTips: [
      "DILARANG mengukur tahanan (Ohm) pada rangkaian yang sedang dialiri tegangan listrik/baterai!",
      "Saat mengukur arus besar, jangan melebihi batas sekring port Ampere (umumnya maks 10A selama maks 10 detik)",
      "Hati-hati terhadap tegangan tinggi sekunder koil pengapian (>20.000 Volt)"
    ],
    commonMistakes: [
      "Lupa memindahkan kembali kabel merah dari port 10A ke port V/Ω lalu langsung mengukur tegangan aki (menyebabkan hubung singkat!)",
      "Mengukur hambatan komponen saat kunci kontak masih ON"
    ],
    interestingFacts: [
      "Berbeda dengan test-lamp bohlam biasa yang dapat merusak transistor driver ECU, Multimeter Digital memiliki tahanan dalam ~10 MΩ sehingga arus yang ditarik sangat kecil (mikroampere) dan 100% aman bagi ECU!"
    ],
    youtubeVideoId: "8l4zn8WOfYc",
    relatedTools: ["compression-tester", "obeng", "tang"],
    quizQuestions: [
      {
        id: "mmd-q1",
        type: "multiple-choice",
        question: "Bagaimana posisi selektor dan pemasangan probe yang benar untuk memeriksa tegangan baterai mobil 12 Volt?",
        options: [
          "Selektor di Ohm (Ω), dipasang seri",
          "Selektor di DC Volt (20V / Auto), dipasang paralel (+ ke merah, - ke hitam)",
          "Selektor di AC Volt 220V, dipasang paralel",
          "Selektor di 10A, dihubungkan langsung ke kutub positif dan negatif baterai"
        ],
        correctAnswer: 1,
        explanation: "Baterai kendaraan menggunakan arus searah (DC), sehingga selektor diatur ke DCV (skala 20V atau Auto) dan dihubungkan secara paralel pada kutub (+) dan (-) baterai."
      },
      {
        id: "mmd-q2",
        type: "true-false",
        question: "Pengukuran hambatan (Ohm) boleh dilakukan saat komponen masih teraliri arus listrik dari baterai.",
        correctAnswer: false,
        explanation: "Mengukur resistansi (Ohm) wajib dilakukan dalam kondisi tanpa arus listrik (rangkaian diputus/OFF) agar bacaan akurat dan tidak merusak sirkuit internal multimeter."
      }
    ]
  }
];

export default tools;
