# SMK Interactive Learning — Project Memory & AI Guidelines

Dokumen ini berisi seluruh memori, struktur, aturan (positive prompt), dan batasan (negative prompt) dari proyek **SMK Interactive Learning**. Dokumen ini berfungsi sebagai panduan bagi AI dan developer untuk pengembangan di masa depan agar tetap konsisten dengan visi awal proyek.

---

## 1. Memori & Konteks Proyek

**Nama Proyek:** SMK Interactive Learning
**Tujuan:** Aplikasi web media pembelajaran otomotif interaktif yang digunakan guru SMK saat mengajar di kelas menggunakan proyektor. 
**Target Pengguna:** Guru (sebagai operator/presenter) dan Siswa (sebagai audiens). Tidak ada sistem login untuk siswa.
**Pendekatan Arsitektur:** 
- **Offline-First / Client-Side Only:** Tidak menggunakan backend, database, atau API eksternal (kecuali embed video YouTube). 
- **State Management:** Seluruh data disimpan dan dikelola menggunakan React Context (`AppContext`) dan dipersistensi menggunakan browser `LocalStorage`.

**Tech Stack Utama:**
- React 19
- Vite 8
- Tailwind CSS v4 (menggunakan sistem `@import "tailwindcss"` dan `@custom-variant dark`)
- React Router DOM v7
- Framer Motion 12 (untuk animasi transisi yang halus)
- Lucide React (untuk ikon UI)

**Fitur Utama:**
1. **Materi Lengkap:** 25 alat terbagi dalam 4 kategori (Alat Tangan, Alat Listrik, Peralatan Bengkel, Special Service Tool).
2. **Kuis Interaktif:** Mini kuis (Pilihan Ganda & Benar/Salah) di setiap materi alat.
3. **Evaluasi Total:** Sistem Pre-Test dan Post-Test dengan timer dan kalkulasi nilai otomatis (Grade A-E).
4. **Tracking Progres:** Melacak materi yang sudah dibaca, menyimpan skor kuis, dan menyimpan *bookmark* alat.
5. **Mode Presentasi:** Fitur untuk menyembunyikan elemen UI yang mengganggu (navbar/sidebar) agar fokus pada konten saat proyektor menyala.
6. **Panel Admin (Lokal):** Sistem CRUD untuk menambah, mengedit, dan menghapus alat kustom buatan guru yang disimpan di LocalStorage.

---

## 2. Struktur Direktori Secara Detail

```text
d:\Device\Apps\laragon\laragon\www\client\bu hajar\
├── index.html                   ← Entry point HTML
├── package.json                 ← Dependencies (React, Vite, Tailwind v4, Framer Motion)
├── vite.config.js               ← Konfigurasi Vite & plugin Tailwind v4
└── src/
    ├── main.jsx                 ← React root renderer
    ├── App.jsx                  ← Routing utama (BrowserRouter, Suspense, AppProvider)
    ├── index.css                ← CSS Global, reset, dan custom-variant dark mode Tailwind v4
    ├── App.css                  ← (Kosong/Dibersihkan) untuk menghindari konflik styling default Vite
    │
    ├── components/              ← Komponen UI Reusable
    │   ├── Navbar.jsx           ← Navigasi atas, toggle dark mode, search modal, tombol presentasi
    │   ├── Footer.jsx           ← Navigasi bawah statis
    │   ├── ToolCard.jsx         ← Kartu daftar alat (gambar, judul, tombol bookmark, badge kategori)
    │   ├── CategoryCard.jsx     ← Kartu daftar kategori di halaman beranda
    │   ├── QuizSection.jsx      ← Komponen mini kuis dinamis untuk setiap halaman alat
    │   ├── ImageZoom.jsx        ← Komponen klik-untuk-perbesar gambar (lightbox)
    │   ├── Breadcrumb.jsx       ← Komponen navigasi jejak (home > kategori > nama)
    │   ├── ScrollProgress.jsx   ← Indikator bar progres scroll di bagian paling atas browser
    │   └── BackToTop.jsx        ← Tombol floating untuk scroll ke atas
    │
    ├── context/
    │   └── AppContext.jsx       ← Global state (Bookmarks, Progress, Dark Mode, Custom Tools)
    │
    ├── data/                    ← Database Statis Lokal
    │   ├── tools.js             ← Array berisi data detail 25 alat default sistem
    │   ├── categories.js        ← Data 4 kategori dengan slug dan pengaturan ikon
    │   └── quizData.js          ← Kumpulan soal kuis (pre-test & post-test) & fungsi kalkulasi nilai
    │
    ├── pages/                   ← Komponen Level Halaman (Di-lazy load di App.jsx)
    │   ├── LandingPage.jsx      ← Beranda (Hero, Daftar Kategori, Fitur, Cara Penggunaan)
    │   ├── CategoryPage.jsx     ← Halaman daftar alat berdasarkan kategori dengan filter & sort
    │   ├── DetailPage.jsx       ← Halaman konten spesifik alat (Fungsi, Video, Kuis, dll)
    │   ├── TestPage.jsx         ← Menangani rute Pre-Test dan Post-Test (Timer & Kalkulasi akhir)
    │   ├── BookmarkPage.jsx     ← Menampilkan daftar alat yang di-bookmark
    │   ├── ProgressPage.jsx     ← Dashboard tracking nilai kuis dan alat yang dibaca
    │   └── AdminPage.jsx        ← Form untuk Add/Edit/Delete alat (tersimpan di LocalStorage)
    │
    └── utils/
        └── helpers.js           ← Kumpulan fungsi murni (slugify, generateId, badge color generator)
```

---

## 3. POSITIVE PROMPTS (Panduan Pembuatan / DO's)

Jika melakukan pengembangan, penambahan fitur, atau modifikasi kode, AI harus berpegang pada panduan berikut:

1. **Aesthetics & UI Design:**
   - Gunakan desain **Minimalis, Profesional, Clean, Spacious, Elegant, dan Konsisten**.
   - Gunakan skema warna yang *curated* dan flat (Tailwind color palette standar sangat dianjurkan, hindari warna neon atau terlalu mencolok).
   - Pastikan teks sangat **mudah dibaca (Easy to read)**, utamakan hierarki tipografi yang jelas (Font: Inter).
   - Pastikan antarmuka terasa "Educational" (cocok untuk institusi pendidikan resmi/formal).
2. **Architecture & Stack:**
   - Gunakan **Tailwind CSS v4** syntax (bukan v3). Global styling harus berada di `index.css`.
   - Gunakan **Lucide React** untuk ikon. Jangan gunakan library ikon lain untuk menjaga konsistensi.
   - Semua *routing* gunakan **React Router DOM**.
   - Animasi gunakan **Framer Motion** untuk efek masuk (*fade in*, *slide up*) yang halus tapi tidak berlebihan (durasi ~0.2s - 0.4s).
   - Data selalu persisten di **LocalStorage** melalui `AppContext`.
3. **Content & Language:**
   - Seluruh konten UI dan *dummy data* wajib menggunakan **Bahasa Indonesia** yang baku, baik, dan benar.
   - **TIDAK BOLEH menggunakan Lorem Ipsum.** Gunakan data dummy yang terlihat realistis (contoh tentang teknik otomotif).
4. **Code Quality:**
   - Gunakan *Component Based Architecture*. Pecah komponen besar menjadi komponen kecil yang dapat di-*reuse*.
   - Utamakan performa (gunakan `React.memo`, `useMemo`, `lazy loading` jika perlu).
   - Setiap fitur yang menggunakan *floating UI* (modal, zoom image) pastikan memiliki tombol close atau fungsi menutup via overlay-click / tombol ESC.

---

## 4. NEGATIVE PROMPTS (Batasan Mutlak / DON'Ts)

Daftar hal-hal yang **SANGAT DILARANG** untuk diimplementasikan dalam proyek ini:

1. **Desain Visual:**
   - **DILARANG MENGGUNAKAN GRADIENTS (Gradients).** Desain harus murni *flat* dan solid.
   - **DILARANG MENGGUNAKAN GLASSMORPHISM ATAU NEUMORPHISM.** 
   - **DILARANG MENGGUNAKAN HEAVY SHADOWS.** Gunakan shadow yang sangat tipis (`shadow-sm`) hanya jika sangat diperlukan untuk kedalaman.
   - **DILARANG MENGGUNAKAN NEON COLORS ATAU COLORFUL BACKGROUNDS.** Background utama harus putih/terang (`bg-white` atau `bg-gray-50`) atau warna gelap yang elegan untuk dark mode (`bg-slate-900`).
   - **DILARANG MENGGUNAKAN ROUNDED PILLS DI MANA-MANA.** Cukup gunakan sudut membulat standar (`rounded-lg` atau `rounded-xl`), jangan `rounded-full` kecuali untuk badge kecil, indikator, atau foto profil (yang saat ini tidak ada).
   - **DILARANG MENGGUNAKAN FANCY/OVER-THE-TOP ANIMATIONS.** Animasi cukup transisi dasar. Tidak boleh ada elemen berputar-putar kompleks, *bouncing* berlebihan, atau paralaks yang memusingkan.
   - **DILARANG OVER-DESIGNED DASHBOARD.** Tampilan harus tetap simpel, lugas, dan seperti buku teks digital yang rapi.
2. **Elemen UI:**
   - **DILARANG MENGGUNAKAN EMOJI ICONS.** Gunakan hanya ikon dari `lucide-react`.
   - **DILARANG MENGGUNAKAN CARTOON ILLUSTRATIONS.** Jika butuh ilustrasi atau gambar, gunakan gambar alat otomotif nyata atau skema vektor profesional.
3. **Arsitektur Sistem:**
   - **DILARANG MENGGUNAKAN BACKEND ATAU DATABASE EKSTERNAL** (No Node.js API, No Firebase, No Supabase, No MySQL). Semua murni frontend.
   - Jangan tambahkan sistem *Authentication/Login* (Aplikasi ini berjalan lokal di proyektor guru).
