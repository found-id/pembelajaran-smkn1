# OTOTOOLS — Panduan Lengkap Arsitektur, Keamanan & Deployment Produksi

> **Nama Sistem:** OTOTOOLS (`Automotive Tools Learning`)  
> **URL Produksi:** `https://ototools.foundshodiq.my.id`  
> **Repository GitHub:** `https://github.com/found-id/pembelajaran-smkn1.git` (Branch: `main`)  
> **Server Hosting:** Shared Hosting cPanel (Jupiter) + LiteSpeed (`nindya.oriper.com`)  
> **Terakhir diperbarui:** 2026-12-07

---

## 1. Aturan Keras & Standar Operasional

1. **Keamanan Kredensial (Zero-Secret Policy):**
   - **DILARANG** menulis password cPanel, passphrase SSH, password database MySQL, `admin_token`, atau isi `.ototools-env.php` ke dalam repository Git, file `.md`, atau kode frontend.
   - Seluruh kredensial server wajib disimpan **di luar Document Root** (`/home/foundsho/.ototools-env.php` dan `/home/foundsho/.smk-admin-token` dengan permission `chmod 600`).
2. **Aturan PHP CLI di Server:**
   - Perintah `php` bawaan di server adalah **CGI**, bukan CLI.
   - Selalu gunakan `/usr/local/bin/ea-php83` untuk menjalankan pengecekan sintaks (`-l`) atau skrip PHP via SSH.
3. **Aturan Build & Distribusi:**
   - Aplikasi adalah **React 19 + Vite 8 + Tailwind CSS v4 (SPA)** dengan backend **REST API PHP 8.3 + PDO MySQL** (`public/api.php` → `dist/api.php`).
   - Folder `dist/` **di-commit** ke Git agar server cPanel cukup menjalankan `git pull` tanpa perlu menginstall Node.js di server.
   - Setiap perubahan pada `src/` atau `public/` **wajib** diikuti `npm run lint` dan `npm run build` sebelum `git push`.

---

## 2. Arsitektur & Struktur Proyek

```text
bu hajar/
├── dist/                        # Hasil build produksi (Document Root di server: ~/ototools/dist)
│   ├── api.php                  # Salinan public/api.php (REST API MySQL)
│   ├── .htaccess                # Force HTTPS 301, SPA fallback, security headers
│   ├── index.html               # Entry point SPA
│   ├── logo.png                 # Logo & favicon OTOTOOLS
│   ├── images/tools/            # 31 foto asli peralatan bengkel
│   ├── uploads/                 # Folder upload gambar baru dari Studio Guru (chmod 775)
│   └── assets/                  # Bundle JS & CSS hasil Vite
├── public/
│   ├── api.php                  # Sumber utama REST API PHP 8.3 + PDO MySQL
│   ├── .htaccess                # Sumber utama aturan Apache/LiteSpeed
│   ├── logo.png                 # Logo sistem & favicon
│   └── images/tools/            # 31 foto alat
├── src/
│   ├── components/
│   │   ├── AppShell.jsx         # Layout dual-mode (Header Siswa & Sidebar Guru/Toolman)
│   │   ├── AdminSubEditors.jsx  # Editor Kategori, LKPD, K3LH, Bank Soal CBT, & Pengaturan SQL
│   │   ├── ToolImage.jsx        # Renderer gambar dengan dukungan Auto-Crop & framing
│   │   ├── ImageZoom.jsx        # Lightbox zoom gambar (+, -, 100%, Esc)
│   │   └── ToolCard.jsx         # Kartu katalog peralatan
│   ├── context/
│   │   └── AppContext.jsx       # State global, sinkronisasi MySQL (/api.php), Supabase, & localStorage
│   ├── data/                    # Data bawaan kurikulum (5 kategori, 31 alat, 5 LKPD, K3LH, CBT)
│   ├── lib/
│   │   ├── sqlClient.js         # Client HTTP untuk /api.php + manajemen Token Admin di localStorage
│   │   └── supabase.js          # Client opsional Supabase
│   ├── pages/                   # Halaman: Landing, Catalog, Category, Detail, K3, Jobsheet, Test, Progress, Bookmark, Login, Admin
│   ├── utils/
│   │   └── imageProcessor.js    # Utilitas Auto-Crop whitespace & kompresi gambar via Canvas
│   └── index.css                # Design tokens, tema warna, dark mode, & responsif mobile/iOS
├── index.html                   # Meta viewport-fit=cover (iOS), favicon, font Plus Jakarta Sans & JetBrains Mono
├── package.json                 # Script dev, lint (oxlint src), build (vite build)
├── PROJECT_MEMORY.md            # Ringkasan memori proyek
└── supabase_schema.sql          # Skema alternatif PostgreSQL Supabase
```

---

## 3. Arsitektur Database SQL (`foundsho_ototools`)

Database berjalan di **MySQL / MariaDB** server cPanel dan otomatis diinisialisasi oleh `ensureSchema()` di `api.php` saat pertama kali diakses.

### Tabel Aktif (`InnoDB`, `utf8mb4_unicode_ci`)
1. **`categories`**: Menyimpan 5+ kategori kurikulum (`id`, `code`, `name`, `english_name`, `description`, `icon`, `color`, `badge_tone`, `slug`, `sort_order`).
2. **`tools`**: Menyimpan 31+ peralatan (`id`, `name`, `category`, `image`, `image_config`, `short_description`, `tool_function`, `description`, `advantages`, `disadvantages`, `working_principle`, `usage_instructions`, `maintenance`, `safety_tips`, `common_mistakes`, `interesting_facts`, `youtube_video_id`, `related_tools`, `quiz_questions`, `is_deleted`).
   - Gambar baru berformat `data:image/...` yang diunggah Guru otomatis disimpan sebagai file fisik di `dist/uploads/` dan URL-nya disimpan ke kolom `image`.
3. **`app_cms_config`**: Menyimpan konfigurasi global (`appSettings`, `globalImageSettings`, `jobsheets`, `k3Data`, `generalQuestions`).
4. **`exam_attempts`**: Mencatat riwayat nilai **Pre-Test** dan **Post-Test** siswa (`student_name`, `student_class`, `student_nis`, `exam_mode`, `score`, `total_questions`, `percentage`, `grade`, `answers`).
5. **`teachers`**: Menyimpan akun Guru SQL (`full_name`, `email`, `password_hash`, `api_token`).

### Keamanan Endpoint (`api.php`)
- **Publik (`GET`):** `action=bootstrap` (membaca kategori, alat, dan konfigurasi CMS).
- **Siswa (`POST`):** `action=save_attempt` (menyimpan hasil ujian CBT siswa).
- **Terproteksi (`POST`, wajib header `X-Admin-Token`):** `upsert_tool`, `delete_tool`, `upsert_category`, `delete_category`, `upsert_config`, `sync_all`, `list_attempts`, `verify_token`, `auth_register`. Tanpa token yang valid, server mengembalikan **`HTTP 401`** (*fail-closed*).

---

## 4. Langkah Setup & Deployment Lengkap (Dari Awal hingga Live)

### Tahap A: Persiapan di Laptop (Lokal)
1. Pastikan kode lolos pengecekan dan ter-build:
   ```bash
   npm run lint
   npm run build
   ```
2. Commit dan push seluruh perubahan termasuk `dist/` ke GitHub:
   ```bash
   git add -A
   git commit -m "Build produksi OTOTOOLS"
   git push origin main
   ```

### Tahap B: Setup Domain, SSH & MySQL di Server cPanel (Sekali Saja)
1. **Akses SSH:** Gunakan alias `ssh foundshodiq` (terkonfigurasi di `~/.ssh/config` dengan key `~/.ssh/id_rsa`).
2. **Buat Subdomain & Arahkan Document Root:**
   ```bash
   uapi SubDomain addsubdomain domain=ototools rootdomain=foundshodiq.my.id dir=ototools/dist
   uapi LangPHP php_set_vhost_versions vhost-0=ototools.foundshodiq.my.id version=ea-php83
   uapi SSL toggle_ssl_redirect_for_domains domains=ototools.foundshodiq.my.id state=1
   ```
3. **Clone Repository & Siapkan Folder Upload/Backup:**
   ```bash
   git clone https://github.com/found-id/pembelajaran-smkn1.git ~/ototools
   mkdir -p ~/ototools/dist/uploads ~/backups
   chmod 775 ~/ototools/dist/uploads
   ```
4. **Buat Database MySQL & User:**
   ```bash
   uapi Mysql create_database name=foundsho_ototools
   uapi Mysql create_user name=foundsho_otouser password="<PASSWORD_KUAT>"
   uapi Mysql set_privileges_on_database user=foundsho_otouser database=foundsho_ototools privileges="ALL PRIVILEGES"
   ```
5. **Buat Token Admin & File Konfigurasi Aman (Di Luar Docroot):**
   ```bash
   openssl rand -hex 32 | tr -d '\r\n ' > ~/.smk-admin-token
   chmod 600 ~/.smk-admin-token
   ```
   Simpan `/home/foundsho/.ototools-env.php` (`chmod 600`) berisi array PHP `db_host`, `db_name`, `db_user`, `db_pass`, dan `admin_token`, lalu verifikasi:
   ```bash
   /usr/local/bin/ea-php83 -l ~/.ototools-env.php
   ```

### Tahap C: Update / Redeploy Rutin
Setiap kali ada pembaruan kode dari laptop:
1. Di laptop: `npm run lint && npm run build && git add -A && git commit -m "Update" && git push origin main`
2. Di server via SSH:
   ```bash
   ssh foundshodiq "cd ~/ototools && git pull --ff-only origin main && mkdir -p dist/uploads && chmod 775 dist/uploads && /usr/local/bin/ea-php83 -l dist/api.php"
   ```

---

## 5. Verifikasi Produksi & Troubleshooting

### Checklist Verifikasi Cepat
```bash
# 1. Cek halaman utama & SPA deep route (harus 200)
curl -sI https://ototools.foundshodiq.my.id | head -n 5
curl -s -o /dev/null -w "%{http_code}\n" https://ototools.foundshodiq.my.id/alat/kunci-pas

# 2. Cek API bootstrap MySQL (harus ok:true, engine:mysql)
curl -s https://ototools.foundshodiq.my.id/api.php?action=bootstrap | head -c 300

# 3. Cek proteksi tulis tanpa token (harus 401)
curl -s -o /dev/null -w "%{http_code}\n" -X POST https://ototools.foundshodiq.my.id/api.php?action=upsert_config -d '{}'
```

### Troubleshooting Umum
- **Perubahan Guru tidak tersimpan ke SQL (`401`):** Pastikan Guru sudah memasukkan **Token Admin SQL** di `/login` (tab *Akses Admin SQL Guru*) atau di **Studio Guru → Pengaturan Sistem → Token Admin SQL**.
- **Route `/alat/...` mengembalikan `404`:** Pastikan `dist/.htaccess` ada dan `DocumentRoot` subdomain mengarah ke `/home/foundsho/ototools/dist`.
- **Upload gambar gagal:** Periksa permission folder `chmod 775 ~/ototools/dist/uploads`.
- **Backup Database MySQL:**
  ```bash
  ssh foundshodiq "mysqldump -u foundsho_otouser -p foundsho_ototools > ~/backups/ototools-$(date +%F).sql"
  ```
