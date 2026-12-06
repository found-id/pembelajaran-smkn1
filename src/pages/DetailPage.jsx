import { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Bookmark, BookmarkCheck, ChevronLeft, ChevronRight, ArrowLeft,
  Printer, Monitor, CheckCircle2, AlertTriangle, Info, Wrench,
  ShieldAlert, Sparkles, Play, FileText, Edit2, ExternalLink
} from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import ImageZoom from '../components/ImageZoom';
import QuizSection from '../components/QuizSection';
import ToolCard from '../components/ToolCard';
import { useApp } from '../context/AppContext';
import { getCategoryLabel, getCategoryBadgeClass, getCategoryCode } from '../utils/helpers';

const DetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    getToolById,
    getToolsByCategory,
    allCategories,
    toggleBookmark,
    isBookmarked,
    markToolViewed,
    saveQuizScore,
    progress,
    toolNotes,
    saveToolNote,
    isTeacherRole,
    presentationMode,
    togglePresentationMode,
  } = useApp();

  const tool = getToolById(id);
  const bookmarked = isBookmarked(id);

  useEffect(() => {
    if (tool?.id) {
      markToolViewed(tool.id);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [tool?.id, markToolViewed]);

  if (!tool) {
    return (
      <div className="panel">
        <div className="panel-body py-16 text-center">
          <h2 className="text-lg font-extrabold mb-2">Materi Alat Tidak Ditemukan</h2>
          <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>
            Data peralatan yang Anda cari tidak ditemukan atau telah dihapus.
          </p>
          <button type="button" onClick={() => navigate('/katalog')} className="btn btn-primary">
            <ArrowLeft size={14} /> Kembali ke Master Katalog
          </button>
        </div>
      </div>
    );
  }

  const category = allCategories.find((c) => c.id === tool.category || c.slug === tool.category);
  const categoryTools = getToolsByCategory(tool.category);
  const currentIdx = categoryTools.findIndex((t) => t.id === tool.id);
  const prevTool = currentIdx > 0 ? categoryTools[currentIdx - 1] : null;
  const nextTool = currentIdx < categoryTools.length - 1 ? categoryTools[currentIdx + 1] : null;
  const relatedTools = tool.relatedTools?.map((rid) => getToolById(rid)).filter(Boolean).slice(0, 3) || [];
  const noteVal = toolNotes[tool.id] || '';
  const quizRecord = progress.quizScores?.[tool.id];

  return (
    <div>
      <Breadcrumb
        items={[
          { label: 'Master Katalog', to: '/katalog' },
          {
            label: getCategoryLabel(tool.category, allCategories),
            to: `/kategori/${category?.slug || tool.category}`,
          },
          { label: tool.name, to: `/alat/${tool.id}` },
        ]}
      />

      {/* Header Toolbar */}
      <div className="dash-toolbar anim-fade-up">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className={`badge ${getCategoryBadgeClass(tool.category, allCategories)}`}>
              {getCategoryCode(tool.category, allCategories)} • {getCategoryLabel(tool.category, allCategories)}
            </span>
            <span className="badge badge-success">
              <CheckCircle2 size={11} /> Sudah Dipelajari
            </span>
            {quizRecord && (
              <span className="badge badge-accent tabular">
                Skor Kuis: {quizRecord.percentage}%
              </span>
            )}
          </div>
          <h1 className="!text-[22px]">{tool.name}</h1>
          <p className="mt-1">{tool.shortDescription}</p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          {isTeacherRole && (
            <Link
              to={`/admin?editTool=${encodeURIComponent(tool.id)}`}
              className="btn btn-primary"
              title="Edit Materi & Atur Auto-Crop Gambar di Studio Guru"
            >
              <Edit2 size={14} />
              <span>Edit &amp; Gambar</span>
            </Link>
          )}

          <button
            type="button"
            onClick={() => toggleBookmark(tool.id)}
            className={`btn ${bookmarked && !isTeacherRole ? 'btn-primary' : ''}`}
          >
            {bookmarked ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
            <span>{bookmarked ? 'Tersimpan' : 'Bookmark'}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="btn"
            title="Cetak Lembar Materi Alat"
          >
            <Printer size={15} />
            <span className="hidden sm:inline">Cetak</span>
          </button>

          <button
            type="button"
            onClick={togglePresentationMode}
            className={`btn ${presentationMode ? 'btn-primary' : ''}`}
            title="Mode Presentasi Proyektor Kelas"
          >
            <Monitor size={15} />
            <span className="hidden sm:inline">Presentasi</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-8 space-y-5">
          {/* Hero Visual + Core Function */}
          <div className="panel anim-fade-up">
            <ImageZoom
              tool={tool}
              alt={tool.name}
              className="w-full h-72 sm:h-80"
            />
            <div className="panel-body space-y-4">
              {tool.function && (
                <div
                  className="p-4 rounded-[12px] border"
                  style={{ background: 'var(--accent-light)', borderColor: 'var(--accent-border)' }}
                >
                  <div
                    className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-wider mb-1"
                    style={{ color: 'var(--accent-hover)' }}
                  >
                    <Info size={14} /> Fungsi Utama Peralatan
                  </div>
                  <p className="text-[13.8px] font-semibold leading-relaxed m-0" style={{ color: 'var(--text-main)' }}>
                    {tool.function}
                  </p>
                </div>
              )}

              {tool.description && (
                <div>
                  <h2 className="text-[14.5px] font-extrabold mb-1.5" style={{ color: 'var(--text-main)' }}>
                    Deskripsi &amp; Spesifikasi Teknis
                  </h2>
                  <p className="text-[13.5px] leading-relaxed m-0" style={{ color: 'var(--text-secondary)' }}>
                    {tool.description}
                  </p>
                </div>
              )}

              {tool.workingPrinciple && (
                <div className="pt-3 border-t" style={{ borderColor: 'var(--border-light)' }}>
                  <h2 className="text-[14.5px] font-extrabold mb-1.5" style={{ color: 'var(--text-main)' }}>
                    Prinsip Kerja Mekanis / Fisika
                  </h2>
                  <p className="text-[13.5px] leading-relaxed m-0" style={{ color: 'var(--text-secondary)' }}>
                    {tool.workingPrinciple}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Advantages & Disadvantages */}
          {(tool.advantages?.length > 0 || tool.disadvantages?.length > 0) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tool.advantages?.length > 0 && (
                <div className="panel">
                  <div className="panel-header">
                    <h3 className="flex items-center gap-2">
                      <CheckCircle2 size={15} style={{ color: 'var(--k3-green)' }} />
                      Kelebihan Alat
                    </h3>
                  </div>
                  <div className="panel-body">
                    <ul className="space-y-2 m-0 p-0 list-none">
                      {tool.advantages.map((adv, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-[13px]" style={{ color: 'var(--text-secondary)' }}>
                          <CheckCircle2 size={14} style={{ color: 'var(--k3-green)' }} className="shrink-0 mt-0.5" />
                          <span>{adv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {tool.disadvantages?.length > 0 && (
                <div className="panel">
                  <div className="panel-header">
                    <h3 className="flex items-center gap-2">
                      <AlertTriangle size={15} style={{ color: 'var(--k3-amber)' }} />
                      Keterbatasan / Kekurangan
                    </h3>
                  </div>
                  <div className="panel-body">
                    <ul className="space-y-2 m-0 p-0 list-none">
                      {tool.disadvantages.map((dis, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-[13px]" style={{ color: 'var(--text-secondary)' }}>
                          <AlertTriangle size={14} style={{ color: 'var(--k3-amber)' }} className="shrink-0 mt-0.5" />
                          <span>{dis}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* SOP Usage Steps */}
          {tool.usageInstructions?.length > 0 && (
            <div id="sop" className="panel scroll-mt-28">
              <div className="panel-header">
                <h3 className="flex items-center gap-2">
                  <Wrench size={15} style={{ color: 'var(--accent)' }} />
                  Standar Operasional Prosedur (SOP) Penggunaan
                </h3>
                <span className="badge badge-info">{tool.usageInstructions.length} Langkah</span>
              </div>
              <div className="panel-body">
                <ol className="space-y-2.5 m-0 p-0 list-none">
                  {tool.usageInstructions.map((step, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 p-3 rounded-[10px] border"
                      style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-light)' }}
                    >
                      <span
                        className="w-6 h-6 rounded-[7px] text-[11.5px] font-extrabold flex items-center justify-center shrink-0 tabular"
                        style={{ background: 'var(--accent)', color: '#fff' }}
                      >
                        {idx + 1}
                      </span>
                      <span className="text-[13.5px] leading-relaxed" style={{ color: 'var(--text-main)' }}>
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}

          {/* K3LH & Common Mistakes */}
          <div id="k3" className="grid grid-cols-1 md:grid-cols-2 gap-4 scroll-mt-28">
            {tool.safetyTips?.length > 0 && (
              <div className="panel" style={{ borderColor: 'rgba(239, 68, 68, 0.35)' }}>
                <div className="panel-header" style={{ background: 'var(--k3-red-soft)' }}>
                  <h3 className="flex items-center gap-2" style={{ color: 'var(--k3-red-text)' }}>
                    <ShieldAlert size={15} /> Keselamatan Kerja (K3LH)
                  </h3>
                </div>
                <div className="panel-body">
                  <ul className="space-y-2 m-0 p-0 list-none">
                    {tool.safetyTips.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-[13px]" style={{ color: 'var(--text-secondary)' }}>
                        <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ background: 'var(--k3-red)' }} />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {tool.commonMistakes?.length > 0 && (
              <div className="panel">
                <div className="panel-header" style={{ background: 'var(--k3-amber-soft)' }}>
                  <h3 className="flex items-center gap-2" style={{ color: 'var(--k3-amber-text)' }}>
                    <AlertTriangle size={15} /> Kesalahan Umum Praktikan
                  </h3>
                </div>
                <div className="panel-body">
                  <ul className="space-y-2 m-0 p-0 list-none">
                    {tool.commonMistakes.map((mistake, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-[13px]" style={{ color: 'var(--text-secondary)' }}>
                        <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ background: 'var(--k3-amber)' }} />
                        <span>{mistake}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Maintenance & Facts */}
          {(tool.maintenance?.length > 0 || tool.interestingFacts?.length > 0) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tool.maintenance?.length > 0 && (
                <div className="panel">
                  <div className="panel-header">
                    <h3 className="flex items-center gap-2">
                      <Wrench size={15} style={{ color: 'var(--accent)' }} /> Perawatan &amp; Penyimpanan (5R)
                    </h3>
                  </div>
                  <div className="panel-body">
                    <ul className="space-y-2 m-0 p-0 list-none">
                      {tool.maintenance.map((m, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-[13px]" style={{ color: 'var(--text-secondary)' }}>
                          <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ background: 'var(--accent)' }} />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {tool.interestingFacts?.length > 0 && (
                <div className="panel">
                  <div className="panel-header">
                    <h3 className="flex items-center gap-2">
                      <Sparkles size={15} style={{ color: 'var(--accent)' }} /> Wawasan Industri Otomotif
                    </h3>
                  </div>
                  <div className="panel-body">
                    <ul className="space-y-2 m-0 p-0 list-none">
                      {tool.interestingFacts.map((fact, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-[13px]" style={{ color: 'var(--text-secondary)' }}>
                          <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ background: 'var(--k3-blue)' }} />
                          <span>{fact}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Video Demonstrasi */}
          {tool.youtubeVideoId && (() => {
            const rawYt = String(tool.youtubeVideoId).trim();
            const ytMatch = rawYt.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([A-Za-z0-9_-]{6,15})/);
            const ytId = ytMatch ? ytMatch[1] : rawYt;
            const ytWatchUrl = `https://www.youtube.com/watch?v=${ytId}`;

            return (
              <div id="video" className="panel no-print scroll-mt-28">
                <div className="panel-header">
                  <h3 className="flex items-center gap-2">
                    <Play size={15} style={{ color: 'var(--k3-red)' }} />
                    Video Demonstrasi Penggunaan Bengkel
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="badge badge-neutral hidden sm:inline-flex">Visual Audio</span>
                    <a
                      href={ytWatchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm"
                      title="Buka langsung di YouTube jika pemutar tidak tampil"
                    >
                      <ExternalLink size={12} /> Buka di YouTube
                    </a>
                  </div>
                </div>
                <div className="p-4">
                  <div
                    className="aspect-video rounded-[12px] overflow-hidden border bg-black"
                    style={{ borderColor: 'var(--border-subtle)', boxShadow: 'var(--shadow-sm)' }}
                  >
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${ytId}?rel=0&modestbranding=1`}
                      title={`Video Pembelajaran ${tool.name}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Personal Study Notes */}
          <div className="panel no-print">
            <div className="panel-header">
              <h3 className="flex items-center gap-2">
                <FileText size={15} style={{ color: 'var(--accent)' }} />
                Catatan Belajar Pribadi / Poin Penting
              </h3>
              <span className="text-[11.5px]" style={{ color: 'var(--text-light)' }}>
                Tersimpan otomatis
              </span>
            </div>
            <div className="panel-body">
              <textarea
                value={noteVal}
                onChange={(e) => saveToolNote(tool.id, e.target.value)}
                placeholder={`Tulis rangkuman ukuran, spesifikasi torsi, atau catatan praktik untuk ${tool.name}...`}
                className="textarea"
              />
            </div>
          </div>

          {/* Mini Quiz */}
          {tool.quizQuestions?.length > 0 && (
            <div id="kuis" className="no-print scroll-mt-28">
              <QuizSection
                key={tool.id}
                questions={tool.quizQuestions}
                onComplete={(score, total) => saveQuizScore(tool.id, score, total)}
              />
            </div>
          )}

          {/* Related Tools */}
          {relatedTools.length > 0 && (
            <div className="panel no-print">
              <div className="panel-header">
                <h3>Peralatan Terkait di Bengkel</h3>
              </div>
              <div className="panel-body">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {relatedTools.map((rel) => (
                    <ToolCard key={rel.id} tool={rel} />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Prev / Next Navigation */}
          <div className="no-print flex flex-wrap items-center justify-between gap-2.5 pt-2">
            {prevTool ? (
              <Link to={`/alat/${prevTool.id}`} className="btn flex-1 sm:flex-initial justify-start">
                <ChevronLeft size={15} className="shrink-0" />
                <span className="truncate max-w-[140px] sm:max-w-[160px]">{prevTool.name}</span>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            <Link to={`/kategori/${category?.slug || tool.category}`} className="btn btn-sm order-3 sm:order-2 w-full sm:w-auto">
              Daftar {getCategoryLabel(tool.category, allCategories)}
            </Link>

            {nextTool ? (
              <Link to={`/alat/${nextTool.id}`} className="btn btn-primary flex-1 sm:flex-initial justify-end order-2 sm:order-3">
                <span className="truncate max-w-[140px] sm:max-w-[160px]">{nextTool.name}</span>
                <ChevronRight size={15} className="shrink-0" />
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}
          </div>
        </div>

        {/* Sticky Right Sidebar */}
        <aside className="no-print lg:col-span-4 space-y-4 lg:sticky lg:top-[105px]">
          <div className="panel">
            <div className="panel-header">
              <h3>Navigasi Cepat Materi</h3>
            </div>
            <div className="p-3 space-y-1">
              {[
                { id: 'sop', label: 'Prosedur Penggunaan (SOP)', show: tool.usageInstructions?.length > 0 },
                { id: 'k3', label: 'Keselamatan Kerja (K3LH)', show: tool.safetyTips?.length > 0 },
                { id: 'video', label: 'Video Demonstrasi', show: !!tool.youtubeVideoId },
                { id: 'kuis', label: 'Mini Kuis Evaluasi', show: tool.quizQuestions?.length > 0 },
              ]
                .filter((x) => x.show)
                .map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => {
                      const el = document.getElementById(sec.id);
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="w-full text-left block px-3 py-2 rounded-[8px] text-[12.5px] font-semibold bg-transparent border-none cursor-pointer transition-colors hover:bg-[var(--accent-light)] hover:text-[var(--accent-hover)]"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {sec.label}
                  </button>
                ))}
            </div>
          </div>

          {category && (
            <div className="panel">
              <div className="panel-header">
                <div>
                  <h3>Modul {category.name}</h3>
                  <span className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                    {categoryTools.length} alat dalam kategori ini
                  </span>
                </div>
                <span className={`badge ${category.badgeTone || 'badge-info'}`}>{category.code}</span>
              </div>
              <div className="p-3 max-h-[360px] overflow-y-auto space-y-1">
                {categoryTools.map((sib, idx) => {
                  const active = sib.id === tool.id;
                  const done = progress.viewedTools.includes(sib.id);
                  return (
                    <Link
                      key={sib.id}
                      to={`/alat/${sib.id}`}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-[8px] text-[12.5px] no-underline transition-all"
                      style={{
                        background: active ? 'var(--accent-light)' : 'transparent',
                        color: active ? 'var(--accent-hover)' : 'var(--text-secondary)',
                        fontWeight: active ? 700 : 500,
                      }}
                    >
                      <span className="truncate">
                        <span className="tabular mr-1.5 opacity-60">{idx + 1}.</span>
                        {sib.name}
                      </span>
                      {done && (
                        <CheckCircle2
                          size={13}
                          style={{ color: 'var(--k3-green)' }}
                          className="shrink-0"
                        />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};

export default DetailPage;
