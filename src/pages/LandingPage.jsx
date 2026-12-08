import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Wrench, CheckCircle2, Award, ClipboardCheck, ShieldCheck,
  ArrowRight, BookOpen, Monitor, PlayCircle,
  Sparkles, Settings2, Search
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import ToolCard from '../components/ToolCard';
import ToolImage from '../components/ToolImage';
import CollapsibleSection from '../components/CollapsibleSection';
import { calculateNGain, getCategoryLabel, getCategoryBadgeClass } from '../utils/helpers';

const LandingPage = () => {
  const navigate = useNavigate();
  const [quickQuery, setQuickQuery] = useState('');
  const {
    allTools,
    allCategories,
    allJobsheets,
    quizPool,
    appSettings,
    progress,
    bookmarks,
    userProfile,
    viewedCount,
    viewedPercentage,
    completedJobsheetsCount,
    openPresentation,
  } = useApp();

  // ==================== STUDENT NEWS-PORTAL VIEW ====================
  if (userProfile.roleCode === 'SISWA') {
    const filteredList = quickQuery.trim()
      ? allTools.filter(
        (t) =>
          t.name.toLowerCase().includes(quickQuery.toLowerCase()) ||
          t.shortDescription.toLowerCase().includes(quickQuery.toLowerCase())
      )
      : allTools;

    const headlineTool = !quickQuery.trim() ? allTools[0] : null;
    const sideTools = !quickQuery.trim() ? allTools.slice(1, 4) : [];
    const catalogTools = !quickQuery.trim() ? allTools.slice(4) : filteredList;

    return (
      <div className="space-y-6">
        {/* Editorial Headline + Side Highlights (Shown when not filtering) */}
        {headlineTool && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 anim-fade-up">
            <Link
              to={`/alat/${headlineTool.id}`}
              className="lg:col-span-7 panel no-underline group overflow-hidden flex flex-col hover:border-[var(--accent-border)] transition-all"
            >
              <div
                className="h-64 sm:h-72 overflow-hidden border-b"
                style={{ borderColor: 'var(--border-light)' }}
              >
                <ToolImage tool={headlineTool} className="w-full h-full" hoverZoom />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="badge badge-accent">Sorotan Utama</span>
                    <span className={`badge ${getCategoryBadgeClass(headlineTool.category, allCategories)}`}>
                      {getCategoryLabel(headlineTool.category, allCategories)}
                    </span>
                  </div>
                  <h1
                    className="text-[20px] sm:text-[22px] font-extrabold mb-2 group-hover:text-[var(--accent-hover)] transition-colors"
                    style={{ color: 'var(--text-main)' }}
                  >
                    {headlineTool.name}
                  </h1>
                  <p className="text-[13.5px] leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
                    {headlineTool.function || headlineTool.shortDescription}
                  </p>
                </div>
                <span
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-bold"
                  style={{ color: 'var(--accent-hover)' }}
                >
                  Baca Modul Lengkap &amp; SOP <ArrowRight size={14} />
                </span>
              </div>
            </Link>

            {/* Side Editorial Feed */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-3">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11.5px] font-extrabold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                    Materi Populer Lainnya
                  </span>
                  <span className="badge badge-success tabular">{viewedPercentage}% Dipelajari</span>
                </div>

                {sideTools.map((t) => (
                  <Link
                    key={t.id}
                    to={`/alat/${t.id}`}
                    className="panel p-3 no-underline flex items-center gap-3.5 hover:border-[var(--accent)] transition-all group"
                  >
                    <div
                      className="w-24 h-20 rounded-[10px] overflow-hidden shrink-0 border"
                      style={{ borderColor: 'var(--border-light)' }}
                    >
                      <ToolImage tool={t} configOverride={{ padding: 6 }} hoverZoom />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className={`badge ${getCategoryBadgeClass(t.category, allCategories)} mb-1`}>
                        {getCategoryLabel(t.category, allCategories)}
                      </span>
                      <h3
                        className="text-[13.5px] font-extrabold truncate mb-0.5 group-hover:text-[var(--accent-hover)]"
                        style={{ color: 'var(--text-main)' }}
                      >
                        {t.name}
                      </h3>
                      <p className="text-[12px] line-clamp-2 m-0" style={{ color: 'var(--text-muted)' }}>
                        {t.shortDescription}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Quick CBT Strip for Student */}
              <div
                className="p-3.5 rounded-[13px] border flex items-center justify-between gap-3"
                style={{ background: 'var(--accent-light)', borderColor: 'var(--accent-border)' }}
              >
                <div className="text-[12px]" style={{ color: 'var(--text-main)' }}>
                  <strong className="block font-extrabold">Siap Uji Kompetensi CBT?</strong>
                  <span style={{ color: 'var(--text-secondary)' }}>
                    Kerjakan Pre-Test atau Post-Test (KKM ≥ {appSettings.kkm})
                  </span>
                </div>
                <Link to="/pre-test" className="btn btn-sm btn-primary shrink-0">
                  Mulai Ujian
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Full Catalog Section */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-[17px] font-extrabold m-0" style={{ color: 'var(--text-main)' }}>
                Katalog Materi Peralatan ({filteredList.length} Item)
              </h2>
              <p className="text-[12.5px] m-0" style={{ color: 'var(--text-muted)' }}>
                Klik salah satu peralatan untuk mempelajari fungsi, SOP keselamatan, video, dan kuis interaktif.
              </p>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-light)' }} />
                <input
                  type="text"
                  value={quickQuery}
                  onChange={(e) => setQuickQuery(e.target.value)}
                  placeholder="Saring cepat di beranda..."
                  className="input !pl-8 !py-1.5 !text-xs"
                />
              </div>
              <Link to="/katalog" className="btn btn-sm shrink-0">
                Mode Tabel
              </Link>
            </div>
          </div>

          {catalogTools.length === 0 ? (
            <div className="panel p-10 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
              Tidak ditemukan peralatan untuk kata kunci "{quickQuery}".
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {catalogTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ==================== GURU / TOOLMAN CONTROL CENTER DASHBOARD ====================
  const quizEntries = Object.values(progress.quizScores || {});
  const avgQuiz =
    quizEntries.length > 0
      ? Math.round(quizEntries.reduce((sum, q) => sum + q.percentage, 0) / quizEntries.length)
      : null;

  const preScore = progress.preTestScore?.percentage ?? null;
  const postScore = progress.postTestScore?.percentage ?? null;
  const nGain = calculateNGain(preScore, postScore);
  const featuredTools = allTools.slice(0, 4);
  const isToolman = userProfile.roleCode === 'TOOLMAN / K3';

  return (
    <div className="space-y-5">
      <div className="dash-toolbar anim-fade-up">
        <div className="dash-toolbar-title">
          <div className="flex items-center gap-2 mb-1">
            <span className="badge badge-accent">
              {isToolman ? 'Operasional Bengkel & K3LH' : 'Kurikulum Merdeka SMK'}
            </span>
            <span className="badge badge-success">TA {appSettings.academicYear}</span>
          </div>
          <h1>
            {isToolman
              ? 'Pusat Kendali K3LH, Inventaris & Kesiapan Bengkel'
              : 'Pusat Kendali Pembelajaran & Praktikum Otomotif'}
          </h1>
          <p>
            Selamat bertugas, <strong>{userProfile.name}</strong> ({userProfile.role}) • {appSettings.schoolName}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => openPresentation({ type: isToolman ? 'k3' : 'overview' })}
            className="btn"
            title="Buka Slide Presentasi Infografis PPT"
          >
            <Monitor size={15} style={{ color: 'var(--accent)' }} />
            <span>{isToolman ? 'Presentasi K3LH (PPT)' : 'Presentasi PPT'}</span>
          </button>
          <Link to={isToolman ? '/admin?section=k3' : '/admin'} className="btn btn-primary">
            <Settings2 size={15} />
            <span>{isToolman ? 'Kelola Inventaris & K3LH' : 'Studio Guru (CRUD Semua)'}</span>
          </Link>
        </div>
      </div>

      {/* 4 KPI Strip */}
      <div className="kpi-strip">
        <div className="kpi-card anim-fade-up anim-stagger-1">
          <div className="kpi-card-head">
            <span>Total Modul Peralatan</span>
            <span className="kpi-icon-pill"><Wrench size={15} /></span>
          </div>
          <div className="kpi-card-val tabular">
            {allTools.length} <small className="text-[13px] font-semibold" style={{ color: 'var(--text-muted)' }}>Alat</small>
          </div>
          <div className="kpi-card-foot">
            <span className="badge badge-info">{allCategories.length} Kategori</span>
            <span>{quizPool.length} soal di bank CBT</span>
          </div>
        </div>

        <div className="kpi-card anim-fade-up anim-stagger-2">
          <div className="kpi-card-head">
            <span>Capaian Materi</span>
            <span className="kpi-icon-pill" style={{ background: 'var(--k3-green-soft)', color: 'var(--k3-green-text)' }}>
              <CheckCircle2 size={15} />
            </span>
          </div>
          <div className="kpi-card-val tabular" style={{ color: 'var(--k3-green)' }}>
            {viewedPercentage}%
          </div>
          <div className="kpi-card-foot">
            <span>
              <strong className="tabular">{viewedCount}</strong> dari <strong className="tabular">{allTools.length}</strong> alat telah dibuka
            </span>
          </div>
        </div>

        <div className="kpi-card anim-fade-up anim-stagger-3">
          <div className="kpi-card-head">
            <span>Skor Evaluasi &amp; Kuis</span>
            <span className="kpi-icon-pill"><Award size={15} /></span>
          </div>
          <div className="kpi-card-val tabular">
            {postScore !== null ? `${postScore}%` : avgQuiz !== null ? `${avgQuiz}%` : '—'}
          </div>
          <div className="kpi-card-foot">
            {nGain ? (
              <>
                <span className={`badge ${nGain.tone}`}>N-Gain {nGain.score}</span>
                <span>{nGain.category}</span>
              </>
            ) : (
              <span>KKM ditetapkan ≥ {appSettings.kkm}%</span>
            )}
          </div>
        </div>

        <div className="kpi-card anim-fade-up anim-stagger-4">
          <div className="kpi-card-head">
            <span>Jobsheet Praktikum</span>
            <span className="kpi-icon-pill" style={{ background: 'var(--k3-amber-soft)', color: 'var(--k3-amber-text)' }}>
              <ClipboardCheck size={15} />
            </span>
          </div>
          <div className="kpi-card-val tabular">
            {completedJobsheetsCount}/{allJobsheets.length}{' '}
            <small className="text-[13px] font-semibold" style={{ color: 'var(--text-muted)' }}>LKPD</small>
          </div>
          <div className="kpi-card-foot">
            <span className="badge badge-success">K3LH Aktif</span>
            <span>{bookmarks.length} bookmark</span>
          </div>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 anim-fade-up">
        <div className="panel lg:col-span-7">
          <div className="panel-header">
            <div>
              <h3>Peta Kompetensi {allCategories.length} Kategori Peralatan</h3>
              <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                Klik baris kategori untuk membuka daftar materi atau kelola di Studio Guru
              </span>
            </div>
            <Link to="/admin?section=categories" className="btn btn-sm">
              Kelola Kategori
            </Link>
          </div>
          <div className="panel-body space-y-2.5">
            {allCategories.map((cat) => {
              const catTools = allTools.filter((t) => t.category === cat.id || t.category === cat.slug);
              const done = catTools.filter((t) => progress.viewedTools.includes(t.id)).length;
              const pct = catTools.length > 0 ? Math.round((done / catTools.length) * 100) : 0;

              return (
                <div
                  key={cat.id}
                  onClick={() => navigate(`/kategori/${cat.slug}`)}
                  className="p-3.5 rounded-[12px] border cursor-pointer transition-all hover:border-[var(--accent)] hover:translate-x-1"
                  style={{
                    background: 'var(--bg-subtle)',
                    borderColor: 'var(--border-light)',
                    borderLeft: `4px solid ${cat.color || '#2563EB'}`,
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2.5">
                      <span className={`badge ${cat.badgeTone || 'badge-info'}`}>{cat.code}</span>
                      <strong className="text-[13.8px]" style={{ color: 'var(--text-main)' }}>
                        {cat.name}
                      </strong>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[12px] font-bold tabular" style={{ color: 'var(--text-secondary)' }}>
                        {done}/{catTools.length} Alat
                      </span>
                      <span className={`badge ${pct === 100 ? 'badge-success' : pct > 0 ? 'badge-info' : 'badge-neutral'} tabular`}>
                        {pct}%
                      </span>
                    </div>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--bg-surface)' }}>
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${pct}%`, background: cat.color || 'var(--accent)' }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Quick Modules */}
        <div className="panel lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="panel-header">
              <h3>Pintasan Pengajaran &amp; Evaluasi</h3>
              <span className="badge badge-accent">KKM ≥ {appSettings.kkm}</span>
            </div>
            <div className="panel-body space-y-2.5">
              {[
                {
                  icon: BookOpen,
                  title: 'Master Katalog & Ekspor CSV',
                  desc: `${allTools.length} alat dalam tampilan kartu & tabel inventaris`,
                  to: '/katalog',
                },
                {
                  icon: ShieldCheck,
                  title: 'K3LH, Budaya 5R & Kalkulator Torsi',
                  desc: 'Konversi Nm ↔ kgf·m & referensi torsi baut standar',
                  to: '/k3lh',
                },
                {
                  icon: ClipboardCheck,
                  title: 'Jobsheet Praktikum (LKPD Cetak)',
                  desc: `${allJobsheets.length} lembar kerja praktikum siap cetak`,
                  to: '/jobsheet',
                },
                {
                  icon: PlayCircle,
                  title: 'Simulasi Ujian CBT (Pre & Post Test)',
                  desc: `Pre-Test (${appSettings.preTestCount} soal) & Post-Test (${appSettings.postTestCount} soal)`,
                  to: '/pre-test',
                },
              ].map((m) => {
                const Icon = m.icon;
                return (
                  <Link
                    key={m.to}
                    to={m.to}
                    className="flex items-center justify-between gap-3 p-3 rounded-[11px] border no-underline transition-all hover:border-[var(--accent-border)] hover:bg-[var(--accent-light)]"
                    style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="kpi-icon-pill"><Icon size={15} /></div>
                      <div className="min-w-0">
                        <strong className="block text-[13px] truncate" style={{ color: 'var(--text-main)' }}>{m.title}</strong>
                        <span className="block text-[11.5px] truncate" style={{ color: 'var(--text-muted)' }}>{m.desc}</span>
                      </div>
                    </div>
                    <ArrowRight size={14} style={{ color: 'var(--accent)' }} className="shrink-0" />
                  </Link>
                );
              })}
            </div>
          </div>

          <div
            className="mx-5 mb-5 p-3.5 rounded-[11px] border flex items-center justify-between gap-3"
            style={{ background: 'var(--accent-light)', borderColor: 'var(--accent-border)' }}
          >
            <div className="text-[12px]">
              <strong className="block font-bold" style={{ color: 'var(--text-main)' }}>Atur Auto-Crop Gambar Alat</strong>
              <span style={{ color: 'var(--text-secondary)' }}>Rapikan bingkai foto peralatan di Studio Guru</span>
            </div>
            <Link to="/admin" className="btn btn-sm btn-primary shrink-0">
              Buka Studio
            </Link>
          </div>
        </div>
      </div>

      {/* Featured Preview (Collapsible for Minimalist Dashboard) */}
      {featuredTools.length > 0 && (
        <CollapsibleSection
          title="Pratinjau Kartu Materi Peralatan"
          icon={Sparkles}
          defaultOpen={false}
          actions={
            <Link to="/katalog" className="btn btn-sm">
              Semua ({allTools.length})
            </Link>
          }
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {featuredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </CollapsibleSection>
      )}
    </div>
  );
};

export default LandingPage;
