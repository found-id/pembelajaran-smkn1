import { Link } from 'react-router-dom';
import {
  BarChart3, BookOpen, Award, RotateCcw, TrendingUp,
  Printer, ClipboardCheck, ArrowUpRight, CheckCircle2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { calculateGrade } from '../data/quizData';
import Breadcrumb from '../components/Breadcrumb';
import CollapsibleSection from '../components/CollapsibleSection';
import { calculateNGain, formatDate, getCategoryLabel } from '../utils/helpers';

const ProgressPage = () => {
  const {
    progress,
    allTools,
    allCategories,
    allJobsheets,
    appSettings,
    userProfile,
    jobsheetProgress,
    completedJobsheetsCount,
    resetProgress,
    viewedCount,
    viewedPercentage,
    askConfirm,
  } = useApp();

  const totalTools = allTools.length;
  const kkm = appSettings.kkm ?? 75;

  const quizScoreEntries = Object.entries(progress.quizScores || {});
  const avgQuiz =
    quizScoreEntries.length > 0
      ? Math.round(quizScoreEntries.reduce((acc, [, v]) => acc + v.percentage, 0) / quizScoreEntries.length)
      : null;

  const preScore = progress.preTestScore;
  const postScore = progress.postTestScore;
  const preGrade = preScore ? calculateGrade(preScore.percentage) : null;
  const postGrade = postScore ? calculateGrade(postScore.percentage) : null;
  const nGain = calculateNGain(preScore?.percentage, postScore?.percentage);

  const handleReset = async () => {
    const ok = await askConfirm({
      title: 'Reset Seluruh Data Capaian?',
      message:
        'Seluruh progres bacaan alat, skor kuis, hasil Pre/Post-Test, LKPD, dan koleksi bookmark akan dikosongkan. Tindakan ini tidak dapat dibatalkan.',
      okLabel: 'Ya, Reset Semua',
      cancelLabel: 'Batal',
      tone: 'danger',
    });
    if (ok) resetProgress();
  };

  return (
    <div className="space-y-5">
      <Breadcrumb items={[{ label: 'Rapor & Analitik Progres', to: '/progres' }]} />

      <div className="dash-toolbar anim-fade-up">
        <div className="dash-toolbar-title">
          <div className="flex items-center gap-2 mb-1">
            <span className="badge badge-accent">Laporan Akademik Siswa</span>
            <span className="badge badge-info">{userProfile.kelas}</span>
          </div>
          <h1>Rapor Capaian Kompetensi &amp; Analitik Belajar</h1>
          <p>
            Nama: <strong>{userProfile.name}</strong> • NIS/NIP: <span className="tabular">{userProfile.nisNip}</span> • {userProfile.school || appSettings.schoolName}
          </p>
        </div>

        <div className="no-print flex items-center gap-2">
          <button type="button" onClick={() => window.print()} className="btn btn-primary">
            <Printer size={15} /> Cetak Rapor
          </button>
          <button type="button" onClick={handleReset} className="btn btn-danger">
            <RotateCcw size={14} /> Reset Data
          </button>
        </div>
      </div>

      <div className="kpi-strip">
        <div className="kpi-card">
          <div className="kpi-card-head">
            <span>Penguasaan Materi</span>
            <span className="kpi-icon-pill"><BookOpen size={15} /></span>
          </div>
          <div className="kpi-card-val tabular">{viewedCount}/{totalTools}</div>
          <div className="kpi-card-foot">
            <span className="badge badge-success tabular">{viewedPercentage}% Selesai</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-card-head">
            <span>Rata-rata Mini Kuis</span>
            <span className="kpi-icon-pill"><BarChart3 size={15} /></span>
          </div>
          <div className="kpi-card-val tabular">{avgQuiz !== null ? `${avgQuiz}%` : '—'}</div>
          <div className="kpi-card-foot">
            <span>{quizScoreEntries.length} modul kuis dikerjakan</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-card-head">
            <span>Nilai Post-Test Akhir</span>
            <span className="kpi-icon-pill"><Award size={15} /></span>
          </div>
          <div className="kpi-card-val tabular" style={{ color: postGrade?.color || 'var(--text-main)' }}>
            {postScore ? `${postScore.percentage}%` : '—'}
          </div>
          <div className="kpi-card-foot">
            {postGrade ? (
              <span className="badge badge-accent">Grade {postGrade.grade} • {postGrade.label}</span>
            ) : (
              <Link to="/post-test" className="text-xs font-bold" style={{ color: 'var(--accent-hover)' }}>
                Kerjakan Post-Test →
              </Link>
            )}
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-card-head">
            <span>Peningkatan (N-Gain)</span>
            <span className="kpi-icon-pill"><TrendingUp size={15} /></span>
          </div>
          <div className="kpi-card-val tabular">{nGain ? nGain.score : '—'}</div>
          <div className="kpi-card-foot">
            {nGain ? (
              <span className={`badge ${nGain.tone}`}>Efektivitas {nGain.category}</span>
            ) : (
              <span>Butuh skor Pre &amp; Post Test</span>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <CollapsibleSection
          title="Capaian Materi per Kategori Kurikulum"
          badge={
            <span className="badge badge-accent tabular">
              Total {viewedPercentage}%
            </span>
          }
          defaultOpen={true}
          className="lg:col-span-7"
          bodyClassName="panel-body space-y-4"
        >
          {allCategories.map((cat) => {
            const catTools = allTools.filter((t) => t.category === cat.id || t.category === cat.slug);
            const viewed = catTools.filter((t) => progress.viewedTools.includes(t.id)).length;
            const pct = catTools.length > 0 ? Math.round((viewed / catTools.length) * 100) : 0;

            return (
              <div key={cat.id}>
                <div className="flex items-center justify-between text-[13px] mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className={`badge ${cat.badgeTone || 'badge-info'}`}>{cat.code}</span>
                    <strong style={{ color: 'var(--text-main)' }}>{cat.name}</strong>
                  </div>
                  <span className="tabular font-bold text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                    {viewed}/{catTools.length} Alat ({pct}%)
                  </span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--bg-subtle)' }}>
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${pct}%`, background: cat.color || 'var(--accent)' }}
                  />
                </div>
              </div>
            );
          })}
        </CollapsibleSection>

        <div className="lg:col-span-5 space-y-4">
          <div className="panel">
            <div className="panel-header">
              <h3>Perbandingan Evaluasi Diagnostik &amp; Akhir</h3>
            </div>
            <div className="panel-body space-y-3">
              <div className="p-3.5 rounded-[11px] border" style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-light)' }}>
                <div className="flex items-center justify-between mb-1">
                  <strong className="text-[13.5px]">1. Pre-Test Diagnostik</strong>
                  {preGrade ? (
                    <span className="badge badge-info tabular">
                      {preScore.percentage}% (Grade {preGrade.grade})
                    </span>
                  ) : (
                    <span className="badge badge-neutral">Belum</span>
                  )}
                </div>
                {preScore ? (
                  <div className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                    Benar {preScore.score}/{preScore.total} soal • {formatDate(preScore.date)}
                  </div>
                ) : (
                  <Link to="/pre-test" className="no-print text-[12px] font-bold" style={{ color: 'var(--accent-hover)' }}>
                    Mulai Pre-Test Sekarang →
                  </Link>
                )}
              </div>

              <div className="p-3.5 rounded-[11px] border" style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-light)' }}>
                <div className="flex items-center justify-between mb-1">
                  <strong className="text-[13.5px]">2. Post-Test Kompetensi</strong>
                  {postGrade ? (
                    <span className={`badge ${postScore.percentage >= kkm ? 'badge-success' : 'badge-warning'} tabular`}>
                      {postScore.percentage}% (Grade {postGrade.grade})
                    </span>
                  ) : (
                    <span className="badge badge-neutral">Belum</span>
                  )}
                </div>
                {postScore ? (
                  <div className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                    Benar {postScore.score}/{postScore.total} soal • {formatDate(postScore.date)}
                  </div>
                ) : (
                  <Link to="/post-test" className="no-print text-[12px] font-bold" style={{ color: 'var(--accent-hover)' }}>
                    Mulai Post-Test Sekarang →
                  </Link>
                )}
              </div>
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <h3 className="flex items-center gap-2">
                <ClipboardCheck size={15} style={{ color: 'var(--accent)' }} />
                Rekap Jobsheet Praktikum ({completedJobsheetsCount}/{allJobsheets.length})
              </h3>
            </div>
            <div className="panel-body space-y-2">
              {allJobsheets.map((js) => {
                const st = jobsheetProgress[js.id];
                const done = st?.checkedSteps?.length || 0;
                const len = js.steps?.length || 0;
                const isComplete = len > 0 && done >= len;
                return (
                  <Link
                    key={js.id}
                    to={`/jobsheet?id=${js.id}`}
                    className="flex items-center justify-between p-2.5 rounded-[9px] border no-underline hover:border-[var(--accent)]"
                    style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                  >
                    <span className="text-[12.5px] font-semibold truncate pr-2" style={{ color: 'var(--text-main)' }}>
                      {js.code} — {js.title}
                    </span>
                    {isComplete ? (
                      <span className="badge badge-success shrink-0">
                        <CheckCircle2 size={11} /> Tuntas
                      </span>
                    ) : (
                      <span className="badge badge-neutral tabular shrink-0">
                        {done}/{len}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <CollapsibleSection
        title={`Daftar Nilai Mini Kuis per Peralatan (${quizScoreEntries.length})`}
        defaultOpen={quizScoreEntries.length > 0}
        bodyClassName=""
      >
        {quizScoreEntries.length === 0 ? (
          <div className="panel-body py-10 text-center text-[13px]" style={{ color: 'var(--text-muted)' }}>
            Belum ada mini kuis peralatan yang dikerjakan. Buka salah satu materi alat dan kerjakan kuis di bagian bawah halaman.
          </div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>No</th>
                  <th>Nama Peralatan</th>
                  <th>Kategori</th>
                  <th>Jawaban Benar</th>
                  <th>Nilai Akhir</th>
                  <th>Ketuntasan</th>
                  <th className="no-print text-right">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {quizScoreEntries.map(([toolId, sc], idx) => {
                  const tool = allTools.find((t) => t.id === toolId);
                  if (!tool) return null;
                  const tuntas = sc.percentage >= kkm;
                  return (
                    <tr key={toolId}>
                      <td className="tabular">{idx + 1}</td>
                      <td><strong>{tool.name}</strong></td>
                      <td>{getCategoryLabel(tool.category, allCategories)}</td>
                      <td className="tabular">{sc.score} / {sc.total}</td>
                      <td className="tabular font-extrabold">{sc.percentage}%</td>
                      <td>
                        <span className={`badge ${tuntas ? 'badge-success' : 'badge-warning'}`}>
                          {tuntas ? 'Kompeten' : 'Perlu Latihan'}
                        </span>
                      </td>
                      <td className="no-print text-right">
                        <Link to={`/alat/${toolId}`} className="btn btn-sm">
                          Buka <ArrowUpRight size={12} />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </CollapsibleSection>
    </div>
  );
};

export default ProgressPage;
