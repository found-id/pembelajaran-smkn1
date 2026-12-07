# OTOTOOLS — Master Blueprint: Aturan, Arsitektur, Struktur, Database & Seluruh Metode Deployment

> **Nama Sistem:** `OTOTOOLS` — *Automotive Tools Learning*  
> **Domain Produksi Aktif:** `https://ototools.foundshodiq.my.id`  
> **Repository Utama:** `https://github.com/found-id/pembelajaran-smkn1.git` (`main`)  
> **Infrastruktur Server:** cPanel (Jupiter) + LiteSpeed Web Server + PHP `8.3` (`ea-php83`) + MySQL/MariaDB (`nindya.oriper.com`)  
> **Status Dokumen:** Referensi Teknis & Operasional Utama (Tanpa Kredensial Rahasia)

---

## Daftar Isi

1. [Aturan Keras & Standar Operasional (Wajib Dipatuhi)](#1-aturan-keras--standar-operasional-wajib-dipatuhi)
2. [Arsitektur Sistem & Alur Data Multi-Layer](#2-arsitektur-sistem--alur-data-multi-layer)
3. [Struktur Direktori Lengkap (Lokal, Build `dist/`, & Server Hosting)](#3-struktur-direktori-lengkap-lokal-build-dist--server-hosting)
4. [Spesifikasi Database SQL & Kontrak Lengkap REST API (`api.php`)](#4-spesifikasi-database-sql--kontrak-lengkap-rest-api-apiphp)
5. [Seluruh Metode Deployment (4 Cara Lengkap Step-by-Step)](#5-seluruh-metode-deployment-4-cara-lengkap-step-by-step)
   - [Metode 1: Git Pull Workflow via SSH + cPanel UAPI (Metode Utama Aktif)](#metode-1-git-pull-workflow-via-ssh--cpanel-uapi-metode-utama-aktif)
   - [Metode 2: Direct Sync (`rsync` / `scp`) Tanpa Git di Server](#metode-2-direct-sync-rsync--scp-tanpa-git-di-server)
   - [Metode 3: Deploy Manual via Dashboard GUI cPanel (Tanpa SSH)](#metode-3-deploy-manual-via-dashboard-gui-cpanel-tanpa-ssh)
   - [Metode 4: Cloud Static + Serverless SQL (Vercel / Netlify + Supabase)](#metode-4-cloud-static--serverless-sql-vercel--netlify--supabase)
6. [Manajemen Keamanan, Rotasi Token, Backup & Pemulihan Bencana](#6-manajemen-keamanan-rotasi-token-backup--pemulihan-bencana)
7. [Standar Kompatibilitas Cross-Device (iOS, Android, Desktop) & Troubleshooting](#7-standar-kompatibilitas-cross-device-ios-android-desktop--troubleshooting)

---

## 1. Aturan Keras & Standar Operasional (Wajib Dipatuhi)

### 1.1 Aturan Keamanan Kredensial (*Zero-Secret Policy*)
1. **DILARANG KERAS** menuliskan password cPanel, passphrase SSH key (`id_rsa`), password database MySQL, nilai `admin_token`, atau API key produksi ke dalam:
   - File dokumentasi (`.md`), komentar kode, atau commit message.
   - Kode sumber frontend (`src/`), aset publik (`public/`), maupun hasil build (`dist/`).
   - File `.env` yang ikut ter-commit ke Git.
2. **Isolasi File Rahasia di Luar Document Root:**
   - Document Root publik subdomain adalah `/home/foundsho/ototools/dist`.
   - Kredensial database & token master **wajib** diletakkan dua level di atas Document Root pada direktori home privat user:
     - `/home/foundsho/.ototools-env.php` (`chmod 600`)
     - `/home/foundsho/.smk-admin-token` (`chmod 600`)
   - Dengan desain ini, meskipun terjadi salah konfigurasi web server pada folder `dist/`, file kredensial tetap mustahil diakses dari HTTP publik.
3. **Fail-Closed Write Protection:**
   - Seluruh endpoint pembacaan materi (`bootstrap`) terbuka untuk publik/siswa agar halaman langsung tampil cepat tanpa login paksa.
   - Seluruh endpoint perubahan data CMS (`upsert_tool`, `delete_tool`, `upsert_category`, `delete_category`, `upsert_config`, `sync_all`, `auth_register`, `list_attempts`) **wajib** menolak request dengan **`HTTP 401 Unauthorized`** apabila header `X-Admin-Token` (atau `Authorization: Bearer`) kosong, tidak cocok, atau file `.ototools-env.php` belum memiliki `admin_token`.

### 1.2 Aturan Lingkungan Shared Hosting & SSH
1. **Jailed Shell Tanpa Root:** Server cPanel berjalan pada *jailed shell* (CageFS) tanpa akses `sudo`/`root`, tanpa daemon background kustom, dan tanpa binary Node.js produksi.
2. **PHP Binary di Terminal SSH:**
   - Perintah `php` standar di shell server memanggil binary `php-cgi` yang tidak cocok untuk skrip CLI/linting.
   - **Selalu gunakan** path eksplisit `/usr/local/bin/ea-php83` untuk semua eksekusi CLI (`-l`, `-r`, skrip migrasi/utilitas).
3. **Pengiriman Skrip Multi-Baris dari Windows PowerShell ke Linux SSH:**
   - Windows PowerShell menggunakan baris baru CRLF (`\r\n`) dan dapat menginterpolasi variabel `$VAR` pada string kutip ganda (`"..."`).
   - Saat mengirim skrip bash dari PowerShell ke `ssh`, selalu gunakan *single-quoted here-string* (`@' ... '@`) dan bersihkan `\r` di sisi penerima:
     ```powershell
     @'
     # script
     set -e
     cd ~/ototools
     git status -s
     '@ | ssh -o BatchMode=yes foundshodiq "tr -d '\r' | tail -n +2 | bash"
     ```

### 1.3 Aturan Build & Siklus Kode
1. **Jangan Mengubah Aplikasi Kembali ke Monolitik PHP Render:** Antarmuka pengguna dikelola sepenuhnya oleh **React 19 + Vite 8 + Tailwind CSS v4**, sedangkan `public/api.php` murni bertugas sebagai **JSON REST API** untuk MySQL dan penyimpanan file gambar upload.
2. **Sinkronisasi `public/` → `dist/`:**
   - File `public/api.php`, `public/.htaccess`, `public/logo.png`, dan `public/images/tools/*` otomatis disalin Vite ke dalam `dist/` saat `npm run build`.
   - **Jangan pernah** mengedit file di dalam `dist/` secara langsung karena akan tertimpa pada build berikutnya; selalu edit di `src/` atau `public/`, lalu jalankan `npm run lint` dan `npm run build`.
3. **Folder `dist/` Wajib Ikut Ter-Commit di Git:**
   - Agar deployment ke shared hosting bebas dari ketergantungan build Node.js di server, `dist/` sengaja dilacak oleh Git.
   - Linter (`npm run lint` → `oxlint src`) dikonfigurasi hanya memeriksa `src/` agar bundle minified di `dist/assets/` tidak memicu false-positive.

---

## 2. Arsitektur Sistem & Alur Data Multi-Layer

```mermaid
flowchart TD
    subgraph Client["Perangkat Pengguna (iOS / Android / Tablet / Desktop)"]
        UI_S["Tampilan Siswa (Portal Header 5 Tab)"]
        UI_G["Tampilan Guru & Toolman (Sidebar + Studio CRUD Fullscreen)"]
        CTX["AppContext.jsx + sqlClient.js"]
        LS[("Browser localStorage Cache")]
    end

    subgraph Server["cPanel Shared Hosting (nindya.oriper.com)"]
        LSWS["LiteSpeed HTTPS (TLS Wildcard + .htaccess)"]
        STATIC["Static SPA Bundle (/home/foundsho/ototools/dist)"]
        API["REST API PHP 8.3 (/dist/api.php)"]
        UPL[" Penyimpanan Gambar Kustom (/dist/uploads/)"]
        ENV["Config Rahasia Di Luar Docroot (/home/foundsho/.ototools-env.php)"]
        MYSQL[("MySQL Database (foundsho_ototools)")]
    end

    UI_S --> CTX
    UI_G --> CTX
    CTX <--> LS
    CTX -- "GET / POST JSON (+ X-Admin-Token)" --> LSWS
    LSWS -- "Static Route & SPA Fallback" --> STATIC
    LSWS -- "/api.php?action=..." --> API
    API -- "require (chmod 600)" --> ENV
    API -- "PDO utf8mb4 Prepared Statements" --> MYSQL
    API -- "Auto-Decode Base64 Upload" --> UPL
```

### Strategi Resolusi Penyimpanan 3-Lapis (`AppContext.jsx`)
Sistem dirancang agar tidak pernah mati (*zero single-point-of-failure*) baik di produksi maupun saat dijalankan offline di laboratorium bengkel:
1. **Prioritas 1 — Native MySQL Server (`/api.php`):**
   - Saat halaman dimuat, `AppContext` memanggil `GET /api.php?action=bootstrap`.
   - Bila merespons `ok: true, connected: true`, flag `mysqlConnected` aktif. Seluruh data kategori, 31+ alat, konfigurasi gambar auto-crop, LKPD, K3LH, dan bank soal CBT disinkronkan langsung dengan database MySQL `foundsho_ototools`.
2. **Prioritas 2 — Supabase PostgreSQL Opsional (`src/lib/supabase.js`):**
   - Jika `/api.php` tidak tersedia (misalnya hosting murni statis di Vercel/Netlify) namun `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` terisi pada waktu build, sistem otomatis memakai tabel PostgreSQL Supabase (`supabase_schema.sql`).
3. **Prioritas 3 — Offline Local Mode (`localStorage` + Kurikulum Bawaan `src/data/`):**
   - Jika dijalankan secara lokal dengan `npm run dev` tanpa PHP/Supabase, aplikasi tetap berfungsi 100% menggunakan data standar kurikulum di `src/data/` dan menyimpan perubahan di `localStorage`.

---

## 3. Struktur Direktori Lengkap (Lokal, Build `dist/`, & Server Hosting)

### 3.1 Struktur Workspace Proyek (`pembelajaran-smkn1`)
```text
pembelajaran-smkn1/
├── .gitignore                        # Mengabaikan node_modules/, .env*, *.local (dist/ TIDAK diabaikan)
├── DEPLOY_AND_ARCHITECTURE_GUIDE.md  # Dokumen panduan arsitektur & deployment lengkap ini
├── PROJECT_MEMORY.md                 # Ringkasan eksekutif & memori status proyek
├── README.md                         # Pengantar repositori & quick start
├── index.html                        # Template utama HTML5, favicon /logo.png, meta iOS safe-area, pre-hydration theme
├── package.json                      # Konfigurasi paket & script (dev, build, lint: "oxlint src", preview)
├── supabase_schema.sql               # Skema SQL lengkap alternatif untuk PostgreSQL Supabase + RLS
├── vite.config.js                    # Konfigurasi Vite 8 + React + Tailwind v4 + code-splitting vendor/icons
│
├── public/                           # Aset statis & endpoint PHP yang disalin utuh ke dist/ saat build
│   ├── .htaccess                     # Force HTTPS, bypass api.php & file fisik, fallback SPA ke index.html
│   ├── api.php                       # Backend REST API PHP 8.3 + PDO MySQL + proteksi Token Admin + upload gambar
│   ├── logo.png                      # Logo & Favicon resmi OTOTOOLS (Orbiting Tools Gear Logo)
│   └── images/
│       └── tools/                    # 31 foto asli peralatan otomotif (01_Kunci_Pas.png .. 31_Piston_Ring_Compressor.jpeg)
│
├── src/                              # Kode sumber aplikasi frontend (React 19 + JSX)
│   ├── main.jsx                      # Bootstrap React DOM + BrowserRouter + AppProvider
│   ├── App.jsx                       # Definisi seluruh route halaman & lazy-loaded code splitting
│   ├── index.css                     # Design system CSS variables, 4 tema aksen, dark mode, & media queries mobile
│   │
│   ├── components/
│   │   ├── AppShell.jsx              # Kerangka utama: Header Siswa (5 tab), Sidebar Guru, Command Search (Ctrl+K), Modal Profil & Panduan
│   │   ├── AdminSubEditors.jsx       # Sub-modul CRUD Studio Guru: Kategori, LKPD, K3LH/Torsi, Bank Soal CBT, & Pengaturan Sistem/SQL
│   │   ├── Breadcrumb.jsx            # Navigasi jejak halaman kontekstual
│   │   ├── ImageZoom.jsx             # Modal Lightbox interaktif (Zoom In, Zoom Out, Reset 100%, Esc)
│   │   ├── QuizComponent.jsx         # Mesin evaluasi mini-kuis per alat
│   │   ├── ToolCard.jsx              # Komponen kartu materi peralatan dengan badge kategori & bookmark cepat
│   │   └── ToolImage.jsx             # Mesin penampil gambar dengan dukungan Auto-Crop & framing per-alat/global
│   │
│   ├── context/
│   │   └── AppContext.jsx            # State terpusat, CRUD penuh, deduplikasi toast, & sinkronisasi MySQL/Supabase/localStorage
│   │
│   ├── data/
│   │   ├── categories.js             # Seed awal 5 kategori peralatan otomotif
│   │   ├── tools.js                  # Seed awal 31 peralatan lengkap + foto + ID video YouTube terverifikasi + soal kuis
│   │   ├── workshopData.js           # Seed awal 5 Jobsheet LKPD, APD, Budaya 5R, Piramida K3, Prosedur Darurat, & Tabel Torsi
│   │   └── quizData.js               # Seed awal 8 butir soal keselamatan umum untuk pengacakan Pre-Test & Post-Test
│   │
│   ├── lib/
│   │   ├── sqlClient.js              # Wrapper fetch ke /api.php + penyimpanan X-Admin-Token di localStorage
│   │   └── supabase.js               # Inisialisasi opsional Supabase client
│   │
│   ├── pages/
│   │   ├── LandingPage.jsx           # Beranda (Portal Headline Siswa / Executive Dashboard Guru)
│   │   ├── CatalogPage.jsx           # Katalog lengkap peralatan (Mode Grid & Mode Tabel Filter)
│   │   ├── CategoryPage.jsx          # Daftar materi per kategori kurikulum
│   │   ├── DetailPage.jsx            # Modul belajar mendalam per alat (SOP, K3LH, 5R, Video YouTube, Catatan, Mini Kuis)
│   │   ├── K3Page.jsx                # Modul K3LH, 5R, Tabel Torsi & Kalkulator Konversi Momen Torsi interaktif
│   │   ├── JobsheetPage.jsx          # Modul pengerjaan LKPD praktikum + ekspor cetak kop sekolah
│   │   ├── TestPage.jsx              # Mesin ujian CBT Pre-Test & Post-Test dengan timer & pembahasan
│   │   ├── ProgressPage.jsx          # Rapor kompetensi siswa & perhitungan indeks efektivitas N-Gain
│   │   ├── BookmarkPage.jsx          # Daftar peralatan tersimpan (Bookmark)
│   │   ├── LoginPage.jsx             # Gerbang identitas Sesi Kelas Lokal, Token Admin SQL, & Login/Registrasi Akun Guru SQL
│   │   └── AdminPage.jsx             # Studio Manajemen Konten Guru (Split-Screen Live Preview + Auto-Crop Gambar)
│   │
│   └── utils/
│       ├── helpers.js                # Utilitas pemformatan tanggal, skor, kategori, slugify, & generator ID
│       └── imageProcessor.js         # Algoritma HTML5 Canvas untuk deteksi & pemotongan otomatis tepi kosong (Auto-Crop) + kompresi upload
│
└── dist/                             # Output produksi hasil `vite build` (menjadi Document Root di server)
```

### 3.2 Pemetaan Struktur di Server Hosting (`/home/foundsho/`)
```text
/home/foundsho/
├── .smk-admin-token                  # [RAHASIA - chmod 600] 64-hex karakter master Token Admin Guru
├── .ototools-env.php                 # [RAHASIA - chmod 600] Array kredensial PDO MySQL & admin_token
├── backups/                          # Direktori penyimpanan dump SQL berkala (*.sql)
│
├── ototools/                         # Hasil clone repository GitHub (branch: main)
│   ├── .git/
│   ├── src/
│   ├── public/
│   └── dist/                         # <--- DOCUMENT ROOT SUBDOMAIN ototools.foundshodiq.my.id
│       ├── .htaccess                 # Aturan rewrite HTTPS & SPA
│       ├── api.php                   # Endpoint API aktif (membaca /home/foundsho/.ototools-env.php)
│       ├── index.html                # Entry HTML SPA
│       ├── logo.png                  # Logo & Favicon
│       ├── images/tools/             # 31 foto peralatan bawaan
│       ├── uploads/                  # [WRITABLE - chmod 775] Foto kustom yang diunggah Guru dari Studio
│       └── assets/                   # Bundle JS/CSS terkompresi
│
└── kos-pelaihari/                    # Proyek terpisah (Laravel TaKos -> kospelaihari.foundshodiq.my.id)
```

---

## 4. Spesifikasi Database SQL & Kontrak Lengkap REST API (`api.php`)

### 4.1 Skema 5 Tabel MySQL (`foundsho_ototools`)
Seluruh tabel dibuat otomatis menggunakan `ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`:

| Nama Tabel | Primary Key | Fungsi Utama | Kolom Penting |
| :--- | :--- | :--- | :--- |
| `categories` | `id VARCHAR(80)` | Master kategori kurikulum | `code`, `name`, `english_name`, `description`, `icon`, `color`, `badge_tone`, `slug`, `sort_order`, `updated_at` |
| `tools` | `id VARCHAR(100)` | Master peralatan, framing gambar, SOP & kuis | `name`, `category`, `image`, `image_config` (JSON), `short_description`, `tool_function`, `description`, `advantages` (JSON), `disadvantages` (JSON), `working_principle`, `usage_instructions` (JSON), `maintenance` (JSON), `safety_tips` (JSON), `common_mistakes` (JSON), `interesting_facts` (JSON), `youtube_video_id`, `related_tools` (JSON), `quiz_questions` (JSON), `is_deleted` (`TINYINT`), `updated_at` |
| `app_cms_config` | `config_key VARCHAR(80)` | Penyimpanan dokumen konfigurasi sistem | `payload` (`LONGTEXT` JSON untuk key: `appSettings`, `globalImageSettings`, `jobsheets`, `k3Data`, `generalQuestions`), `updated_at` |
| `exam_attempts` | `id BIGINT AUTO_INCREMENT` | Log hasil ujian CBT Pre-Test & Post-Test siswa | `student_name`, `student_class`, `student_nis`, `exam_mode` (`pre`/`post`), `score`, `total_questions`, `percentage`, `grade`, `answers` (JSON), `created_at` |
| `teachers` | `id INT AUTO_INCREMENT` | Akun login Guru berbasis email & sandi | `full_name`, `email` (`UNIQUE`), `password_hash` (`bcrypt`/`argon2`), `api_token`, `created_at` |

### 4.2 Kontrak Lengkap Endpoint `/api.php`

| Action (`?action=...`) | Method | Autentikasi | Deskripsi & Payload Request | Respons Sukses / Gagal |
| :--- | :---: | :---: | :--- | :--- |
| `bootstrap` | `GET` | Publik | Mengambil seluruh kategori, alat aktif, `deletedToolIds`, dan 5 key `config` sekaligus saat aplikasi dibuka. | `200 OK` `{ ok: true, connected: true, engine: "mysql", categories, tools, deletedToolIds, config, stats }` |
| `save_attempt` | `POST` | Publik / Siswa | Menyimpan skor ujian Pre-Test / Post-Test siswa (`student_name`, `student_class`, `student_nis`, `exam_mode`, `score`, `total_questions`, `percentage`, `grade`, `answers`). | `200 OK` `{ ok: true, id }` |
| `verify_token` | `POST` | `X-Admin-Token` | Memvalidasi apakah Token Admin atau token sesi Guru valid. | `200 OK` `{ ok: true, actor }` atau `401 Unauthorized` |
| `auth_register` | `POST` | Body `adminToken` / Header | Mendaftarkan akun Guru baru ke tabel `teachers` (`fullName`, `email`, `password`, `adminToken`). Wajib menyertakan Token Admin Sekolah agar publik tidak bisa mendaftar liar. | `200 OK` `{ ok: true, token, user }`, `401`, `409 Conflict`, atau `422` |
| `auth_login` | `POST` | Email + Password | Verifikasi login Guru (`email`, `password`) menggunakan `password_verify()` dan menerbitkan token sesi baru. | `200 OK` `{ ok: true, token, user }` atau `401 Unauthorized` |
| `upsert_tool` | `POST` | `X-Admin-Token` | Menambah/memperbarui materi alat (`{ tool, isDeleted }`). Bila `tool.image` berupa `data:image/(png\|jpg\|webp);base64,...` (maks 6 MB), otomatis dikonversi menjadi file fisik di `/uploads/<id>-<sha1>.<ext>`. | `200 OK` `{ ok: true }` atau `401` |
| `delete_tool` | `POST` | `X-Admin-Token` | Menghapus alat kustom (`soft: false`) atau menandai alat bawaan sebagai terhapus (`soft: true`, `is_deleted = 1`). | `200 OK` `{ ok: true }` atau `401` |
| `upsert_category` | `POST` | `X-Admin-Token` | Menambah/memperbarui kategori (`{ category, sortOrder }`). | `200 OK` `{ ok: true }` atau `401` |
| `delete_category` | `POST` | `X-Admin-Token` | Menghapus kategori berdasarkan `{ id }`. | `200 OK` `{ ok: true }` atau `401` |
| `upsert_config` | `POST` | `X-Admin-Token` | Memperbarui salah satu konfigurasi sistem (`{ key, payload }`). | `200 OK` `{ ok: true }` atau `401` |
| `sync_all` | `POST` | `X-Admin-Token` | Transaksi penuh (`BEGIN` ... `COMMIT` / `ROLLBACK`) untuk melakukan seed/sinkronisasi massal `{ categories, tools, deletedTools, configs }`. | `200 OK` `{ ok: true }`, `401`, atau `500` |
| `list_attempts` | `GET`/`POST` | `X-Admin-Token` | Mengambil 200 riwayat hasil ujian CBT terbaru dari tabel `exam_attempts`. | `200 OK` `{ ok: true, attempts }` atau `401` |

---

## 5. Seluruh Metode Deployment (4 Cara Lengkap Step-by-Step)

### Metode 1: Git Pull Workflow via SSH + cPanel UAPI (Metode Utama Aktif)
Metode ini paling cepat, rapi, mendukung *rollback* instan via Git, dan **tidak membutuhkan Node.js di server**.

#### Langkah 1.1 — Konfigurasi SSH Sekali di Laptop
Pastikan `~/.ssh/config` (Windows: `C:\Users\<user>\.ssh\config`) memiliki entri:
```sshconfig
Host foundshodiq
    HostName nindya.oriper.com
    User foundsho
    Port 22
    IdentityFile ~/.ssh/id_rsa
```
Aktifkan `ssh-agent` sekali per sesi terminal bila key menggunakan passphrase:
```bash
eval $(ssh-agent -s)
ssh-add ~/.ssh/id_rsa
```

#### Langkah 1.2 — Provisioning Subdomain, PHP 8.3, SSL & Database MySQL (Sekali Saja saat Buat Server Baru)
Jalankan via SSH di server:
```bash
# 1. Buat subdomain dengan Document Root langsung ke ~/ototools/dist
uapi SubDomain addsubdomain domain=ototools rootdomain=foundshodiq.my.id dir=ototools/dist

# 2. Set versi PHP 8.3 (ea-php83) & aktifkan Force HTTPS Redirect
uapi LangPHP php_set_vhost_versions vhost-0=ototools.foundshodiq.my.id version=ea-php83
uapi SSL toggle_ssl_redirect_for_domains domains=ototools.foundshodiq.my.id state=1

# 3. Clone repository ke ~/ototools & siapkan folder upload/backup
git clone https://github.com/found-id/pembelajaran-smkn1.git ~/ototools
mkdir -p ~/ototools/dist/uploads ~/backups
chmod 775 ~/ototools/dist/uploads

# 4. Buat Database MySQL, User, dan Hak Akses Penuh
DB_PASS="Oto$(openssl rand -hex 12)9a"
uapi Mysql create_database name=foundsho_ototools
uapi Mysql create_user name=foundsho_otouser password="$DB_PASS"
uapi Mysql set_privileges_on_database user=foundsho_otouser database=foundsho_ototools privileges="ALL PRIVILEGES"

# 5. Generate Token Admin Guru & Simpan File Konfigurasi di Luar Docroot
openssl rand -hex 32 | tr -d '\r\n ' > ~/.smk-admin-token
chmod 600 ~/.smk-admin-token
ADMIN_TOK=$(cat ~/.smk-admin-token)

cat > ~/.ototools-env.php <<EOF
<?php
return [
    'db_host' => '127.0.0.1',
    'db_name' => 'foundsho_ototools',
    'db_user' => 'foundsho_otouser',
    'db_pass' => '$DB_PASS',
    'admin_token' => '$ADMIN_TOK',
];
EOF
chmod 600 ~/.ototools-env.php

# 6. Verifikasi sintaks PHP & koneksi PDO MySQL
/usr/local/bin/ea-php83 -l ~/.ototools-env.php
/usr/local/bin/ea-php83 -l ~/ototools/dist/api.php
```

#### Langkah 1.3 — Seeding Data Awal ke MySQL
Begitu subdomain live, buka `https://ototools.foundshodiq.my.id/login`:
1. Masuk ke tab **Akses Admin SQL Guru** → masukkan nilai dari `~/.smk-admin-token` → klik **Aktifkan Token & Buka Studio Guru**.
2. Buka tab **Pengaturan Sistem** → klik tombol **Sinkronkan / Seed Semua Data ke SQL**.
3. Seluruh 5 kategori, 31 peralatan, 5 LKPD, K3LH, dan Bank Soal CBT otomatis terisi penuh ke tabel MySQL `foundsho_ototools`.

#### Langkah 1.4 — Alur Redeploy / Update Harian
Setiap kali selesai melakukan perubahan kode di laptop:
```bash
# Di Laptop:
npm run lint
npm run build
git add -A
git commit -m "Deskripsi pembaruan fitur/materi"
git push origin main

# Di Server (via SSH dari Laptop):
ssh foundshodiq "cd ~/ototools && git pull --ff-only origin main && mkdir -p dist/uploads && chmod 775 dist/uploads && /usr/local/bin/ea-php83 -l dist/api.php"
```
> **Penting:** Folder `dist/uploads/` tidak dilacak oleh Git, sehingga foto kustom yang diunggah Guru di server **aman dan tidak akan terhapus** saat `git pull`.

---

### Metode 2: Direct Sync (`rsync` / `scp`) Tanpa Git di Server
Gunakan metode ini apabila pindah ke server hosting yang tidak memiliki Git atau tidak bisa mengakses GitHub.

1. Build proyek di laptop:
   ```bash
   npm run lint
   npm run build
   ```
2. Sinkronkan isi `dist/` langsung ke Document Root server menggunakan `rsync` (penting: sertakan `--exclude 'uploads/'` agar gambar unggahan Guru di server tidak terhapus bila memakai `--delete`):
   ```bash
   rsync -avz --delete --exclude 'uploads/' -e "ssh" ./dist/ foundshodiq:/home/foundsho/ototools/dist/
   ```
3. Alternatif jika di Windows PowerShell tanpa `rsync` (menggunakan `tar` over `ssh` yang tersedia bawaan Windows 10/11):
   ```powershell
   tar -czf dist_bundle.tar.gz -C dist .
   scp dist_bundle.tar.gz foundshodiq:~/tmp/
   ssh foundshodiq "mkdir -p ~/ototools/dist/uploads && tar -xzf ~/tmp/dist_bundle.tar.gz -C ~/ototools/dist && rm -f ~/tmp/dist_bundle.tar.gz && chmod 775 ~/ototools/dist/uploads"
   Remove-Item dist_bundle.tar.gz
   ```

---

### Metode 3: Deploy Manual via Dashboard GUI cPanel (Tanpa SSH)
Gunakan metode ini bila sedang berada di perangkat tanpa SSH key:

1. **Domains:** Buka **cPanel → Domains → Create A New Domain**:
   - Domain: `ototools.foundshodiq.my.id`
   - Document Root: `/home/foundsho/ototools/dist`
   - Aktifkan *Force HTTPS Redirect* pada menu **Domains**.
2. **MultiPHP Manager:** Pilih `ototools.foundshodiq.my.id` → set PHP Version ke **`ea-php83` (PHP 8.3)** → Apply.
3. **MySQL Database Wizard:**
   - Buat database `foundsho_ototools` dan user `foundsho_otouser`, centang **ALL PRIVILEGES**.
4. **File Manager (Buat Config Rahasia):**
   - Masuk ke `/home/foundsho/` (aktifkan *Show Hidden Files / dotfiles* di Settings kanan atas File Manager).
   - Buat file `.ototools-env.php` → klik kanan **Change Permissions** → set ke `0600` (`rw-------`), isi konfigurasi koneksi database & `admin_token`.
5. **Upload Aplikasi:**
   - Di laptop jalankan `npm run build`, kompres isi folder `dist/` menjadi `dist.zip`.
   - Di **cPanel → File Manager**, buka `/home/foundsho/ototools/dist/`, unggah `dist.zip`, klik **Extract**, lalu hapus `dist.zip`.
   - Pastikan folder `uploads` memiliki permission `0775`.

---

### Metode 4: Cloud Static + Serverless SQL (Vercel / Netlify + Supabase)
Sistem juga mendukung arsitektur full-cloud tanpa server PHP apabila suatu saat ingin di-mirror ke Vercel/Netlify:

1. Buat proyek di [Supabase](https://supabase.com), buka **SQL Editor**, salin dan jalankan seluruh isi `supabase_schema.sql`.
2. Hubungkan repository `found-id/pembelajaran-smkn1` ke Vercel atau Netlify:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Tambahkan Environment Variables di dashboard Vercel/Netlify:
   - `VITE_SUPABASE_URL` = URL proyek Supabase
   - `VITE_SUPABASE_ANON_KEY` = Anon public key Supabase
4. Untuk Vercel/Netlify SPA routing, tambahkan `vercel.json` (`rewrites` ke `/index.html`) atau `_redirects` Netlify (`/* /index.html 200`).

---

## 6. Manajemen Keamanan, Rotasi Token, Backup & Pemulihan Bencana

### 6.1 Cara Mengganti / Merotasi Token Admin Guru
Jika Token Admin perlu diganti (misal pergantian semester atau pergantian admin):
```bash
@'
# rotate admin token
set -e
NEW_TOK=$(openssl rand -hex 32 | tr -d '\r\n ')
printf "%s" "$NEW_TOK" > ~/.smk-admin-token
chmod 600 ~/.smk-admin-token
/usr/local/bin/ea-php83 -r '
  $f = "/home/foundsho/.ototools-env.php";
  $cfg = require $f;
  $cfg["admin_token"] = trim(file_get_contents("/home/foundsho/.smk-admin-token"));
  file_put_contents($f, "<?php\nreturn " . var_export($cfg, true) . ";\n");
  chmod($f, 0600);
'
/usr/local/bin/ea-php83 -l ~/.ototools-env.php
echo "NEW_ADMIN_TOKEN=$NEW_TOK"
'@ | ssh -o BatchMode=yes foundshodiq "tr -d '\r' | tail -n +2 | bash"
```
Setelah rotasi, berikan token baru kepada Guru untuk disimpan ulang pada menu **Pengaturan Sistem → Token Admin SQL**.

### 6.2 Backup Ganda (Database SQL + JSON Kurikulum)
1. **Backup Mandiri oleh Guru (Tanpa Teknis):**
   - Buka **Studio Guru (`/admin`)** → klik tombol **Backup JSON** di pojok kanan atas.
   - File `ototools-full-backup-YYYY-MM-DD.json` berisi seluruh kategori, alat, pengaturan crop gambar, LKPD, K3LH, dan bank soal CBT yang bisa di-restore kapan saja lewat tombol **Restore JSON**.
2. **Backup Database MySQL Penuh via SSH (Tanpa Mengetik Password di Command Line):**
   ```bash
   @'
   # backup mysql ototools
   set -e
   mkdir -p ~/backups
   OUT="$HOME/backups/ototools-$(date +%F-%H%M).sql.gz"
   /usr/local/bin/ea-php83 -r '
     $c = require "/home/foundsho/.ototools-env.php";
     $cnf = tempnam(sys_get_temp_dir(), "my");
     chmod($cnf, 0600);
     file_put_contents($cnf, "[client]\nhost=" . $c["db_host"] . "\nuser=" . $c["db_user"] . "\npassword=\"" . addslashes($c["db_pass"]) . "\"\n");
     $cmd = sprintf("mysqldump --defaults-extra-file=%s --single-transaction --routines %s", escapeshellarg($cnf), escapeshellarg($c["db_name"]));
     passthru($cmd, $code);
     unlink($cnf);
     exit($code);
   ' | gzip -9 > "$OUT"
   chmod 600 "$OUT"
   ls -lh "$OUT"
   '@ | ssh -o BatchMode=yes foundshodiq "tr -d '\r' | tail -n +2 | bash"
   ```
3. **Jadwal Otomatis (Cron Job cPanel — Opsional):**
   - Dapat ditambahkan di **cPanel → Cron Jobs** (1× sehari pukul `02:00` WITA) untuk menyimpan snapshot harian dan menghapus arsip yang lebih tua dari 14 hari (`find ~/backups -name "ototools-*.sql.gz" -mtime +14 -delete`).

---

## 7. Standar Kompatibilitas Cross-Device (iOS, Android, Desktop) & Troubleshooting

### 7.1 Standar Kompatibilitas Lintas Perangkat yang Sudah Diterapkan
- **iOS Safari (iPhone & iPad):**
  - `viewport-fit=cover` + `apple-mobile-web-app-capable="yes"` + `apple-touch-icon` (`/logo.png`) di `index.html`.
  - Seluruh elemen `.input`, `.select`, dan `.textarea` dipaksa ke ukuran font minimal **`16px`** pada viewport `<= 900px` (`src/index.css`) untuk mencegah bug *auto-zoom* paksa milik WebKit/Safari iOS saat kolom formulir diketuk.
  - Menggunakan satuan tinggi dinamis **`100dvh`** (dengan fallback `100vh`) agar layout tidak tertutup *address bar* bawah Safari iOS.
- **Layar HP Kecil (`320px` – `400px`) & Android:**
  - Seluruh kontainer flex/grid utama diberi `min-width: 0` dan `overflow-x: hidden` di level `html, body` agar bebas geser samping liar.
  - Tab navigasi horizontal mobile memakai `.no-scrollbar` dan `-webkit-overflow-scrolling: touch`.
  - Dropdown profil dibatasi `max-width: calc(100vw - 24px)` dan notifikasi toast melebar proporsional (`left: 12px; right: 12px`).
- **Proyektor Kelas & Cetak Dokumen:**
  - Mendukung **Mode Presentasi Proyektor** (menyembunyikan sidebar & topbar untuk visibilitas maksimal di depan kelas) serta `@media print` bersih untuk pencetakan lembar LKPD & Rapor Siswa.

### 7.2 Tabel Diagnosa & Troubleshooting Cepat

| Gejala Masalah | Penyebab Umum | Solusi Perbaikan |
| :--- | :--- | :--- |
| Muncul peringatan `401` atau perubahan Guru hanya tersimpan lokal | Token Admin belum dimasukkan di browser perangkat tersebut, atau token telah dirotasi. | Buka `/login` → tab **Akses Admin SQL Guru** (atau **Studio Guru → Pengaturan Sistem**) → tempel Token Admin terbaru dari `~/.smk-admin-token` → klik **Simpan Token**. |
| Refresh halaman `/alat/kunci-pas` atau `/katalog` menghasilkan `404 Not Found` | File `dist/.htaccess` hilang/terhapus saat upload manual. | Pastikan `public/.htaccess` ter-copy ke `dist/.htaccess` (gunakan `ls -la ~/ototools/dist/.htaccess` karena diawali titik `.`). |
| `/api.php?action=bootstrap` mengembalikan `503 SQL environment not configured` | File `/home/foundsho/.ototools-env.php` belum dibuat atau permission salah. | Pastikan file berada di `/home/foundsho/.ototools-env.php` dan dapat dibaca oleh user `foundsho` (`chmod 600 ~/.ototools-env.php`). |
| `/api.php?action=bootstrap` mengembalikan `500 Database connection failed` | Password user `foundsho_otouser` di MySQL tidak sinkron dengan isi `.ototools-env.php`, atau privilege belum diberikan. | Jalankan ulang `uapi Mysql set_password` & `uapi Mysql set_privileges_on_database` sesuai Langkah 1.2 poin 4–5. |
| `git pull` di server gagal karena `untracked working tree files would be overwritten` | Ada perubahan manual pada file ter-track di dalam `~/ototools`. | Amankan folder `dist/uploads` terlebih dahulu, lalu jalankan `cd ~/ototools && git fetch origin main && git reset --hard origin/main`. |
| Gambar kustom baru yang diupload Guru tidak muncul setelah disimpan | Folder `~/ototools/dist/uploads` belum ada atau tidak writable. | Jalankan `mkdir -p ~/ototools/dist/uploads && chmod 775 ~/ototools/dist/uploads`. |
| Perintah `php` di SSH menampilkan header HTML atau gagal | Binary `php` default menunjuk ke `php-cgi`. | Gunakan `/usr/local/bin/ea-php83` untuk semua eksekusi CLI di SSH. |
