import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Printer, CheckCircle2, Square, CheckSquare,
  Clock, HardHat, Wrench, ArrowUpRight, Settings2, Monitor
} from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import CollapsibleSection from '../components/CollapsibleSection';
import { useApp } from '../context/AppContext';
import { getCategoryLabel } from '../utils/helpers';

const JobsheetPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    allJobsheets,
    allCategories,
    appSettings,
    userProfile,
    isTeacherRole,
    getToolById,
    jobsheetProgress,
    toggleJobsheetStep,
    saveJobsheetNote,
    openPresentation,
  } = useApp();

  const initialId = searchParams.get('id') || allJobsheets[0]?.id || '';
  const [activeId, setActiveId] = useState(initialId);

  useEffect(() => {
    const qId = searchParams.get('id');
    if (qId && allJobsheets.some((j) => j.id === qId)) {
      setActiveId(qId);
    } else if (!allJobsheets.some((j) => j.id === activeId) && allJobsheets[0]) {
      setActiveId(allJobsheets[0].id);
    }
  }, [searchParams, allJobsheets, activeId]);

  if (allJobsheets.length === 0) {
    return (
      <div className="panel p-14 text-center">
        <h2 className="text-lg font-extrabold mb-2">Belum Ada Jobsheet LKPD</h2>
        {isTeacherRole && (
          <Link to="/admin?section=jobsheets" className="btn btn-primary mt-2">
            Buat Jobsheet di Studio Guru
          </Link>
        )}
      </div>
    );
  }

  const activeJs = allJobsheets.find((j) => j.id === activeId) || allJobsheets[0];
  const jsState = jobsheetProgress[activeJs.id] || { checkedSteps: [], notes: '', completedAt: null };
  const totalSteps = Math.max(1, activeJs.steps?.length || 1);
  const checkedCount = jsState.checkedSteps?.length || 0;
  const pct = Math.min(100, Math.round((checkedCount / totalSteps) * 100));

  const selectJs = (id) => {
    setActiveId(id);
    setSearchParams({ id });
  };

  return (
    <div className="space-y-5">
      <Breadcrumb items={[{ label: 'Jobsheet / LKPD Praktikum', to: '/jobsheet' }]} />

      <div className="dash-toolbar no-print anim-fade-up">
        <div className="dash-toolbar-title">
          <div className="flex items-center gap-2 mb-1">
            <span className="badge badge-accent">Kurikulum Merdeka SMK</span>
            <span className="badge badge-success">Siap Cetak Laporan</span>
          </div>
          <h1>Lembar Kerja Peserta Didik (LKPD / Jobsheet Bengkel)</h1>
          <p>
            Pilih modul praktikum, centang setiap tahapan SOP di bengkel, catat hasil pengukuran, lalu cetak lembar kerja resmi.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => openPresentation({ type: 'jobsheet', id: activeJs.id })}
            className="btn"
            title="Presentasikan Briefing LKPD ini"
          >
            <Monitor size={15} style={{ color: 'var(--accent)' }} />
            <span className="hidden sm:inline">Presentasi LKPD</span>
          </button>
          {isTeacherRole && (
            <Link to="/admin?section=jobsheets" className="btn">
              <Settings2 size={15} /> Kelola LKPD
            </Link>
          )}
          <button type="button" onClick={() => window.print()} className="btn btn-primary">
            <Printer size={15} />
            <span>Cetak LKPD Ini</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="no-print lg:col-span-4">
          <CollapsibleSection
            title={`Daftar Modul LKPD (${allJobsheets.length})`}
            subtitle={activeJs.code}
            defaultOpen={true}
            bodyClassName="panel-body space-y-2.5"
          >
            {allJobsheets.map((js) => {
              const st = jobsheetProgress[js.id];
              const doneSteps = st?.checkedSteps?.length || 0;
              const len = js.steps?.length || 0;
              const complete = len > 0 && doneSteps >= len;
              const isSelected = js.id === activeJs.id;

              return (
                <button
                  key={js.id}
                  type="button"
                  onClick={() => selectJs(js.id)}
                  className="w-full text-left p-3.5 rounded-[12px] border transition-all cursor-pointer"
                  style={{
                    background: isSelected ? 'var(--accent-light)' : 'var(--bg-subtle)',
                    borderColor: isSelected ? 'var(--accent)' : 'var(--border-subtle)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className={`badge ${isSelected ? 'badge-accent' : 'badge-neutral'}`}>
                      {js.code}
                    </span>
                    {complete ? (
                      <span className="badge badge-success">
                        <CheckCircle2 size={11} /> Tuntas
                      </span>
                    ) : (
                      <span className="text-[11px] font-bold tabular" style={{ color: 'var(--text-muted)' }}>
                        {doneSteps}/{len} Langkah
                      </span>
                    )}
                  </div>
                  <div className="text-[13px] font-extrabold mb-0.5" style={{ color: 'var(--text-main)' }}>
                    {js.title}
                  </div>
                  <div className="flex items-center gap-2 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    <span>{js.phase}</span>
                    <span>•</span>
                    <span>{js.duration}</span>
                  </div>
                </button>
              );
            })}
          </CollapsibleSection>
        </div>

        <div className="lg:col-span-8">
          <div className="panel">
            <div className="p-6 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="flex flex-wrap items-start justify-between gap-4 pb-4 mb-4 border-b" style={{ borderColor: 'var(--border-light)' }}>
                <div>
                  <div className="text-[11px] font-extrabold uppercase tracking-wider" style={{ color: 'var(--accent-hover)' }}>
                    {userProfile.school || appSettings.schoolName} • Program Keahlian Teknik Otomotif
                  </div>
                  <h2 className="text-[19px] font-extrabold mt-1" style={{ color: 'var(--text-main)' }}>
                    {activeJs.code}: {activeJs.title}
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <span className="badge badge-info">
                    <Clock size={11} /> {activeJs.duration}
                  </span>
                  <span className="badge badge-accent">{activeJs.phase}</span>
                </div>
              </div>

              <div
                className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded-[10px] border text-[12px]"
                style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-light)' }}
              >
                <div>
                  <span className="block text-[10.5px] uppercase font-bold" style={{ color: 'var(--text-light)' }}>Nama Praktikan</span>
                  <strong style={{ color: 'var(--text-main)' }}>{userProfile.name}</strong>
                </div>
                <div>
                  <span className="block text-[10.5px] uppercase font-bold" style={{ color: 'var(--text-light)' }}>Kelas / Kelompok</span>
                  <strong style={{ color: 'var(--text-main)' }}>{userProfile.kelas}</strong>
                </div>
                <div>
                  <span className="block text-[10.5px] uppercase font-bold" style={{ color: 'var(--text-light)' }}>NIS / NIP</span>
                  <strong className="tabular" style={{ color: 'var(--text-main)' }}>{userProfile.nisNip}</strong>
                </div>
                <div>
                  <span className="block text-[10.5px] uppercase font-bold" style={{ color: 'var(--text-light)' }}>Status Penyelesaian</span>
                  <strong className="tabular" style={{ color: pct === 100 ? 'var(--k3-green-text)' : 'var(--accent-hover)' }}>
                    {pct}% ({checkedCount}/{activeJs.steps?.length || 0})
                  </strong>
                </div>
              </div>
            </div>

            <div className="panel-body space-y-5">
              <div>
                <h3 className="text-[13px] font-extrabold uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-muted)' }}>
                  A. Capaian Kompetensi Praktikum
                </h3>
                <p className="text-[13.5px] leading-relaxed m-0" style={{ color: 'var(--text-main)' }}>
                  {activeJs.competency}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3.5 rounded-[11px] border" style={{ background: 'var(--k3-red-soft)', borderColor: 'rgba(239,68,68,0.25)' }}>
                  <div className="flex items-center gap-1.5 text-[12px] font-extrabold mb-2" style={{ color: 'var(--k3-red-text)' }}>
                    <HardHat size={14} /> B. Perlengkapan K3 / APD Wajib
                  </div>
                  <ul className="space-y-1 m-0 pl-4 text-[12.5px]" style={{ color: 'var(--text-main)' }}>
                    {(activeJs.apd || []).map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-3.5 rounded-[11px] border" style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                  <div className="flex items-center gap-1.5 text-[12px] font-extrabold mb-2" style={{ color: 'var(--text-main)' }}>
                    <Wrench size={14} style={{ color: 'var(--accent)' }} /> C. Peralatan Praktikum ({getCategoryLabel(activeJs.category, allCategories)})
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(activeJs.requiredTools || []).map((tid) => {
                      const t = getToolById(tid);
                      if (!t) return null;
                      return (
                        <Link
                          key={tid}
                          to={`/alat/${tid}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[7px] border text-[11.5px] font-semibold no-underline transition-colors hover:border-[var(--accent)]"
                          style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-main)' }}
                        >
                          <span>{t.name.split(' (')[0]}</span>
                          <ArrowUpRight size={11} style={{ color: 'var(--accent)' }} className="no-print" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <h3 className="text-[13px] font-extrabold uppercase tracking-wider m-0" style={{ color: 'var(--text-muted)' }}>
                    D. Prosedur Langkah Kerja &amp; Checklist Pemeriksaan
                  </h3>
                  <span className="no-print text-[11.5px]" style={{ color: 'var(--text-light)' }}>
                    Klik langkah untuk menandai selesai
                  </span>
                </div>

                <div className="space-y-2">
                  {(activeJs.steps || []).map((stepText, idx) => {
                    const checked = jsState.checkedSteps?.includes(idx);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => toggleJobsheetStep(activeJs.id, idx, activeJs.steps.length)}
                        className="w-full text-left flex items-start gap-3 p-3.5 rounded-[10px] border cursor-pointer transition-all"
                        style={{
                          background: checked ? 'var(--k3-green-soft)' : 'var(--bg-surface)',
                          borderColor: checked ? 'var(--k3-green)' : 'var(--border-subtle)',
                        }}
                      >
                        <div className="mt-0.5 shrink-0" style={{ color: checked ? 'var(--k3-green-text)' : 'var(--text-light)' }}>
                          {checked ? <CheckSquare size={17} /> : <Square size={17} />}
                        </div>
                        <div className="flex-1 text-[13.5px] leading-relaxed" style={{ color: 'var(--text-main)' }}>
                          <strong className="tabular mr-1.5">Langkah {idx + 1}:</strong>
                          {stepText}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="text-[13px] font-extrabold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>
                  E. Data Hasil Pengukuran, Pemeriksaan &amp; Kesimpulan Praktikan
                </h3>
                <textarea
                  rows={4}
                  value={jsState.notes || ''}
                  onChange={(e) => saveJobsheetNote(activeJs.id, e.target.value)}
                  placeholder="Tuliskan hasil pengukuran aktual (mm / Nm / Volt / Bar), kondisi komponen dibanding batas servis, serta kesimpulan praktikum..."
                  className="textarea"
                />
              </div>

              <div
                className="grid grid-cols-2 gap-6 pt-6 mt-4 border-t text-center text-[12.5px]"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div>
                  <div style={{ color: 'var(--text-muted)' }}>Peserta Didik / Praktikan,</div>
                  <div className="h-14" />
                  <strong className="block underline" style={{ color: 'var(--text-main)' }}>
                    {userProfile.name}
                  </strong>
                  <span className="text-[11px] tabular" style={{ color: 'var(--text-muted)' }}>
                    NIS: {userProfile.nisNip}
                  </span>
                </div>
                <div>
                  <div style={{ color: 'var(--text-muted)' }}>Guru Produktif / Instruktur Bengkel,</div>
                  <div className="h-14" />
                  <strong className="block underline" style={{ color: 'var(--text-main)' }}>
                    ( ............................................ )
                  </strong>
                  <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    Paraf &amp; Nilai Kompetensi
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobsheetPage;
