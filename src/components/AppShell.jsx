import { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Wrench, ShieldCheck, ClipboardCheck,
  Settings2, Search, ChevronDown, Menu, X, Sun, Moon, Monitor,
  Maximize, Minimize, User, CircleHelp, LogIn, CheckCircle2,
  AlertTriangle, Info, ArrowRight, Bookmark, LayoutGrid, FileCheck2,
  BarChart3, Zap, Ruler, Settings, Cpu, Layers
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import ToolImage from './ToolImage';
import PresentationDeck from './PresentationDeck';
import PageTour from './PageTour';

const ICON_MAP = {
  Wrench,
  Zap,
  Ruler,
  Settings,
  Cpu,
  Layers,
  ShieldCheck,
};

const PAGE_GUIDES = {
  '/': {
    title: 'Panduan Halaman Utama',
    steps: [
      'Pada Mode Siswa, telusuri materi melalui 5 Tab Utama di bagian atas dan Sub-Tab kategori di bawahnya.',
      'Pada Mode Guru/Instruktur, pantau KPI pembelajaran, peta kategori, dan akses langsung Studio Manajemen Konten.',
      'Tekan pintasan keyboard Ctrl + K kapan saja untuk mencari peralatan, LKPD, atau kalkulator torsi.',
      'Gunakan menu Profil di kanan atas untuk mengganti peran (Siswa / Guru / Toolman), tema warna, dan mode gelap.',
    ],
  },
  '/admin': {
    title: 'Panduan Studio Manajemen Guru (CMS)',
    steps: [
      'Kelola seluruh konten dari 6 tab: Peralatan, Kategori, Jobsheet LKPD, K3LH & Torsi, Bank Soal CBT, dan Pengaturan Sistem.',
      'Klik ikon Fullscreen di pojok kanan atas panel editor untuk membuka tampilan Studio Layar Penuh dengan Live Preview.',
      'Pada tab Gambar Alat, aktifkan Auto-Crop Ruang Kosong untuk memotong tepi putih foto secara otomatis atau atur skala & posisi manual.',
      'Gunakan tombol Ekspor Backup JSON untuk menyimpan seluruh perubahan ke file cadangan.',
    ],
  },
  default: {
    title: 'Panduan Penggunaan Sistem',
    steps: [
      'Pilih kategori atau cari peralatan menggunakan tombol Cari (Ctrl+K) di bagian atas layar.',
      'Pelajari fungsi, prinsip kerja, SOP keselamatan, tonton video demonstrasi, lalu kerjakan Mini Kuis di bawah materi.',
      'Ikuti Pre-Test di awal dan Post-Test di akhir pembelajaran untuk melihat peningkatan nilai N-Gain pada Rapor.',
    ],
  },
};

const AppShell = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    theme, setTheme,
    darkMode, toggleDarkMode,
    sidebarCollapsed, toggleSidebarCollapsed,
    presentationMode, togglePresentationMode,
    searchOpen, setSearchOpen,
    appSettings,
    userProfile, updateUserProfile, switchDemoProfile,
    allCategories, allTools, allJobsheets,
    bookmarks, viewedPercentage,
    searchQuery, searchResults, handleSearch,
    toasts, dismissToast, confirmState,
  } = useApp();

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [sidebarSearch, setSidebarSearch] = useState('');
  const [openGroups, setOpenGroups] = useState({
    materi: true,
    praktikum: true,
    evaluasi: true,
    guru: true,
  });
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [guideModalOpen, setGuideModalOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [profileForm, setProfileForm] = useState(userProfile);

  const profileWrapRef = useRef(null);
  const cmdInputRef = useRef(null);

  useEffect(() => {
    setProfileForm(userProfile);
  }, [userProfile]);

  useEffect(() => {
    setMobileSidebarOpen(false);
    setProfileMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search, setSearchOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setProfileMenuOpen(false);
        setProfileModalOpen(false);
        setGuideModalOpen(false);
        if (presentationMode) {
          togglePresentationMode();
        }
      }
    };

    const onClickOutside = (e) => {
      if (profileWrapRef.current && !profileWrapRef.current.contains(e.target)) {
        setProfileMenuOpen(false);
      }
    };

    const onFullscreenChange = () => setIsFullscreen(!!document.fullscreenElement);

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
    };
  }, [presentationMode, togglePresentationMode, setSearchOpen]);

  useEffect(() => {
    if (searchOpen && cmdInputRef.current) {
      const t = setTimeout(() => cmdInputRef.current?.focus(), 40);
      return () => clearTimeout(t);
    }
  }, [searchOpen]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const toggleGroup = (key) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Role-Tailored Dynamic Sidebar Menu Tree (Zero Redundancy)
  const menuGroups = useMemo(() => {
    const catItems = allCategories.map((c) => ({
      key: `/kategori/${c.slug}`,
      label: c.name,
      count: allTools.filter((t) => t.category === c.id || t.category === c.slug).length,
    }));

    if (userProfile.roleCode === 'TOOLMAN / K3') {
      return [
        {
          id: 'praktikum',
          label: 'Operasional K3LH & Praktikum',
          icon: ShieldCheck,
          items: [
            { key: '/k3lh', label: 'K3LH, 5R & Kalkulator Torsi' },
            { key: '/jobsheet', label: 'Checklist Jobsheet / LKPD', count: allJobsheets.length },
          ],
        },
        {
          id: 'materi',
          label: 'Inventaris Peralatan Bengkel',
          icon: Wrench,
          items: [
            { key: '/katalog', label: 'Master Inventaris Alat', count: allTools.length },
            ...catItems,
          ],
        },
        {
          id: 'guru',
          label: 'Pengelolaan Bengkel',
          icon: Settings2,
          items: [
            { key: '/admin', label: 'Studio Inventaris & K3LH' },
            { key: '/bookmark', label: 'Alat Ditandai', count: bookmarks.length },
          ],
        },
      ];
    }

    return [
      {
        id: 'materi',
        label: 'Modul Peralatan Bengkel',
        icon: Wrench,
        items: [
          { key: '/katalog', label: 'Master Katalog Alat', count: allTools.length },
          ...catItems,
        ],
      },
      {
        id: 'praktikum',
        label: 'Praktikum & K3LH',
        icon: ShieldCheck,
        items: [
          { key: '/k3lh', label: 'K3LH & Kalkulator Torsi' },
          { key: '/jobsheet', label: 'Jobsheet / LKPD Praktik', count: allJobsheets.length },
        ],
      },
      {
        id: 'evaluasi',
        label: 'Evaluasi & Rapor CBT',
        icon: ClipboardCheck,
        items: [
          { key: '/pre-test', label: `Pre-Test (${appSettings.preTestCount} Soal)` },
          { key: '/post-test', label: `Post-Test (${appSettings.postTestCount} Soal)` },
          { key: '/progres', label: 'Rapor & Analitik N-Gain' },
        ],
      },
      {
        id: 'guru',
        label: 'Studio Manajemen Guru',
        icon: Settings2,
        items: [
          { key: '/admin', label: 'Studio Guru (CRUD Semua)' },
          { key: '/bookmark', label: 'Koleksi Bookmark', count: bookmarks.length },
        ],
      },
    ];
  }, [allCategories, allTools, allJobsheets.length, bookmarks.length, appSettings.preTestCount, appSettings.postTestCount, userProfile.roleCode]);

  const filteredMenuGroups = useMemo(() => {
    const q = sidebarSearch.trim().toLowerCase();
    if (!q) return menuGroups;
    return menuGroups
      .map((grp) => ({
        ...grp,
        items: grp.items.filter(
          (it) => it.label.toLowerCase().includes(q) || grp.label.toLowerCase().includes(q)
        ),
      }))
      .filter((grp) => grp.items.length > 0);
  }, [menuGroups, sidebarSearch]);

  const pageMeta = useMemo(() => {
    const p = location.pathname;
    if (p === '/') {
      return {
        title: 'Executive Learning Dashboard',
        subtitle: appSettings.schoolName,
      };
    }
    if (p === '/katalog') {
      return {
        title: 'Master Katalog Peralatan Otomotif',
        subtitle: `${allTools.length} Modul Alat dalam ${allCategories.length} Kategori Kurikulum`,
      };
    }
    if (p.startsWith('/kategori/')) {
      const slug = p.replace('/kategori/', '');
      const cat = allCategories.find((c) => c.slug === slug || c.id === slug);
      return {
        title: cat ? `Modul ${cat.name}` : 'Modul Kategori Alat',
        subtitle: cat?.description || 'Spesifikasi fungsi, SOP penggunaan, dan K3LH',
      };
    }
    if (p.startsWith('/alat/')) {
      const toolId = p.replace('/alat/', '');
      const t = allTools.find((x) => x.id === toolId);
      const cat = t ? allCategories.find((c) => c.id === t.category || c.slug === t.category) : null;
      return {
        title: t ? t.name : 'Detail Materi Alat',
        subtitle: t ? `${cat?.name || t.category} • Modul Interaktif & Evaluasi` : 'Materi Alat Otomotif',
      };
    }
    if (p === '/k3lh') {
      return {
        title: 'Standar K3LH, Budaya 5R & Kalkulator Bengkel',
        subtitle: 'Keselamatan Kerja Bengkel Otomotif & Konversi Momen Torsi',
      };
    }
    if (p === '/jobsheet') {
      return {
        title: 'Lembar Kerja Peserta Didik (LKPD / Jobsheet)',
        subtitle: `${allJobsheets.length} Modul Praktikum Terstruktur & Siap Cetak`,
      };
    }
    if (p === '/pre-test') {
      return {
        title: 'Pre-Test Diagnostik Awal (CBT)',
        subtitle: `${appSettings.preTestCount} Soal Acak • Durasi ${appSettings.preTestMinutes} Menit`,
      };
    }
    if (p === '/post-test') {
      return {
        title: 'Post-Test Evaluasi Kompetensi (CBT)',
        subtitle: `${appSettings.postTestCount} Soal Acak • Batas Tuntas KKM ≥ ${appSettings.kkm}`,
      };
    }
    if (p === '/progres') {
      return {
        title: 'Rapor Capaian & Analitik Kompetensi',
        subtitle: `${userProfile.name} (${userProfile.kelas}) • Analisis N-Gain & Progres`,
      };
    }
    if (p === '/bookmark') {
      return {
        title: 'Koleksi Materi Tersimpan (Bookmark)',
        subtitle: `${bookmarks.length} Peralatan Pilihan Tersimpan`,
      };
    }
    if (p === '/admin') {
      return {
        title: 'Studio Manajemen Konten Guru (Full CRUD)',
        subtitle: 'Kelola Alat, Auto-Crop Gambar, Kategori, LKPD, K3LH, & Bank Soal CBT',
      };
    }
    return {
      title: appSettings.appName,
      subtitle: appSettings.appSubtitle,
    };
  }, [location.pathname, appSettings, allTools, allCategories, allJobsheets.length, userProfile, bookmarks.length]);

  const activeGuide = PAGE_GUIDES[location.pathname] || PAGE_GUIDES.default;

  const isRouteActive = (targetKey) => {
    if (targetKey === '/') return location.pathname === '/';
    return location.pathname === targetKey || location.pathname.startsWith(`${targetKey}/`);
  };

  const handleSidebarToggle = () => {
    if (window.innerWidth <= 900) {
      setMobileSidebarOpen((prev) => !prev);
    } else {
      toggleSidebarCollapsed();
    }
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!profileForm.name.trim()) return;
    updateUserProfile(profileForm);
    setProfileModalOpen(false);
  };

  // Unified Profile Dropdown Content (works identically in Student & Guru views!)
  const renderProfileDropdown = () => {
    if (!profileMenuOpen) return null;
    return (
      <div className="profile-menu">
        <div className="profile-menu-head">
          <strong className="block text-[13px] font-bold" style={{ color: 'var(--text-main)' }}>
            {userProfile.name}
          </strong>
          <span className="block text-[11.5px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
            {userProfile.kelas} • {userProfile.nisNip}
          </span>
          <span className="block text-[11px] font-bold mt-1" style={{ color: 'var(--accent-hover)' }}>
            {userProfile.role}
          </span>
        </div>

        <button
          type="button"
          className="profile-menu-item"
          onClick={() => {
            setProfileMenuOpen(false);
            setProfileModalOpen(true);
          }}
        >
          <User size={15} style={{ color: 'var(--accent)' }} />
          <span>Edit Identitas Siswa / Guru</span>
        </button>

        <button
          type="button"
          className="profile-menu-item"
          onClick={() => {
            setProfileMenuOpen(false);
            setTourOpen(true);
          }}
        >
          <CircleHelp size={15} style={{ color: 'var(--accent)' }} />
          <span>Panduan Interaktif Halaman Ini</span>
        </button>

        {userProfile.roleCode !== 'SISWA' && (
          <Link
            to="/admin"
            className="profile-menu-item"
            onClick={() => setProfileMenuOpen(false)}
          >
            <Settings2 size={15} style={{ color: 'var(--accent)' }} />
            <span>Buka Studio Guru (CRUD)</span>
          </Link>
        )}

        <div className="my-1.5 h-px" style={{ background: 'var(--border-light)' }} />

        <button
          type="button"
          className="profile-menu-item justify-between"
          onClick={toggleDarkMode}
        >
          <span className="flex items-center gap-2.5">
            {darkMode ? (
              <Sun size={15} style={{ color: 'var(--accent)' }} />
            ) : (
              <Moon size={15} style={{ color: 'var(--accent)' }} />
            )}
            <span>{darkMode ? 'Mode Terang' : 'Mode Gelap'}</span>
          </span>
          <span className="badge badge-neutral">{darkMode ? 'DARK' : 'LIGHT'}</span>
        </button>

        <div className="flex items-center justify-between px-3 py-2">
          <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
            Tema Warna
          </span>
          <div className="flex items-center gap-2">
            {[
              { id: 'blue', bg: '#2563eb', label: 'SMK Academic Blue' },
              { id: 'orange', bg: '#f97316', label: 'Workshop Safety Orange' },
              { id: 'purple', bg: '#7c3aed', label: 'Executive Violet' },
              { id: 'bw', bg: '#0f172a', label: 'Technical Slate' },
            ].map((sw) => (
              <button
                key={sw.id}
                type="button"
                onClick={() => setTheme(sw.id)}
                className={`theme-dot-btn ${theme === sw.id ? 'active' : ''}`}
                style={{ background: sw.bg }}
                title={sw.label}
              />
            ))}
          </div>
        </div>

        <div className="px-3 py-1.5">
          <div className="text-[10.5px] font-bold uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-light)' }}>
            Pindah Mode Peran Cepat
          </div>
          <div className="grid grid-cols-3 gap-1">
            <button
              type="button"
              onClick={() => { switchDemoProfile('siswa'); setProfileMenuOpen(false); }}
              className={`btn btn-sm !px-2 text-[11px] ${userProfile.roleCode === 'SISWA' ? 'btn-primary' : ''}`}
            >
              Siswa
            </button>
            <button
              type="button"
              onClick={() => { switchDemoProfile('guru'); setProfileMenuOpen(false); }}
              className={`btn btn-sm !px-2 text-[11px] ${userProfile.roleCode === 'GURU / ADMIN' ? 'btn-primary' : ''}`}
            >
              Guru
            </button>
            <button
              type="button"
              onClick={() => { switchDemoProfile('toolman'); setProfileMenuOpen(false); }}
              className={`btn btn-sm !px-2 text-[11px] ${userProfile.roleCode === 'TOOLMAN / K3' ? 'btn-primary' : ''}`}
            >
              Toolman
            </button>
          </div>
        </div>

        <div className="my-1.5 h-px" style={{ background: 'var(--border-light)' }} />

        <Link
          to="/login"
          className="profile-menu-item"
          onClick={() => setProfileMenuOpen(false)}
        >
          <LogIn size={15} style={{ color: 'var(--accent)' }} />
          <span>Gerbang Login &amp; Akun</span>
        </Link>
      </div>
    );
  };

  // Dedicated standalone Login Gate view
  if (location.pathname === '/login') {
    return (
      <>
        {children}
        <ToastStack toasts={toasts} onDismiss={dismissToast} />
      </>
    );
  }

  const isStudentView = userProfile.roleCode === 'SISWA';
  const p = location.pathname;
  const isCatalogGroup = p === '/' || p === '/katalog' || p.startsWith('/kategori/') || p.startsWith('/alat/');
  const isExamGroup = p === '/pre-test' || p === '/post-test';

  const studentMainTabs = [
    { label: 'Katalog', to: '/', icon: LayoutGrid, active: isCatalogGroup },
    { label: 'K3LH', to: '/k3lh', icon: ShieldCheck, active: p === '/k3lh' },
    { label: 'Jobsheet', to: '/jobsheet', icon: ClipboardCheck, active: p === '/jobsheet' },
    { label: 'Ujian CBT', to: '/pre-test', icon: FileCheck2, active: isExamGroup },
    { label: 'Rapor', to: '/progres', icon: BarChart3, active: p === '/progres' },
  ];

  return (
    <>
      {isStudentView ? (
        /* ==================== STUDENT NEWS-PORTAL LAYOUT ==================== */
        <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-canvas)' }}>
          <header
            className="no-print sticky top-0 z-40 border-b backdrop-blur-md"
            style={{ background: 'var(--bg-topbar)', borderColor: 'var(--border-subtle)' }}
          >
            {/* Top Bar: Logo + 5 Main Tabs + Search/Actions */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
              <div className="flex items-center gap-5 min-w-0">
                <Link to="/" className="flex items-center gap-2 no-underline shrink-0">
                  <div className="w-8 h-8 rounded-[9px] overflow-hidden shrink-0 flex items-center justify-center bg-white border" style={{ borderColor: 'var(--border-subtle)' }}>
                    <img src="/logo.png" alt={appSettings.appName} className="w-full h-full object-contain" />
                  </div>
                  <div className="leading-tight">
                    <strong className="block text-[14.5px] font-extrabold tracking-tight" style={{ color: 'var(--text-main)' }}>
                      {appSettings.appName}
                    </strong>
                    <span className="hidden xl:block text-[9.5px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-light)' }}>
                      Portal Siswa SMK
                    </span>
                  </div>
                </Link>

                {/* Desktop 5 Main Tabs with Icons */}
                <nav className="hidden md:flex items-center gap-1">
                  {studentMainTabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <Link
                        key={tab.to}
                        to={tab.to}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] text-[12.5px] font-bold no-underline transition-all"
                        style={{
                          background: tab.active ? 'var(--accent-light)' : 'transparent',
                          color: tab.active ? 'var(--accent-hover)' : 'var(--text-secondary)',
                          boxShadow: tab.active ? 'inset 0 0 0 1px var(--accent-border)' : 'none',
                        }}
                      >
                        <Icon size={14} />
                        <span>{tab.label}</span>
                      </Link>
                    );
                  })}
                </nav>
              </div>

              {/* Right Actions */}
              <div className="flex items-center gap-1.5 relative" ref={profileWrapRef}>
                <button
                  type="button"
                  className="icon-ghost-btn"
                  onClick={() => setSearchOpen(true)}
                  title="Pencarian Cepat (Ctrl+K)"
                  aria-label="Cari alat"
                >
                  <Search size={17} />
                </button>

                <Link
                  to="/bookmark"
                  className="icon-ghost-btn relative"
                  title="Koleksi Bookmark"
                  aria-label="Koleksi Bookmark"
                >
                  <Bookmark size={17} />
                  {bookmarks.length > 0 && (
                    <span
                      className="absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full text-[9px] font-bold flex items-center justify-center text-white tabular"
                      style={{ background: 'var(--accent)' }}
                    >
                      {bookmarks.length}
                    </span>
                  )}
                </Link>

                <button
                  type="button"
                  className="icon-ghost-btn"
                  onClick={() => setTourOpen(true)}
                  title="Panduan Interaktif Halaman Ini"
                  aria-label="Panduan halaman"
                >
                  <CircleHelp size={17} />
                </button>

                <button
                  type="button"
                  className="icon-ghost-btn hidden sm:inline-flex"
                  onClick={toggleDarkMode}
                  title={darkMode ? 'Mode Terang' : 'Mode Gelap'}
                  aria-label="Toggle mode gelap"
                >
                  {darkMode ? <Sun size={17} /> : <Moon size={17} />}
                </button>

                <button
                  type="button"
                  className="user-pill"
                  onClick={() => setProfileMenuOpen((prev) => !prev)}
                >
                  <div className="user-avatar">
                    {(userProfile.name || 'S').charAt(0).toUpperCase()}
                  </div>
                  <div className="user-meta">
                    <strong>{userProfile.name}</strong>
                    <span>{userProfile.kelas}</span>
                  </div>
                  <ChevronDown size={12} className="hidden md:block" style={{ color: 'var(--text-muted)' }} />
                </button>

                {renderProfileDropdown()}
              </div>
            </div>

            {/* Mobile Main Tabs */}
            <div
              className="md:hidden border-t overflow-x-auto no-scrollbar"
              style={{ borderColor: 'var(--border-light)', background: 'var(--bg-surface)' }}
            >
              <div className="px-3 flex items-center gap-1.5 h-11 whitespace-nowrap">
                {studentMainTabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <Link
                      key={tab.to}
                      to={tab.to}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[7px] text-[12px] font-bold no-underline"
                      style={{
                        background: tab.active ? 'var(--accent-light)' : 'transparent',
                        color: tab.active ? 'var(--accent-hover)' : 'var(--text-secondary)',
                      }}
                    >
                      <Icon size={13} />
                      <span>{tab.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Contextual Sub-Tabs (Zero Redundancy) */}
            {isCatalogGroup && (
              <div
                className="border-t overflow-x-auto no-scrollbar"
                style={{ borderColor: 'var(--border-light)', background: 'var(--bg-subtle)' }}
              >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3 h-10 whitespace-nowrap">
                  <div className="flex items-center gap-1">
                    <Link
                      to="/"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[7px] text-[12px] font-semibold no-underline transition-all"
                      style={{
                        background: p === '/' ? 'var(--bg-surface)' : 'transparent',
                        color: p === '/' ? 'var(--accent-hover)' : 'var(--text-muted)',
                        boxShadow: p === '/' ? 'var(--shadow-xs)' : 'none',
                      }}
                    >
                      <LayoutGrid size={12} />
                      <span>Semua ({allTools.length})</span>
                    </Link>
                    {allCategories.map((cat) => {
                      const CatIcon = ICON_MAP[cat.icon] || Wrench;
                      const active = p === `/kategori/${cat.slug}`;
                      const cnt = allTools.filter((t) => t.category === cat.id || t.category === cat.slug).length;
                      return (
                        <Link
                          key={cat.id}
                          to={`/kategori/${cat.slug}`}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[7px] text-[12px] font-semibold no-underline transition-all"
                          style={{
                            background: active ? 'var(--bg-surface)' : 'transparent',
                            color: active ? 'var(--accent-hover)' : 'var(--text-muted)',
                            boxShadow: active ? 'var(--shadow-xs)' : 'none',
                          }}
                        >
                          <CatIcon size={12} />
                          <span>{cat.name}</span>
                          <span className="text-[10.5px] opacity-70 tabular">({cnt})</span>
                        </Link>
                      );
                    })}
                  </div>

                  <Link
                    to="/katalog"
                    className="hidden lg:inline-flex items-center gap-1 text-[11.5px] font-bold no-underline px-2 py-1 rounded-[6px]"
                    style={{
                      background: p === '/katalog' ? 'var(--bg-surface)' : 'transparent',
                      color: p === '/katalog' ? 'var(--accent-hover)' : 'var(--text-muted)',
                    }}
                  >
                    <span>Tabel &amp; Filter Katalog</span>
                    <ArrowRight size={11} />
                  </Link>
                </div>
              </div>
            )}

            {isExamGroup && (
              <div
                className="border-t overflow-x-auto"
                style={{ borderColor: 'var(--border-light)', background: 'var(--bg-subtle)' }}
              >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-1.5 h-10 whitespace-nowrap">
                  <Link
                    to="/pre-test"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[7px] text-[12px] font-semibold no-underline"
                    style={{
                      background: p === '/pre-test' ? 'var(--bg-surface)' : 'transparent',
                      color: p === '/pre-test' ? 'var(--accent-hover)' : 'var(--text-muted)',
                      boxShadow: p === '/pre-test' ? 'var(--shadow-xs)' : 'none',
                    }}
                  >
                    <FileCheck2 size={12} />
                    <span>Pre-Test Diagnostik ({appSettings.preTestCount} Soal)</span>
                  </Link>
                  <Link
                    to="/post-test"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[7px] text-[12px] font-semibold no-underline"
                    style={{
                      background: p === '/post-test' ? 'var(--bg-surface)' : 'transparent',
                      color: p === '/post-test' ? 'var(--accent-hover)' : 'var(--text-muted)',
                      boxShadow: p === '/post-test' ? 'var(--shadow-xs)' : 'none',
                    }}
                  >
                    <FileCheck2 size={12} />
                    <span>Post-Test Kompetensi ({appSettings.postTestCount} Soal)</span>
                  </Link>
                </div>
              </div>
            )}
          </header>

          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-5">
            {children}
          </main>
        </div>
      ) : (
        /* ==================== GURU / TOOLMAN CONTROL CENTER LAYOUT ==================== */
        <div className={`app-shell ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
          <aside className={`sidebar ${mobileSidebarOpen ? 'mobile-open' : ''}`}>
            <Link to="/" className="sidebar-header">
              <div className="w-9 h-9 rounded-[10px] overflow-hidden shrink-0 flex items-center justify-center bg-white border" style={{ borderColor: 'var(--border-subtle)' }}>
                <img src="/logo.png" alt={appSettings.appName} className="w-full h-full object-contain" />
              </div>
              <div className="sidebar-title">
                <strong>{appSettings.appName}</strong>
                <span>{appSettings.appSubtitle}</span>
              </div>
            </Link>

            <div className="sidebar-filter">
              <Search size={13} className="sidebar-filter-icon" />
              <input
                type="text"
                value={sidebarSearch}
                onChange={(e) => setSidebarSearch(e.target.value)}
                placeholder="Cari modul menu..."
              />
            </div>

            <nav className="sidebar-nav">
              <Link
                to="/"
                className={`nav-item-top ${isRouteActive('/') ? 'active' : ''}`}
              >
                <LayoutDashboard size={16} className="nav-icon" />
                <span>Dashboard Utama</span>
              </Link>

              {filteredMenuGroups.map((grp) => {
                const Icon = grp.icon;
                const isOpen = sidebarSearch.trim() ? true : !!openGroups[grp.id];
                return (
                  <div key={grp.id} className={`nav-group ${isOpen ? 'open' : ''}`}>
                    <button
                      type="button"
                      className="nav-group-btn"
                      onClick={() => toggleGroup(grp.id)}
                    >
                      <span className="left">
                        <Icon size={15} className="nav-icon" />
                        <span>{grp.label}</span>
                      </span>
                      <ChevronDown size={13} className="chev" />
                    </button>
                    <div className="nav-sublist-wrap">
                      <div className="nav-sublist">
                        {grp.items.map((item) => (
                          <Link
                            key={item.key}
                            to={item.key}
                            className={`nav-subitem ${isRouteActive(item.key) ? 'active' : ''}`}
                          >
                            <span className="truncate">{item.label}</span>
                            {item.count !== undefined && (
                              <span className="nav-count-pill">{item.count}</span>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </nav>

            <div className="sidebar-footer">
              <span className="flex items-center">
                <i className="db-status-dot" />
                Mode Guru Aktif
              </span>
              <span className="tabular">{viewedPercentage}%</span>
            </div>
          </aside>

          {mobileSidebarOpen && (
            <div
              className="sidebar-backdrop"
              onClick={() => setMobileSidebarOpen(false)}
            />
          )}

          <div className="main-wrapper">
            <header className="topbar">
              <div className="topbar-left">
                <button
                  type="button"
                  className="btn btn-icon"
                  onClick={handleSidebarToggle}
                  title="Buka / Sembunyikan Sidebar"
                >
                  <Menu size={16} />
                </button>
                <div className="page-breadcrumb">
                  <strong>{pageMeta.title}</strong>
                  <span>{pageMeta.subtitle}</span>
                </div>
              </div>

              <div className="topbar-right" ref={profileWrapRef}>
                <button
                  type="button"
                  className="icon-ghost-btn"
                  onClick={() => setSearchOpen(true)}
                  title="Pencarian Cepat (Ctrl+K)"
                  aria-label="Cari alat"
                >
                  <Search size={17} />
                </button>

                <button
                  type="button"
                  className="btn btn-sm hidden sm:inline-flex"
                  onClick={togglePresentationMode}
                  title="Buka Slide Presentasi Infografis PPT"
                >
                  <Monitor size={14} style={{ color: 'var(--accent)' }} />
                  <span>Presentasi PPT</span>
                </button>

                <button
                  type="button"
                  className="icon-ghost-btn"
                  onClick={() => setTourOpen(true)}
                  title="Panduan Interaktif Halaman Ini"
                  aria-label="Panduan halaman"
                >
                  <CircleHelp size={17} />
                </button>

                <button
                  type="button"
                  className="icon-ghost-btn hidden md:inline-flex"
                  onClick={toggleDarkMode}
                  title={darkMode ? 'Mode Terang' : 'Mode Gelap'}
                  aria-label="Toggle mode gelap"
                >
                  {darkMode ? <Sun size={17} /> : <Moon size={17} />}
                </button>

                <button
                  type="button"
                  className="icon-ghost-btn hidden lg:inline-flex"
                  onClick={toggleFullscreen}
                  title={isFullscreen ? 'Keluar Layar Penuh' : 'Layar Penuh'}
                  aria-label="Layar penuh"
                >
                  {isFullscreen ? <Minimize size={16} /> : <Maximize size={16} />}
                </button>

                <button
                  type="button"
                  className="user-pill"
                  onClick={() => setProfileMenuOpen((prev) => !prev)}
                >
                  <div className="user-avatar">
                    {(userProfile.name || 'G').charAt(0).toUpperCase()}
                  </div>
                  <div className="user-meta">
                    <strong>{userProfile.name}</strong>
                    <span>{userProfile.roleCode}</span>
                  </div>
                  <ChevronDown size={12} className="hidden md:block" style={{ color: 'var(--text-muted)' }} />
                </button>

                {renderProfileDropdown()}
              </div>
            </header>

            <main className="content-area">
              {children}
            </main>
          </div>
        </div>
      )}

      {/* ==================== UNIFIED MODALS & OVERLAYS (ALL ROLES!) ==================== */}

      {/* Interactive PPT Infographic Presentation Deck */}
      <PresentationDeck />

      {/* Interactive Per-Page Spotlight Hint Tour */}
      <PageTour
        open={tourOpen}
        onClose={() => setTourOpen(false)}
        roleCode={userProfile.roleCode}
      />

      {/* Command Search Palette (Ctrl+K) */}
      {searchOpen && (
        <div
          className="modal-backdrop"
          onClick={(e) => e.target === e.currentTarget && setSearchOpen(false)}
        >
          <div
            className="w-full max-w-[600px] rounded-[16px] overflow-hidden border shadow-xl"
            style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <div
              className="flex items-center gap-3 px-4 py-3.5 border-b"
              style={{ borderColor: 'var(--border-light)' }}
            >
              <Search size={17} style={{ color: 'var(--accent)' }} />
              <input
                ref={cmdInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Cari peralatan, fungsi, kategori, atau lembar kerja LKPD..."
                className="flex-1 bg-transparent border-none outline-none text-[14px]"
                style={{ color: 'var(--text-main)' }}
              />
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => setSearchOpen(false)}
              >
                Esc
              </button>
            </div>

            <div className="max-h-[380px] overflow-y-auto p-2">
              {!searchQuery.trim() ? (
                <div className="p-2">
                  <div className="px-2 py-1 text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-light)' }}>
                    Pintasan Cepat Halaman
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-1">
                    {[
                      { label: `Master Katalog (${allTools.length} Alat)`, sub: ' Mode kartu & tabel inventaris', to: '/katalog' },
                      { label: 'K3LH & Kalkulator Torsi', sub: 'Konversi Nm ↔ kgf·m & SOP APD', to: '/k3lh' },
                      { label: `Jobsheet Praktikum (${allJobsheets.length} LKPD)`, sub: 'Lembar kerja interaktif siap cetak', to: '/jobsheet' },
                      { label: 'Pre-Test & Post-Test CBT', sub: 'Ujian kompetensi otomatis', to: '/pre-test' },
                      { label: 'Rapor & Analitik N-Gain', sub: 'Capaian belajar & nilai kuis', to: '/progres' },
                      { label: 'Studio Guru (CRUD Semua)', sub: 'Kelola alat, gambar auto-crop & kategori', to: '/admin' },
                    ].map((quick) => (
                      <button
                        key={quick.to}
                        type="button"
                        onClick={() => { navigate(quick.to); setSearchOpen(false); }}
                        className="flex items-center justify-between p-2.5 rounded-[10px] text-left border cursor-pointer transition-colors hover:border-[var(--accent-border)]"
                        style={{ background: 'var(--bg-subtle)', borderColor: 'transparent' }}
                      >
                        <div className="min-w-0">
                          <div className="text-[12.8px] font-bold truncate" style={{ color: 'var(--text-main)' }}>{quick.label}</div>
                          <div className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>{quick.sub}</div>
                        </div>
                        <ArrowRight size={14} style={{ color: 'var(--accent)' }} className="shrink-0 ml-2" />
                      </button>
                    ))}
                  </div>
                </div>
              ) : searchResults.length === 0 ? (
                <div className="py-10 text-center text-[13px]" style={{ color: 'var(--text-muted)' }}>
                  Tidak ditemukan materi atau LKPD untuk kata kunci <strong>"{searchQuery}"</strong>.
                </div>
              ) : (
                <div className="space-y-1">
                  {searchResults.map((item) => (
                    <button
                      key={`${item.type}-${item.id}`}
                      type="button"
                      onClick={() => {
                        navigate(item.to);
                        setSearchOpen(false);
                        handleSearch('');
                      }}
                      className="w-full flex items-center gap-3 p-2.5 rounded-[10px] text-left cursor-pointer transition-colors hover:bg-[var(--accent-light)]"
                    >
                      {item.tool ? (
                        <div className="w-11 h-11 rounded-[8px] overflow-hidden shrink-0 border" style={{ borderColor: 'var(--border-subtle)' }}>
                          <ToolImage tool={item.tool} configOverride={{ padding: 3 }} />
                        </div>
                      ) : (
                        <div className="kpi-icon-pill">
                          <ClipboardCheck size={15} />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="text-[13px] font-bold truncate" style={{ color: 'var(--text-main)' }}>
                          {item.title}
                        </div>
                        <div className="text-[11.5px] truncate" style={{ color: 'var(--text-muted)' }}>
                          {item.subtitle}
                        </div>
                      </div>
                      <span className="badge badge-accent">{item.badge}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Profile Identity Modal */}
      {profileModalOpen && (
        <div
          className="modal-backdrop"
          onClick={(e) => e.target === e.currentTarget && setProfileModalOpen(false)}
        >
          <div
            className="w-full max-w-[460px] rounded-[16px] border p-6 shadow-xl"
            style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-[16px] font-extrabold" style={{ color: 'var(--text-main)' }}>
                  Identitas Peserta Didik / Guru
                </h3>
                <p className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                  Tercetak otomatis pada kop LKPD Praktikum dan Rapor Kompetensi
                </p>
              </div>
              <button type="button" className="btn btn-icon btn-sm" onClick={() => setProfileModalOpen(false)}>
                <X size={15} />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-3.5">
              <div>
                <label className="form-label">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  value={profileForm.name}
                  onChange={(e) => setProfileForm((pf) => ({ ...pf, name: e.target.value }))}
                  className="input"
                  placeholder="Nama siswa atau guru..."
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="form-label">Kelas / Jabatan</label>
                  <input
                    type="text"
                    value={profileForm.kelas}
                    onChange={(e) => setProfileForm((pf) => ({ ...pf, kelas: e.target.value }))}
                    className="input"
                    placeholder="XI TKRO 1"
                  />
                </div>
                <div>
                  <label className="form-label">NIS / NISN / NIP</label>
                  <input
                    type="text"
                    value={profileForm.nisNip}
                    onChange={(e) => setProfileForm((pf) => ({ ...pf, nisNip: e.target.value }))}
                    className="input"
                    placeholder="20261001"
                  />
                </div>
              </div>
              <div>
                <label className="form-label">Nama Sekolah (SMK)</label>
                <input
                  type="text"
                  value={profileForm.school}
                  onChange={(e) => setProfileForm((pf) => ({ ...pf, school: e.target.value }))}
                  className="input"
                  placeholder="SMK Pusat Keunggulan Otomotif"
                />
              </div>
              <div>
                <label className="form-label">Mode Tampilan &amp; Peran</label>
                <select
                  value={profileForm.roleCode}
                  onChange={(e) => {
                    const code = e.target.value;
                    const roleMap = {
                      SISWA: 'Peserta Didik SMK',
                      'GURU / ADMIN': 'Guru Pengampu & Administrator',
                      'TOOLMAN / K3': 'Kepala Bengkel & K3LH',
                    };
                    setProfileForm((pf) => ({ ...pf, roleCode: code, role: roleMap[code] || code }));
                  }}
                  className="select"
                >
                  <option value="SISWA">Siswa (Tampilan Portal Tab Atas)</option>
                  <option value="GURU / ADMIN">Guru / Admin (Control Center &amp; Studio CRUD)</option>
                  <option value="TOOLMAN / K3">Toolman / Instruktur Bengkel</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t" style={{ borderColor: 'var(--border-light)' }}>
                <button type="button" className="btn" onClick={() => setProfileModalOpen(false)}>
                  Batal
                </button>
                <button type="submit" className="btn btn-primary">
                  Simpan Identitas
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Contextual Page Guide Modal */}
      {guideModalOpen && (
        <div
          className="modal-backdrop"
          onClick={(e) => e.target === e.currentTarget && setGuideModalOpen(false)}
        >
          <div
            className="w-full max-w-[440px] rounded-[16px] border p-6 shadow-xl"
            style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <span className="badge badge-accent mb-2">Panduan Interaktif</span>
            <h3 className="text-[16px] font-extrabold mb-3" style={{ color: 'var(--text-main)' }}>
              {activeGuide.title}
            </h3>
            <ol className="space-y-2.5 mb-5">
              {activeGuide.steps.map((st, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-[13px]" style={{ color: 'var(--text-secondary)' }}>
                  <span
                    className="w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 tabular"
                    style={{ background: 'var(--accent-light)', color: 'var(--accent-hover)' }}
                  >
                    {idx + 1}
                  </span>
                  <span>{st}</span>
                </li>
              ))}
            </ol>
            <div className="flex justify-end">
              <button type="button" className="btn btn-primary" onClick={() => setGuideModalOpen(false)}>
                Mengerti
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Global Confirmation Modal */}
      {confirmState && (
        <div
          className="modal-backdrop"
          onClick={(e) => e.target === e.currentTarget && confirmState.onCancel()}
        >
          <div
            className="w-full max-w-[410px] rounded-[16px] border p-6 shadow-xl"
            style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-10 h-10 rounded-[11px] flex items-center justify-center shrink-0"
                style={{
                  background: confirmState.tone === 'danger' ? 'var(--k3-red-soft)' : 'var(--accent-light)',
                  color: confirmState.tone === 'danger' ? 'var(--k3-red-text)' : 'var(--accent-hover)',
                }}
              >
                <AlertTriangle size={18} />
              </div>
              <h4 className="text-[15.5px] font-bold" style={{ color: 'var(--text-main)' }}>
                {confirmState.title}
              </h4>
            </div>
            <p className="text-[13.5px] mb-5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {confirmState.message}
            </p>
            <div className="flex justify-end gap-2">
              <button type="button" className="btn" onClick={confirmState.onCancel}>
                {confirmState.cancelLabel}
              </button>
              <button
                type="button"
                className={`btn ${confirmState.tone === 'danger' ? 'btn-danger' : 'btn-primary'}`}
                onClick={confirmState.onConfirm}
              >
                {confirmState.okLabel}
              </button>
            </div>
          </div>
        </div>
      )}

      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </>
  );
};

const ToastStack = ({ toasts, onDismiss }) => {
  if (!toasts || toasts.length === 0) return null;
  return (
    <div className="toast-container">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.type}`}>
          {t.type === 'success' ? (
            <CheckCircle2 size={16} style={{ color: 'var(--k3-green)' }} className="shrink-0" />
          ) : t.type === 'error' ? (
            <AlertTriangle size={16} style={{ color: 'var(--k3-red)' }} className="shrink-0" />
          ) : (
            <Info size={16} style={{ color: 'var(--accent)' }} className="shrink-0" />
          )}
          <span className="flex-1">{t.message}</span>
          {onDismiss && (
            <button
              type="button"
              onClick={() => onDismiss(t.id)}
              className="opacity-60 hover:opacity-100 bg-transparent border-none text-white cursor-pointer p-0.5"
              aria-label="Tutup notifikasi"
            >
              <X size={13} />
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default AppShell;
