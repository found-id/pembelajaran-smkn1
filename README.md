# OTOTOOLS — Automotive Tools Learning

Media pembelajaran digital interaktif, standar keselamatan bengkel (K3LH & 5R), Lembar Kerja Peserta Didik (LKPD / Jobsheet), serta evaluasi ujian berbasis komputer (CBT Pre-Test & Post-Test dengan analitik N-Gain) untuk **Program Keahlian Teknik Otomotif SMK**.

- **URL Produksi Live:** [https://ototools.foundshodiq.my.id](https://ototools.foundshodiq.my.id)
- **Repository:** [https://github.com/found-id/pembelajaran-smkn1](https://github.com/found-id/pembelajaran-smkn1)

---

## Fitur Utama

1. **Katalog 31 Peralatan Bengkel & 5 Kategori Kurikulum:** Dilengkapi foto asli, fungsi, prinsip kerja, langkah SOP penggunaan, K3LH, kesalahan umum, perawatan 5R, video demonstrasi YouTube, catatan pribadi, lightbox zoom, dan mini kuis per alat.
2. **Dual-Role UI (Siswa vs Guru/Toolman):**
   - **Siswa:** Navigasi portal 5 tab ringkas (`Katalog`, `K3LH`, `Jobsheet`, `Ujian CBT`, `Rapor`) yang bersih dan responsif di iOS, Android, maupun desktop.
   - **Guru / Admin:** Studio Manajemen Konten **Full CRUD** dengan mode *Fullscreen Split-Screen Live Preview* dan fitur **Auto-Crop Gambar** otomatis.
3. **Sinkronisasi Database SQL Multi-Layer:** Terhubung langsung ke **MySQL Server (`api.php` PDO PHP 8.3)** dengan proteksi `X-Admin-Token` (*fail-closed*), mendukung **PostgreSQL Supabase** opsional, serta fallback offline `localStorage`.

---

## Menjalankan Secara Lokal

```bash
npm install
npm run dev      # Menjalankan server development Vite
npm run lint     # Memeriksa kualitas kode (oxlint src)
npm run build    # Membangun paket produksi ke folder dist/
```

---

## Dokumentasi Lengkap

- **[DEPLOY_AND_ARCHITECTURE_GUIDE.md](./DEPLOY_AND_ARCHITECTURE_GUIDE.md)** — Panduan komprehensif seluruh aturan keamanan, arsitektur sistem, pemetaan direktori lokal & server, kontrak REST API MySQL, 4 metode deployment lengkap, rotasi token, backup SQL, dan troubleshooting.
- **[PROJECT_MEMORY.md](./PROJECT_MEMORY.md)** — Ringkasan status proyek & catatan teknis cepat.
- **[supabase_schema.sql](./supabase_schema.sql)** — Skema alternatif untuk deployment serverless berbasis PostgreSQL Supabase.
