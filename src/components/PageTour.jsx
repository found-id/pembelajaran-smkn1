import { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { X, ChevronLeft, ChevronRight, CircleHelp } from 'lucide-react';

const getStepsForRoute = (pathname, roleCode) => {
  const isStudent = roleCode === 'SISWA';

  if (pathname === '/') {
    if (isStudent) {
      return [
        {
          selector: 'header nav',
          title: '1. Navigasi Utama Portal Siswa',
          desc: 'Gunakan 5 tab utama di atas untuk berpindah antara Katalog Alat, K3LH & Torsi, Jobsheet LKPD, Ujian CBT, dan Rapor Nilai.',
        },
        {
          selector: '.content-area a[href^="/alat/"]',
          title: '2. Kartu Materi Peralatan',
          desc: 'Klik salah satu peralatan untuk mempelajari fungsi, SOP penggunaan, K3LH, video demonstrasi YouTube, dan mengerjakan Mini Kuis.',
        },
        {
          selector: '.user-pill',
          title: '3. Profil, Mode Gelap & Ganti Peran',
          desc: 'Klik ikon profil di pojok kanan atas untuk mengubah identitas (Nama/Kelas/NIS), mengaktifkan Mode Gelap, atau mengganti tema warna.',
        },
      ];
    }
    return [
      {
        selector: '.dash-toolbar',
        title: '1. Pusat Kendali & Presentasi PPT',
        desc: 'Dari sini Anda dapat langsung membuka Mode Presentasi PPT untuk layar LCD kelas atau masuk ke Studio Manajemen Konten.',
      },
      {
        selector: '.kpi-strip',
        title: '2. Ringkasan Statistik Kurikulum',
        desc: 'Pantau jumlah modul alat, capaian materi, rata-rata skor evaluasi, dan progres Jobsheet LKPD.',
      },
      {
        selector: '.sidebar-nav',
        title: '3. Menu Navigasi Lengkap',
        desc: 'Gunakan sidebar di kiri untuk membuka Katalog, Kategori, K3LH, LKPD, Ujian CBT, serta Studio Guru.',
      },
    ];
  }

  if (pathname.startsWith('/alat/')) {
    return [
      {
        selector: '.dash-toolbar',
        title: '1. Aksi Cepat Materi Alat',
        desc: 'Simpan alat ke Bookmark, cetak lembar materi, atau klik Presentasi PPT untuk menayangkan slide infografis + kuis alat ini di kelas.',
      },
      {
        selector: '#sop',
        title: '2. Standar Operasional Prosedur (SOP)',
        desc: 'Ikuti urutan langkah penggunaan alat yang benar sesuai standar keselamatan bengkel.',
      },
      {
        selector: '#video',
        title: '3. Video Demonstrasi Bengkel',
        desc: 'Putar video demonstrasi langsung di halaman ini atau klik Buka di YouTube jika jaringan sekolah membatasi embed.',
      },
      {
        selector: '#kuis',
        title: '4. Mini Kuis Evaluasi',
        desc: 'Kerjakan soal evaluasi di bagian bawah untuk mengukur pemahaman materi alat ini.',
      },
    ];
  }

  if (pathname === '/k3lh') {
    return [
      {
        selector: '#kalkulator',
        title: '1. Kalkulator Torsi & Tekanan',
        desc: 'Masukkan nilai torsi (Nm) atau tekanan (Bar) untuk mengonversi satuan secara instan saat praktik bengkel.',
      },
      {
        selector: '.dash-toolbar',
        title: '2. Presentasi Briefing K3LH',
        desc: 'Klik Presentasi Briefing K3LH untuk menayangkan slide APD, Budaya 5R, dan Tanggap Darurat sebelum praktikum dimulai.',
      },
    ];
  }

  if (pathname === '/jobsheet') {
    return [
      {
        selector: '.dash-toolbar',
        title: '1. Lembar Kerja Praktikum (LKPD)',
        desc: 'Pilih modul LKPD di sebelah kiri, centang langkah kerja yang sudah diselesaikan, lalu cetak laporan resmi.',
      },
    ];
  }

  if (pathname === '/pre-test' || pathname === '/post-test') {
    return [
      {
        selector: '.panel',
        title: '1. Ujian CBT Terpantau Realtime',
        desc: 'Kerjakan soal sesuai waktu yang tersedia. Progres dan nilai akhir Anda otomatis tercatat ke database untuk dievaluasi Guru.',
      },
    ];
  }

  if (pathname === '/admin') {
    return [
      {
        selector: '.dash-toolbar',
        title: '1. Studio Manajemen Guru (Full CRUD)',
        desc: 'Kelola seluruh peralatan, auto-crop gambar, kategori, LKPD, K3LH, Bank Soal CBT, hingga pantau Nilai Siswa secara realtime.',
      },
    ];
  }

  return [
    {
      selector: '.user-pill',
      title: 'Panduan Navigasi OTOTOOLS',
      desc: 'Gunakan ikon Cari di atas (Ctrl+K) untuk menemukan alat dengan cepat, atau klik ikon Profil untuk mengatur identitas & tampilan.',
    },
  ];
};

const PageTour = ({ open, onClose, roleCode }) => {
  const location = useLocation();
  const [stepIdx, setStepIdx] = useState(0);
  const [rect, setRect] = useState(null);

  const steps = getStepsForRoute(location.pathname, roleCode);
  const safeIdx = Math.min(stepIdx, Math.max(0, steps.length - 1));
  const currentStep = steps[safeIdx];

  const updateSpotlight = useCallback(() => {
    if (!open || !currentStep) return;
    const el = document.querySelector(currentStep.selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
      const r = el.getBoundingClientRect();
      setRect({
        top: Math.max(6, r.top - 6),
        left: Math.max(6, r.left - 6),
        width: Math.min(window.innerWidth - 12, r.width + 12),
        height: Math.min(window.innerHeight - 12, r.height + 12),
      });
    } else {
      setRect(null);
    }
  }, [open, currentStep]);

  useEffect(() => {
    setStepIdx(0);
  }, [location.pathname, open]);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(updateSpotlight, 80);
    window.addEventListener('resize', updateSpotlight);
    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', updateSpotlight);
    };
  }, [open, safeIdx, updateSpotlight]);

  if (!open || !currentStep) return null;

  const cardTop = rect
    ? rect.top + rect.height + 14 + 210 < window.innerHeight
      ? rect.top + rect.height + 14
      : Math.max(70, rect.top - 210)
    : '50%';

  const cardLeft = rect
    ? Math.min(Math.max(14, rect.left), Math.max(14, window.innerWidth - 360))
    : '50%';

  return (
    <div
      className="fixed inset-0 z-[140]"
      style={{ background: 'rgba(15, 23, 42, 0.52)' }}
      onClick={onClose}
    >
      {rect && (
        <div
          className="fixed rounded-[14px] pointer-events-none transition-all duration-200"
          style={{
            top: rect.top,
            left: rect.left,
            width: rect.width,
            height: rect.height,
            boxShadow: '0 0 0 9999px rgba(15, 23, 42, 0.52), 0 0 0 2px var(--accent)',
          }}
        />
      )}

      <div
        className="fixed w-[340px] max-w-[calc(100vw-28px)] rounded-[16px] border p-5 shadow-2xl"
        style={{
          background: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          top: cardTop,
          left: cardLeft,
          transform: rect ? 'none' : 'translate(-50%, -50%)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className="badge badge-accent tabular">
            <CircleHelp size={12} /> Panduan {safeIdx + 1} dari {steps.length}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="icon-ghost-btn !w-7 !h-7"
            aria-label="Tutup panduan"
          >
            <X size={15} />
          </button>
        </div>

        <h4 className="text-[15px] font-extrabold mb-1.5 m-0" style={{ color: 'var(--text-main)' }}>
          {currentStep.title}
        </h4>
        <p className="text-[13px] leading-relaxed mb-4 m-0" style={{ color: 'var(--text-secondary)' }}>
          {currentStep.desc}
        </p>

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onClose}
            className="text-[12px] font-semibold bg-transparent border-none cursor-pointer"
            style={{ color: 'var(--text-muted)' }}
          >
            Lewati
          </button>
          <div className="flex items-center gap-1.5">
            {safeIdx > 0 && (
              <button
                type="button"
                onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                className="btn btn-sm"
              >
                <ChevronLeft size={14} /> Kembali
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                if (safeIdx >= steps.length - 1) onClose();
                else setStepIdx((i) => i + 1);
              }}
              className="btn btn-primary btn-sm"
            >
              {safeIdx >= steps.length - 1 ? 'Selesai' : 'Lanjut'}
              {safeIdx < steps.length - 1 && <ChevronRight size={14} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageTour;
