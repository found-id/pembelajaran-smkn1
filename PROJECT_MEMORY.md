# OTOTOOLS — Automotive Tools Learning (Project Memory & Documentation)

> **Terakhir diperbarui:** 2026-12-06  
> **Repository GitHub:** `https://github.com/found-id/pembelajaran-smkn1.git` (Branch: `main`)  
> **Status:** Siap Produksi (`dist/` sudah ter-build beserta `dist/.htaccess`)

---

## 1. Identitas & Arsitektur Sistem

- **Nama Sistem:** `OTOTOOLS`
- **Subjudul:** `Automotive Tools Learning`
- **Target Pengguna:** SMK Program Keahlian Teknik Otomotif (Peserta Didik / Siswa, Guru Produktif / Admin, Toolman / K3LH).
- **Bahasa Pemrograman:** JavaScript (ES2023+ / JSX), HTML5, CSS3.
- **Framework & Library:**
  - **React 19.2** + **React Router DOM v7** (Single Page Application / SPA)
  - **Vite 8.1** (Build tool & dev server)
  - **Tailwind CSS v4** (`@tailwindcss/vite`) + Custom CSS Design Tokens (`src/index.css`)
  - **Lucide React** (ikon) & **Framer Motion** (animasi)
  - **Supabase JS (`@supabase/supabase-js`)** untuk koneksi PostgreSQL & Auth (dengan fallback otomatis ke `localStorage` bila `.env` belum diisi)
- **Aset Branding:**
  - Logo & Favicon: `public/logo.png` (di-copy dari `Orbiting Tools Gear Logo.png`)
  - Foto Peralatan: 31 foto asli di `public/images/tools/` (`01_Kunci_Pas.png` s.d. `31_Piston_Ring_Compressor.jpeg`)

---

## 2. Struktur Halaman & Fitur Utama

### A. Tampilan Siswa (`SISWA`)
- Header atas ringkas dengan 5 tab utama (`Katalog`, `K3LH`, `Jobsheet`, `Ujian CBT`, `Rapor`) + sub-tab kontekstual kategori.
- Ikon header clean tanpa outline (`Search`, `Bookmark`, `Dark Mode`, dan `Profil`).
- **Katalog & Detail Alat (`/`, `/katalog`, `/kategori/:slug`, `/alat/:id`):**
  - 5 kategori kurikulum & 31 alat bengkel otomotif lengkap dengan fungsi, prinsip kerja, SOP penggunaan, K3LH, kesalahan umum, perawatan 5R, video demonstrasi YouTube (`youtube-nocookie.com` + tombol *Buka di YouTube*), catatan belajar pribadi, dan mini kuis.
  - Lightbox zoom gambar (`ImageZoom.jsx`) dengan kontrol `+`, `-`, `100%`, dan `Esc`.
- **K3LH & Kalkulator Torsi (`/k3lh`):** APD wajib, budaya 5R, piramida keselamatan, prosedur darurat, tabel referensi momen torsi, dan kalkulator konversi torsi (`Nm`, `kgf.m`, `lbf.ft`).
- **Jobsheet / LKPD Praktikum (`/jobsheet`):** Checklist langkah praktikum interaktif, catatan praktikan, dan siap cetak (`Print`).
- **Ujian CBT (`/pre-test`, `/post-test`):** Pengacakan soal dari bank soal alat + bank soal umum, timer ujian, batas tuntas KKM, dan penyimpanan riwayat nilai.
- **Rapor & Analitik (`/progres`):** Perhitungan progres belajar dan analisis **N-Gain** (Pre-Test vs Post-Test).

### B. Tampilan Guru / Admin & Toolman (`GURU / ADMIN`, `TOOLMAN / K3`)
- Sidebar navigasi + topbar kontrol + akses ke **Studio Manajemen Konten Guru (`/admin`)**.
- **Full CRUD Studio Guru (dengan Fullscreen Split-Screen & Live Preview):**
  1. **Peralatan & Gambar:** Tambah/edit/hapus alat, upload/ganti gambar, dan **Auto-Crop Whitespace** (`src/utils/imageProcessor.js`) + pengaturan posisi/skala/latar gambar (`ToolImage.jsx`).
  2. **Kategori:** CRUD kategori kurikulum, ikon, badge, dan deskripsi.
  3. **Jobsheet LKPD:** CRUD lembar kerja praktikum beserta APD, alat wajib, dan langkah SOP.
  4. **K3LH & Torsi:** CRUD item K3LH dan tabel referensi torsi.
  5. **Bank Soal CBT:** Pengaturan jumlah soal, durasi, KKM, serta CRUD bank soal umum.
  6. **Pengaturan Sistem & SQL:** Ubah nama portal, subjudul, nama sekolah, tahun ajaran, **Backup/Restore JSON**, **Reset Default**, serta **Status & Sinkronisasi 1-Klik ke Database SQL Supabase**.

---

## 3. Database SQL (Supabase PostgreSQL)

Skema lengkap tersedia di `supabase_schema.sql`:
1. `categories` — Master kategori kurikulum.
2. `tools` — Master 31+ peralatan, SOP, K3LH, video ID, `image_config` (JSONB), dan `quiz_questions` (JSONB).
3. `app_cms_config` — Konfigurasi `appSettings`, `globalImageSettings`, `jobsheets`, `k3Data`, dan `generalQuestions`.
4. `user_data` — Profil, bookmark, progres belajar, catatan alat, dan progres LKPD per user.
5. `exam_attempts` — Riwayat hasil ujian CBT (`pre` & `post`).

> **Catatan:** Jika variabel `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` belum diisi di `.env`, aplikasi tetap berjalan 100% normal menggunakan `localStorage`.

---

## 4. Kompatibilitas Cross-Device (iOS, Android, Desktop)

- **iOS Safari & Safe Area:** `index.html` menggunakan `viewport-fit=cover`, `apple-mobile-web-app-capable="yes"`, dan `apple-touch-icon` (`/logo.png`).
- **Anti Auto-Zoom iOS:** Pada layar `<= 900px` (`src/index.css`), seluruh `.input`, `.select`, dan `.textarea` menggunakan `font-size: 16px` agar Safari iOS tidak melakukan zoom otomatis saat mengetik.
- **Responsif & Touch:** Menggunakan `100dvh`, `-webkit-overflow-scrolling: touch`, `-webkit-tap-highlight-color: transparent`, `.no-scrollbar` untuk tab horizontal, serta breakpoint mobile hingga `<= 400px` tanpa horizontal overflow.

---

## 5. Panduan Build & Deploy ke Hosting (cPanel / LiteSpeed / Vercel / Netlify)

### A. Perintah Lokal
```bash
npm install
npm run dev      # Development server
npm run lint     # Cek kualitas kode (oxlint src)
npm run build    # Menghasilkan folder dist/ siap produksi
```

### B. Deploy ke Shared Hosting / cPanel (LiteSpeed / Apache)
Karena aplikasi ini adalah **Static SPA**, server **tidak memerlukan Node.js**. Folder `dist/` sudah dilengkapi `dist/.htaccess` untuk menangani routing SPA.
1. **Via `rsync` (SSH):**
   ```bash
   rsync -avz --delete -e "ssh" ./dist/ <user>@<host>:/home/<user>/<document_root_domain>/
   ```
2. **Via Git di cPanel:**
   - Clone repo `https://github.com/found-id/pembelajaran-smkn1.git`
   - Arahkan **Document Root** domain/subdomain di cPanel ke folder `dist/`.
