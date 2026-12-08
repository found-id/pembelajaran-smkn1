import { useState, useMemo, useRef, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Plus, Edit2, Trash2, Save, X, Search, Download, Upload,
  ArrowUpRight, Maximize2, Minimize2, Crop, Image as ImageIcon,
  Copy, RotateCcw, Wrench, Layers, ClipboardCheck, ShieldCheck,
  FileCheck2, Settings2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { generateId, getCategoryLabel, getCategoryBadgeClass } from '../utils/helpers';
import {
  autoCropWhitespace,
  readAndCompressImageFile,
  DEFAULT_IMAGE_CONFIG,
} from '../utils/imageProcessor';
import ToolImage from '../components/ToolImage';
import Breadcrumb from '../components/Breadcrumb';
import {
  SimpleListEditor,
  CategoriesManager,
  JobsheetsManager,
  K3Manager,
  CbtBankManager,
  SystemSettingsManager,
  StudentResultsManager,
} from '../components/AdminSubEditors';

const LOCAL_TOOL_IMAGES = [
  '01_Kunci_Pas.png', '02_Kunci_Ring.png', '03_Kunci_Kombinasi.png', '04_Kunci_Socket.png',
  '05_Kunci_Torsi.png', '06_Kunci_Allen.png', '07_Obeng.png', '08_Palu.png',
  '09_Tang.png', '10_Kunci_Adjustable.png', '11_Bor_Listrik.jpeg', '12_Gerinda.jpeg',
  '13_Impact_Wrench.jpeg', '14_Orbital_Sander.jpeg', '15_Heat_Gun.jpeg', '16_Jangka_Sorong.png',
  '17_Mikrometer_Luar.png', '18_Dial_Indicator.png', '19_Cylinder_Bore_Gauge.png', '20_Multimeter_Digital.png',
  '21_Dongkrak_Hidrolik.jpeg', '22_Jack_Stand.jpeg', '23_Kompresor_Udara.jpeg', '24_Engine_Crane.jpeg',
  '25_Lift_Hidrolik.jpeg', '26_Tire_Changer.jpeg', '27_Bearing_Puller.jpeg', '28_Valve_Spring_Compressor.jpeg',
  '29_Compression_Tester.jpeg', '30_Oil_Filter_Wrench.jpeg', '31_Piston_Ring_Compressor.jpeg',
];

const defaultToolForm = {
  id: '',
  name: '',
  category: 'hand-tool',
  image: '',
  imageConfig: { ...DEFAULT_IMAGE_CONFIG },
  shortDescription: '',
  function: '',
  description: '',
  advantages: [],
  disadvantages: [],
  workingPrinciple: '',
  usageInstructions: [],
  maintenance: [],
  safetyTips: [],
  commonMistakes: [],
  interestingFacts: [],
  youtubeVideoId: '',
  relatedTools: [],
  quizQuestions: [],
};

const ToolQuizEditor = ({ questions = [], onChange }) => {
  const [qType, setQType] = useState('multiple-choice');
  const [qText, setQText] = useState('');
  const [opts, setOpts] = useState(['', '', '', '']);
  const [correctVal, setCorrectVal] = useState(0);
  const [explanation, setExplanation] = useState('');

  const handleAdd = () => {
    if (!qText.trim()) return;
    if (qType === 'multiple-choice' && opts.some((o) => !o.trim())) return;

    const newQ = {
      id: `q-${generateId()}`,
      type: qType,
      question: qText.trim(),
      ...(qType === 'multiple-choice' ? { options: opts.map((o) => o.trim()) } : {}),
      correctAnswer: qType === 'true-false' ? Boolean(correctVal) : Number(correctVal),
      explanation: explanation.trim(),
    };
    onChange([...questions, newQ]);
    setQText('');
    setOpts(['', '', '', '']);
    setCorrectVal(qType === 'true-false' ? true : 0);
    setExplanation('');
  };

  return (
    <div className="space-y-4">
      <div
        className="p-4 rounded-[12px] border space-y-3"
        style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex items-center justify-between gap-2">
          <strong className="text-[13px]" style={{ color: 'var(--text-main)' }}>
            Tambah Butir Soal Kuis Materi
          </strong>
          <select
            value={qType}
            onChange={(e) => {
              const next = e.target.value;
              setQType(next);
              setCorrectVal(next === 'true-false' ? true : 0);
            }}
            className="select !w-auto !py-1 !text-xs"
          >
            <option value="multiple-choice">Pilihan Ganda (A–D)</option>
            <option value="true-false">Benar / Salah</option>
          </select>
        </div>

        <div>
          <label className="form-label">Pertanyaan Evaluasi *</label>
          <input
            type="text"
            value={qText}
            onChange={(e) => setQText(e.target.value)}
            placeholder="Contoh: Mengapa kunci torsi harus dikembalikan ke angka minimum setelah dipakai?"
            className="input"
          />
        </div>

        {qType === 'multiple-choice' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {opts.map((opt, idx) => (
              <div key={idx}>
                <label className="form-label">Opsi {String.fromCharCode(65 + idx)}</label>
                <input
                  type="text"
                  value={opt}
                  onChange={(e) => {
                    const next = [...opts];
                    next[idx] = e.target.value;
                    setOpts(next);
                  }}
                  placeholder={`Jawaban ${String.fromCharCode(65 + idx)}`}
                  className="input"
                />
              </div>
            ))}
          </div>
        ) : null}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <label className="form-label">Kunci Jawaban Benar</label>
            {qType === 'multiple-choice' ? (
              <select
                value={Number(correctVal)}
                onChange={(e) => setCorrectVal(Number(e.target.value))}
                className="select"
              >
                <option value={0}>Pilihan A</option>
                <option value={1}>Pilihan B</option>
                <option value={2}>Pilihan C</option>
                <option value={3}>Pilihan D</option>
              </select>
            ) : (
              <select
                value={String(Boolean(correctVal))}
                onChange={(e) => setCorrectVal(e.target.value === 'true')}
                className="select"
              >
                <option value="true">BENAR</option>
                <option value="false">SALAH</option>
              </select>
            )}
          </div>
          <div>
            <label className="form-label">Penjelasan / Koreksi</label>
            <input
              type="text"
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              placeholder="Alasan teknis jawaban benar..."
              className="input"
            />
          </div>
        </div>

        <button type="button" onClick={handleAdd} className="btn btn-primary btn-sm">
          <Plus size={14} /> Tambahkan ke Soal Alat
        </button>
      </div>

      <div className="space-y-2">
        <div className="text-[12px] font-bold" style={{ color: 'var(--text-muted)' }}>
          Daftar Soal Aktif ({questions.length} Soal)
        </div>
        {questions.map((q, idx) => (
          <div
            key={q.id || idx}
            className="p-3 rounded-[10px] border flex items-start justify-between gap-3"
            style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="text-[12.5px]">
              <strong className="block mb-0.5" style={{ color: 'var(--text-main)' }}>
                {idx + 1}. {q.question}
              </strong>
              <span style={{ color: 'var(--text-muted)' }}>
                {q.type === 'true-false' ? 'Benar / Salah' : 'Pilihan Ganda'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onChange(questions.filter((_, i) => i !== idx))}
              className="btn btn-icon btn-sm btn-danger"
              title="Hapus soal"
            >
              <Trash2 size={13} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const AdminPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    allTools,
    customTools,
    deletedToolIds,
    allCategories,
    allJobsheets,
    k3Data,
    generalQuestions,
    quizPool,
    appSettings,
    globalImageSettings,
    updateAppSettings,
    updateGlobalImageSettings,
    addCustomTool,
    deleteTool,
    restoreDefaultTool,
    saveCategory,
    deleteCategory,
    saveJobsheet,
    deleteJobsheet,
    updateK3Section,
    saveGeneralQuestion,
    deleteGeneralQuestion,
    importFullBackup,
    resetAllCmsToDefault,
    sqlConnected,
    mysqlConnected,
    sqlSyncing,
    lastSqlSync,
    syncAllToSql,
    adminToken,
    verifyAndSaveAdminToken,
    showToast,
    askConfirm,
  } = useApp();

  // Studio Section Tab
  const initialSection = searchParams.get('section') || 'tools';
  const [activeSection, setActiveSection] = useState(initialSection);

  // Tools Table Filters
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [sourceFilter, setSourceFilter] = useState('all');

  // Tool Studio Editor State
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editorFullscreen, setEditorFullscreen] = useState(true); // Default Fullscreen Split-Preview for smooth editing!
  const [drawerTab, setDrawerTab] = useState('basic'); // basic | image | sop | quiz
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState(defaultToolForm);
  const [isDirty, setIsDirty] = useState(false);
  const [croppingBusy, setCroppingBusy] = useState(false);

  const backupInputRef = useRef(null);
  const imageUploadRef = useRef(null);

  // Open tool editor automatically if navigated with ?editTool=<id>
  useEffect(() => {
    const editToolId = searchParams.get('editTool');
    if (editToolId) {
      const target = allTools.find((t) => t.id === editToolId);
      if (target) {
        setActiveSection('tools');
        setForm({
          ...defaultToolForm,
          ...target,
          imageConfig: {
            ...DEFAULT_IMAGE_CONFIG,
            ...globalImageSettings,
            ...(target.imageConfig || {}),
          },
        });
        setEditMode(true);
        setDrawerTab('image');
        setIsDirty(false);
        setDrawerOpen(true);
      }
      const next = new URLSearchParams(searchParams);
      next.delete('editTool');
      setSearchParams(next, { replace: true });
    }
  }, [searchParams, allTools, globalImageSettings, setSearchParams]);

  const filteredTools = useMemo(() => {
    return allTools.filter((t) => {
      if (catFilter !== 'all' && t.category !== catFilter) return false;
      const isCustom = customTools.some((ct) => ct.id === t.id);
      if (sourceFilter === 'custom' && !isCustom) return false;
      if (sourceFilter === 'builtin' && isCustom) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          t.name.toLowerCase().includes(q) ||
          t.shortDescription.toLowerCase().includes(q) ||
          t.function?.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [allTools, customTools, catFilter, sourceFilter, search]);

  const openNewTool = () => {
    setForm({
      ...defaultToolForm,
      id: `alat-${generateId()}`,
      category: allCategories[0]?.id || 'hand-tool',
      imageConfig: { ...DEFAULT_IMAGE_CONFIG, ...globalImageSettings },
    });
    setEditMode(false);
    setDrawerTab('basic');
    setIsDirty(false);
    setDrawerOpen(true);
  };

  const openEditTool = (tool, startTab = 'basic') => {
    setForm({
      ...defaultToolForm,
      ...tool,
      imageConfig: {
        ...DEFAULT_IMAGE_CONFIG,
        ...globalImageSettings,
        ...(tool.imageConfig || {}),
      },
    });
    setEditMode(true);
    setDrawerTab(startTab);
    setIsDirty(false);
    setDrawerOpen(true);
  };

  const handleDuplicateTool = (tool) => {
    const copy = {
      ...tool,
      id: `${tool.id}-copy-${generateId()}`,
      name: `${tool.name} (Salinan)`,
    };
    addCustomTool(copy);
  };

  const updateField = (key, val) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    setIsDirty(true);
  };

  const updateImgCfg = (patch) => {
    setForm((prev) => ({
      ...prev,
      imageConfig: {
        ...DEFAULT_IMAGE_CONFIG,
        ...(prev.imageConfig || {}),
        ...patch,
      },
    }));
    setIsDirty(true);
  };

  const handleUploadImageFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readAndCompressImageFile(file);
      updateField('image', dataUrl);
      showToast('Gambar berhasil dimuat dari perangkat', 'success');
    } catch {
      showToast('Gagal memuat file gambar', 'error');
    }
    e.target.value = '';
  };

  const handleBakePermanentAutoCrop = async () => {
    if (!form.image) return;
    setCroppingBusy(true);
    try {
      const croppedUrl = await autoCropWhitespace(
        form.image,
        form.imageConfig?.tolerance ?? 28,
        0.03
      );
      setForm((prev) => ({
        ...prev,
        image: croppedUrl,
        imageConfig: {
          ...(prev.imageConfig || DEFAULT_IMAGE_CONFIG),
          autoCrop: false,
          scale: 100,
          posX: 50,
          posY: 50,
        },
      }));
      setIsDirty(true);
      showToast('Ruang kosong gambar berhasil dipotong permanen', 'success');
    } finally {
      setCroppingBusy(false);
    }
  };

  const handleSaveTool = () => {
    if (!form.name.trim() || !form.shortDescription.trim()) {
      showToast('Nama peralatan dan deskripsi ringkas wajib diisi', 'error');
      setDrawerTab('basic');
      return;
    }
    addCustomTool({ ...form });
    setDrawerOpen(false);
    setIsDirty(false);
  };

  const handleDeleteTool = async (tool) => {
    const ok = await askConfirm({
      title: `Hapus "${tool.name}"?`,
      message: `Item "${tool.name}" akan dihapus dari katalog materi. Anda selalu dapat memulihkannya lewat menu Pengaturan Sistem bila diperlukan.`,
      okLabel: 'Ya, Hapus Alat',
      cancelLabel: 'Batal',
      tone: 'danger',
    });
    if (ok) deleteTool(tool.id);
  };

  const handleExportFullBackup = () => {
    const backup = {
      exportedAt: new Date().toISOString(),
      version: '2.0',
      appSettings,
      globalImageSettings,
      categories: allCategories,
      customTools,
      deletedToolIds,
      jobsheets: allJobsheets,
      k3Data,
      generalQuestions,
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ototools-full-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Full Backup JSON berhasil diunduh', 'success');
  };

  const handleImportBackup = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(String(ev.target?.result || '{}'));
        importFullBackup(parsed);
      } catch {
        showToast('Format file JSON tidak valid', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const studioSections = [
    { id: 'tools', label: `Peralatan & Gambar (${allTools.length})`, icon: Wrench },
    { id: 'categories', label: `Kategori (${allCategories.length})`, icon: Layers },
    { id: 'jobsheets', label: `LKPD (${allJobsheets.length})`, icon: ClipboardCheck },
    { id: 'k3', label: 'K3LH & Torsi', icon: ShieldCheck },
    { id: 'cbt', label: `Bank Soal CBT (${quizPool.length})`, icon: FileCheck2 },
    { id: 'results', label: 'Nilai Siswa (Realtime)', icon: FileCheck2 },
    { id: 'settings', label: 'Pengaturan Sistem', icon: Settings2 },
  ];

  return (
    <div className="space-y-5">
      <Breadcrumb items={[{ label: 'Studio Manajemen Konten Guru', to: '/admin' }]} />

      {/* Top Studio Header */}
      <div className="dash-toolbar anim-fade-up">
        <div className="dash-toolbar-title">
          <div className="flex items-center gap-2 mb-1">
            <span className="badge badge-warning">Studio Manajemen Guru (Full CRUD)</span>
            <span className="badge badge-accent">Auto-Crop &amp; Fullscreen Editor</span>
          </div>
          <h1>Pusat Kendali Materi, Gambar, Kategori, LKPD &amp; CBT</h1>
          <p>
            Seluruh perubahan materi, pemotongan gambar otomatis, kategori, hingga soal ujian tersinkron di seluruh halaman.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={backupInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportBackup}
            className="hidden"
          />
          <button type="button" onClick={() => backupInputRef.current?.click()} className="btn btn-sm">
            <Upload size={13} /> Impor Backup JSON
          </button>
          <button type="button" onClick={handleExportFullBackup} className="btn btn-sm">
            <Download size={13} /> Ekspor Full Backup
          </button>
          {activeSection === 'tools' && (
            <button type="button" onClick={openNewTool} className="btn btn-primary">
              <Plus size={15} /> Tambah Alat Baru
            </button>
          )}
        </div>
      </div>

      {/* 6 Main CMS Navigation Tabs */}
      <div
        className="p-1.5 rounded-[13px] border flex items-center gap-1 overflow-x-auto whitespace-nowrap"
        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        {studioSections.map((sec) => {
          const Icon = sec.icon;
          const active = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => setActiveSection(sec.id)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[9px] text-[12.8px] font-bold border-none cursor-pointer transition-all"
              style={{
                background: active ? 'var(--accent)' : 'transparent',
                color: active ? '#ffffff' : 'var(--text-secondary)',
                boxShadow: active ? 'var(--shadow-accent)' : 'none',
              }}
            >
              <Icon size={14} />
              <span>{sec.label}</span>
            </button>
          );
        })}
      </div>

      {/* ==================== SECTION 1: TOOLS & IMAGE STUDIO ==================== */}
      {activeSection === 'tools' && (
        <div className="space-y-4">
          {/* Global Image Framing & Auto-Crop Control Bar */}
          <div className="panel">
            <div className="panel-body py-3.5 px-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="kpi-icon-pill">
                  <Crop size={16} />
                </div>
                <div>
                  <strong className="block text-[13.5px]" style={{ color: 'var(--text-main)' }}>
                    Pengaturan Bingkai &amp; Auto-Crop Gambar Global
                  </strong>
                  <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                    Hilangkan ruang kosong putih pada seluruh gambar alat secara otomatis atau atur per item di tombol Gambar.
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <label
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[9px] border text-[12.5px] font-bold cursor-pointer"
                  style={{
                    background: globalImageSettings.autoCrop ? 'var(--k3-green-soft)' : 'var(--bg-subtle)',
                    borderColor: globalImageSettings.autoCrop ? 'var(--k3-green)' : 'var(--border-subtle)',
                    color: globalImageSettings.autoCrop ? 'var(--k3-green-text)' : 'var(--text-main)',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={Boolean(globalImageSettings.autoCrop)}
                    onChange={(e) => updateGlobalImageSettings({ autoCrop: e.target.checked })}
                  />
                  <span>Auto-Crop Ruang Kosong (Semua Alat)</span>
                </label>

                <select
                  value={globalImageSettings.fit || 'contain'}
                  onChange={(e) => updateGlobalImageSettings({ fit: e.target.value })}
                  className="select !w-auto !py-1.5 !text-xs"
                  title="Mode Fit Gambar Default"
                >
                  <option value="contain">Mode Utuh (Contain)</option>
                  <option value="cover">Mode Penuh (Cover)</option>
                </select>

                <div className="flex items-center gap-1.5 text-xs">
                  <span style={{ color: 'var(--text-muted)' }}>Padding:</span>
                  <input
                    type="range"
                    min={0}
                    max={28}
                    value={globalImageSettings.padding ?? 10}
                    onChange={(e) => updateGlobalImageSettings({ padding: Number(e.target.value) }, true)}
                    className="w-20 accent-[var(--accent)]"
                  />
                  <span className="tabular font-bold w-8">{globalImageSettings.padding ?? 10}px</span>
                </div>
              </div>
            </div>
          </div>

          {/* Filter & Search Toolbar */}
          <div className="table-toolbar attached">
            <div className="flex flex-wrap items-center gap-2.5 flex-1">
              <div className="relative flex-1 min-w-[200px] max-w-sm">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-light)' }} />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari nama alat atau fungsi..."
                  className="input !pl-9 !py-2"
                />
              </div>

              <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="select !w-auto !py-2">
                <option value="all">Semua Kategori ({allTools.length})</option>
                {allCategories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>

              <select value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value)} className="select !w-auto !py-2">
                <option value="all">Semua Status</option>
                <option value="builtin">Standar Kurikulum</option>
                <option value="custom">Kustom / Diedit Guru</option>
              </select>
            </div>

            <span className="text-xs font-semibold tabular" style={{ color: 'var(--text-muted)' }}>
              {filteredTools.length} Item Ditampilkan
            </span>
          </div>

          {/* Tools Data Table */}
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>No</th>
                  <th>Pratinjau &amp; Nama Alat</th>
                  <th>Kategori</th>
                  <th>Mode Gambar</th>
                  <th>Kuis</th>
                  <th>Status</th>
                  <th className="text-right">Aksi CRUD</th>
                </tr>
              </thead>
              <tbody>
                {filteredTools.map((tool, idx) => {
                  const isCustom = customTools.some((ct) => ct.id === tool.id);
                  const effAutoCrop = tool.imageConfig?.autoCrop ?? globalImageSettings.autoCrop;
                  return (
                    <tr key={tool.id}>
                      <td className="tabular">{idx + 1}</td>
                      <td>
                        <div className="flex items-center gap-3">
                          <div
                            className="w-12 h-10 rounded-[7px] overflow-hidden shrink-0 border cursor-pointer"
                            style={{ borderColor: 'var(--border-subtle)' }}
                            onClick={() => openEditTool(tool, 'image')}
                            title="Klik untuk atur gambar & auto-crop"
                          >
                            <ToolImage tool={tool} configOverride={{ padding: 2 }} />
                          </div>
                          <div className="min-w-0">
                            <strong className="block text-[13px] truncate max-w-[240px]" style={{ color: 'var(--text-main)' }}>
                              {tool.name}
                            </strong>
                            <span className="text-[11px] truncate block max-w-[240px]" style={{ color: 'var(--text-muted)' }}>
                              {tool.shortDescription}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className={`badge ${getCategoryBadgeClass(tool.category, allCategories)}`}>
                          {getCategoryLabel(tool.category, allCategories)}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          onClick={() => openEditTool(tool, 'image')}
                          className={`badge cursor-pointer border-none ${effAutoCrop ? 'badge-success' : 'badge-neutral'}`}
                        >
                          <Crop size={10} />
                          <span>{effAutoCrop ? 'Auto-Crop Aktif' : tool.imageConfig?.fit === 'cover' ? 'Cover' : 'Contain'}</span>
                        </button>
                      </td>
                      <td className="tabular font-semibold">{tool.quizQuestions?.length || 0} Soal</td>
                      <td>
                        {isCustom ? (
                          <span className="badge badge-accent">Diedit Guru</span>
                        ) : (
                          <span className="badge badge-neutral">Standar</span>
                        )}
                      </td>
                      <td className="text-right">
                        <div className="inline-flex items-center gap-1">
                          <Link to={`/alat/${tool.id}`} className="btn btn-icon btn-sm" title="Lihat Halaman">
                            <ArrowUpRight size={13} />
                          </Link>
                          <button
                            type="button"
                            onClick={() => openEditTool(tool, 'image')}
                            className="btn btn-sm"
                            title="Atur Gambar & Auto-Crop"
                          >
                            <ImageIcon size={12} /> Gambar
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditTool(tool, 'basic')}
                            className="btn btn-sm btn-primary"
                            title="Edit Seluruh Materi & Kuis"
                          >
                            <Edit2 size={12} /> Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDuplicateTool(tool)}
                            className="btn btn-icon btn-sm"
                            title="Duplikat Alat"
                          >
                            <Copy size={12} />
                          </button>
                          {isCustom && (
                            <button
                              type="button"
                              onClick={() => restoreDefaultTool(tool.id)}
                              className="btn btn-icon btn-sm"
                              title="Kembalikan ke Bawaan"
                            >
                              <RotateCcw size={12} />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleDeleteTool(tool)}
                            className="btn btn-icon btn-sm btn-danger"
                            title="Hapus Alat"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="table-footer">
            <span>Menampilkan {filteredTools.length} dari {allTools.length} peralatan aktif</span>
            <span>Klik tombol "Gambar" atau "Edit" untuk membuka Studio Editor Layar Penuh</span>
          </div>
        </div>
      )}

      {/* ==================== SECTION 2: CATEGORIES ==================== */}
      {activeSection === 'categories' && (
        <CategoriesManager
          categories={allCategories}
          allTools={allTools}
          onSave={saveCategory}
          onDelete={deleteCategory}
          askConfirm={askConfirm}
          showToast={showToast}
        />
      )}

      {/* ==================== SECTION 3: JOBSHEETS ==================== */}
      {activeSection === 'jobsheets' && (
        <JobsheetsManager
          jobsheets={allJobsheets}
          categories={allCategories}
          allTools={allTools}
          onSave={saveJobsheet}
          onDelete={deleteJobsheet}
          askConfirm={askConfirm}
          showToast={showToast}
        />
      )}

      {/* ==================== SECTION 4: K3LH & TORQUE ==================== */}
      {activeSection === 'k3' && (
        <K3Manager
          k3Data={k3Data}
          onUpdateSection={updateK3Section}
          askConfirm={askConfirm}
          showToast={showToast}
        />
      )}

      {/* ==================== SECTION 5: CBT EXAM BANK ==================== */}
      {activeSection === 'cbt' && (
        <CbtBankManager
          generalQuestions={generalQuestions}
          quizPoolCount={quizPool.length}
          appSettings={appSettings}
          onUpdateAppSettings={updateAppSettings}
          onSaveQuestion={saveGeneralQuestion}
          onDeleteQuestion={deleteGeneralQuestion}
          askConfirm={askConfirm}
          showToast={showToast}
        />
      )}

      {/* ==================== SECTION 5b: REALTIME STUDENT RESULTS ==================== */}
      {activeSection === 'results' && (
        <StudentResultsManager
          kkm={appSettings.kkm ?? 75}
          mysqlConnected={mysqlConnected}
          adminToken={adminToken}
          showToast={showToast}
        />
      )}

      {/* ==================== SECTION 6: SYSTEM SETTINGS ==================== */}
      {activeSection === 'settings' && (
        <SystemSettingsManager
          appSettings={appSettings}
          onUpdateAppSettings={updateAppSettings}
          onResetAllCms={resetAllCmsToDefault}
          sqlConnected={sqlConnected}
          mysqlConnected={mysqlConnected}
          sqlSyncing={sqlSyncing}
          lastSqlSync={lastSqlSync}
          onSyncAllToSql={syncAllToSql}
          adminToken={adminToken}
          onVerifyAdminToken={verifyAndSaveAdminToken}
          askConfirm={askConfirm}
        />
      )}

      {/* ==================== FULLSCREEN / DRAWER TOOL STUDIO EDITOR ==================== */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-[95] flex justify-end"
          style={{ background: 'rgba(15, 23, 42, 0.5)', backdropFilter: 'blur(4px)' }}
          onClick={(e) => e.target === e.currentTarget && setDrawerOpen(false)}
        >
          <div
            className={`flex flex-col border-l shadow-2xl transition-all duration-200 ${editorFullscreen ? 'w-screen h-screen max-w-none border-l-0' : 'w-full max-w-[740px] h-full'
              }`}
            style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            {/* Studio Header */}
            <div
              className="px-6 py-3.5 border-b flex items-center justify-between gap-3 shrink-0"
              style={{ borderColor: 'var(--border-light)' }}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="badge badge-accent">{editMode ? 'Mode Edit' : 'Alat Baru'}</span>
                <h3 className="text-[16px] font-extrabold truncate m-0" style={{ color: 'var(--text-main)' }}>
                  {form.name || 'Materi Peralatan Baru'}
                </h3>
                {isDirty && <span className="badge badge-warning">Belum disimpan</span>}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setEditorFullscreen((f) => !f)}
                  className="btn btn-sm"
                  title={editorFullscreen ? 'Kecilkan ke Panel Samping' : 'Perluas ke Studio Layar Penuh'}
                >
                  {editorFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
                  <span>{editorFullscreen ? 'Mode Panel' : 'Fullscreen Studio'}</span>
                </button>
                <button type="button" onClick={() => setDrawerOpen(false)} className="btn btn-icon btn-sm">
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Sub-Tabs */}
            <div
              className="px-6 py-2.5 border-b flex items-center gap-2 overflow-x-auto shrink-0"
              style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-light)' }}
            >
              {[
                { id: 'basic', label: '1. Informasi & Materi' },
                { id: 'image', label: '2. Gambar & Auto-Crop' },
                { id: 'sop', label: '3. SOP, K3LH & Perawatan' },
                { id: 'quiz', label: `4. Soal Kuis (${form.quizQuestions?.length || 0})` },
              ].map((tb) => (
                <button
                  key={tb.id}
                  type="button"
                  onClick={() => setDrawerTab(tb.id)}
                  className={`pill-btn ${drawerTab === tb.id ? 'active' : ''}`}
                >
                  {tb.label}
                </button>
              ))}
            </div>

            {/* Studio Body (Split Screen when Fullscreen!) */}
            <div className="flex-1 overflow-hidden flex flex-col lg:flex-row">
              {/* Left Form Area */}
              <div className="flex-1 overflow-y-auto p-6">
                <div className={editorFullscreen ? 'max-w-3xl mx-auto' : ''}>
                  {drawerTab === 'basic' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="form-label">Nama Peralatan *</label>
                          <input
                            type="text"
                            value={form.name}
                            onChange={(e) => updateField('name', e.target.value)}
                            placeholder="Misal: Kunci Torsi (Torque Wrench)"
                            className="input"
                          />
                        </div>
                        <div>
                          <label className="form-label">Kategori Kurikulum *</label>
                          <select
                            value={form.category}
                            onChange={(e) => updateField('category', e.target.value)}
                            className="select"
                          >
                            {allCategories.map((c) => (
                              <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="form-label">Deskripsi Ringkas (Kartu Katalog) *</label>
                          <input
                            type="text"
                            value={form.shortDescription}
                            onChange={(e) => updateField('shortDescription', e.target.value)}
                            placeholder="Ringkasan 1 kalimat..."
                            className="input"
                          />
                        </div>
                        <div>
                          <label className="form-label">ID Video YouTube</label>
                          <input
                            type="text"
                            value={form.youtubeVideoId || ''}
                            onChange={(e) => updateField('youtubeVideoId', e.target.value)}
                            placeholder="Contoh: JdHhWRBvOhc"
                            className="input tabular"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="form-label">Fungsi Utama Peralatan</label>
                        <textarea
                          rows={2}
                          value={form.function || ''}
                          onChange={(e) => updateField('function', e.target.value)}
                          className="textarea"
                        />
                      </div>

                      <div>
                        <label className="form-label">Deskripsi &amp; Spesifikasi Teknis Lengkap</label>
                        <textarea
                          rows={4}
                          value={form.description || ''}
                          onChange={(e) => updateField('description', e.target.value)}
                          className="textarea"
                        />
                      </div>

                      <div>
                        <label className="form-label">Prinsip Kerja Mekanis / Fisika</label>
                        <textarea
                          rows={3}
                          value={form.workingPrinciple || ''}
                          onChange={(e) => updateField('workingPrinciple', e.target.value)}
                          className="textarea"
                        />
                      </div>
                    </div>
                  )}

                  {drawerTab === 'image' && (
                    <div className="space-y-5">
                      {/* Source Selection */}
                      <div className="panel p-4 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <strong className="text-[13.5px]">Sumber Gambar Peralatan</strong>
                          <div className="flex items-center gap-2">
                            <input
                              ref={imageUploadRef}
                              type="file"
                              accept="image/*"
                              onChange={handleUploadImageFile}
                              className="hidden"
                            />
                            <button
                              type="button"
                              onClick={() => imageUploadRef.current?.click()}
                              className="btn btn-sm btn-primary"
                            >
                              <Upload size={13} /> Upload File Gambar
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="form-label">Pilih Cepat dari Koleksi Lokal (31 Gambar)</label>
                            <select
                              value={
                                form.image?.startsWith('/images/tools/')
                                  ? form.image.replace('/images/tools/', '')
                                  : ''
                              }
                              onChange={(e) => {
                                if (e.target.value) {
                                  updateField('image', `/images/tools/${e.target.value}`);
                                }
                              }}
                              className="select"
                            >
                              <option value="">-- Pilih Gambar Bengkel Lokal --</option>
                              {LOCAL_TOOL_IMAGES.map((fn) => (
                                <option key={fn} value={fn}>{fn}</option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="form-label">URL / Path Gambar Manual</label>
                            <input
                              type="text"
                              value={form.image?.startsWith('data:') ? '(Gambar Upload / Hasil Crop Tersimpan)' : form.image || ''}
                              onChange={(e) => {
                                if (!e.target.value.startsWith('(Gambar')) {
                                  updateField('image', e.target.value);
                                }
                              }}
                              placeholder="/images/tools/01_Kunci_Pas.png atau https://..."
                              className="input"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Auto-Crop & Framing Controls */}
                      <div className="panel p-4 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <strong className="block text-[13.5px]">Auto-Crop Ruang Kosong &amp; Penyesuaian Fleksibel</strong>
                            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                              Hilangkan area kosong di tepi gambar atau sesuaikan perbesaran &amp; posisi secara presisi.
                            </span>
                          </div>
                          <button
                            type="button"
                            disabled={!form.image || croppingBusy}
                            onClick={handleBakePermanentAutoCrop}
                            className="btn btn-sm btn-primary"
                          >
                            <Crop size={13} />
                            <span>{croppingBusy ? 'Memotong...' : 'Potong Permanen Ruang Kosong'}</span>
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <label
                            className="flex items-center justify-between p-3 rounded-[10px] border cursor-pointer"
                            style={{
                              background: form.imageConfig?.autoCrop ? 'var(--k3-green-soft)' : 'var(--bg-subtle)',
                              borderColor: form.imageConfig?.autoCrop ? 'var(--k3-green)' : 'var(--border-subtle)',
                            }}
                          >
                            <div>
                              <strong className="block text-[12.8px]">Auto-Crop Dinamis</strong>
                              <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                                Otomatis rapatkan batas objek
                              </span>
                            </div>
                            <input
                              type="checkbox"
                              checked={Boolean(form.imageConfig?.autoCrop)}
                              onChange={(e) => updateImgCfg({ autoCrop: e.target.checked })}
                            />
                          </label>

                          <div>
                            <label className="form-label">
                              Sensitivitas Deteksi Tepi ({form.imageConfig?.tolerance ?? 28})
                            </label>
                            <input
                              type="range"
                              min={10}
                              max={65}
                              value={form.imageConfig?.tolerance ?? 28}
                              onChange={(e) => updateImgCfg({ tolerance: Number(e.target.value) })}
                              className="w-full accent-[var(--accent)]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t" style={{ borderColor: 'var(--border-light)' }}>
                          <div>
                            <label className="form-label">Mode Proporsi Gambar</label>
                            <select
                              value={form.imageConfig?.fit || 'contain'}
                              onChange={(e) => updateImgCfg({ fit: e.target.value })}
                              className="select"
                            >
                              <option value="contain">Utuh Tidak Terpotong (Contain)</option>
                              <option value="cover">Penuhi Bingkai (Cover)</option>
                            </select>
                          </div>

                          <div>
                            <label className="form-label">Warna Latar Bingkai</label>
                            <select
                              value={form.imageConfig?.bg || '#ffffff'}
                              onChange={(e) => updateImgCfg({ bg: e.target.value })}
                              className="select"
                            >
                              <option value="#ffffff">Putih Bersih (#FFFFFF)</option>
                              <option value="subtle">Abu-abu Halus Tema</option>
                              <option value="#f8fafc">Slate Terang (#F8FAFC)</option>
                              <option value="#0f172a">Gelap Kontras (#0F172A)</option>
                              <option value="transparent">Transparan</option>
                            </select>
                          </div>

                          <div>
                            <label className="form-label flex justify-between">
                              <span>Perbesaran / Zoom</span>
                              <strong className="tabular">{form.imageConfig?.scale ?? 100}%</strong>
                            </label>
                            <input
                              type="range"
                              min={50}
                              max={220}
                              value={form.imageConfig?.scale ?? 100}
                              onChange={(e) => updateImgCfg({ scale: Number(e.target.value) })}
                              className="w-full accent-[var(--accent)]"
                            />
                          </div>

                          <div>
                            <label className="form-label flex justify-between">
                              <span>Ruang Tepi (Padding)</span>
                              <strong className="tabular">{form.imageConfig?.padding ?? 10} px</strong>
                            </label>
                            <input
                              type="range"
                              min={0}
                              max={40}
                              value={form.imageConfig?.padding ?? 10}
                              onChange={(e) => updateImgCfg({ padding: Number(e.target.value) })}
                              className="w-full accent-[var(--accent)]"
                            />
                          </div>

                          <div>
                            <label className="form-label flex justify-between">
                              <span>Posisi Horizontal (X)</span>
                              <strong className="tabular">{form.imageConfig?.posX ?? 50}%</strong>
                            </label>
                            <input
                              type="range"
                              min={0}
                              max={100}
                              value={form.imageConfig?.posX ?? 50}
                              onChange={(e) => updateImgCfg({ posX: Number(e.target.value) })}
                              className="w-full accent-[var(--accent)]"
                            />
                          </div>

                          <div>
                            <label className="form-label flex justify-between">
                              <span>Posisi Vertikal (Y)</span>
                              <strong className="tabular">{form.imageConfig?.posY ?? 50}%</strong>
                            </label>
                            <input
                              type="range"
                              min={0}
                              max={100}
                              value={form.imageConfig?.posY ?? 50}
                              onChange={(e) => updateImgCfg({ posY: Number(e.target.value) })}
                              className="w-full accent-[var(--accent)]"
                            />
                          </div>
                        </div>

                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={() => updateImgCfg({ ...DEFAULT_IMAGE_CONFIG })}
                            className="btn btn-sm"
                          >
                            <RotateCcw size={12} /> Reset Pengaturan Bingkai
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {drawerTab === 'sop' && (
                    <div className="space-y-4">
                      <SimpleListEditor
                        label="Langkah Penggunaan (SOP)"
                        items={form.usageInstructions || []}
                        onChange={(v) => updateField('usageInstructions', v)}
                      />
                      <SimpleListEditor
                        label="Aturan Keselamatan Kerja (K3LH)"
                        items={form.safetyTips || []}
                        onChange={(v) => updateField('safetyTips', v)}
                      />
                      <SimpleListEditor
                        label="Kelebihan Alat"
                        items={form.advantages || []}
                        onChange={(v) => updateField('advantages', v)}
                      />
                      <SimpleListEditor
                        label="Keterbatasan / Kekurangan"
                        items={form.disadvantages || []}
                        onChange={(v) => updateField('disadvantages', v)}
                      />
                      <SimpleListEditor
                        label="Perawatan & Penyimpanan (5R)"
                        items={form.maintenance || []}
                        onChange={(v) => updateField('maintenance', v)}
                      />
                      <SimpleListEditor
                        label="Kesalahan Umum Siswa"
                        items={form.commonMistakes || []}
                        onChange={(v) => updateField('commonMistakes', v)}
                      />
                      <SimpleListEditor
                        label="Wawasan / Fakta Industri"
                        items={form.interestingFacts || []}
                        onChange={(v) => updateField('interestingFacts', v)}
                      />
                    </div>
                  )}

                  {drawerTab === 'quiz' && (
                    <ToolQuizEditor
                      questions={form.quizQuestions || []}
                      onChange={(v) => updateField('quizQuestions', v)}
                    />
                  )}
                </div>
              </div>

              {/* Right Live Preview Panel (Shown in Fullscreen Studio or Image Tab!) */}
              <div
                className={`${editorFullscreen ? 'lg:w-[400px] xl:w-[440px] border-t lg:border-t-0 lg:border-l' : drawerTab === 'image' ? 'border-t' : 'hidden'
                  } p-5 overflow-y-auto shrink-0 space-y-4`}
                style={{ background: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
              >
                <div className="text-[11px] font-extrabold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  Live Preview Tampilan Kartu Katalog
                </div>

                {/* Simulated ToolCard */}
                <div
                  className="rounded-[15px] border overflow-hidden max-w-[310px] mx-auto"
                  style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', boxShadow: 'var(--shadow-sm)' }}
                >
                  <div className="h-48 border-b overflow-hidden" style={{ borderColor: 'var(--border-light)' }}>
                    <ToolImage tool={form} className="w-full h-full" />
                  </div>
                  <div className="p-4">
                    <span className={`badge ${getCategoryBadgeClass(form.category, allCategories)} mb-2`}>
                      {getCategoryLabel(form.category, allCategories)}
                    </span>
                    <div className="font-bold text-[14px] mb-1" style={{ color: 'var(--text-main)' }}>
                      {form.name || 'Nama Peralatan'}
                    </div>
                    <p className="text-[12px] m-0 line-clamp-2" style={{ color: 'var(--text-muted)' }}>
                      {form.shortDescription || 'Deskripsi singkat peralatan akan tampil di sini.'}
                    </p>
                  </div>
                </div>

                {editorFullscreen && (
                  <>
                    <div className="text-[11px] font-extrabold uppercase tracking-wider pt-2" style={{ color: 'var(--text-muted)' }}>
                      Live Preview Banner Halaman Detail
                    </div>
                    <div
                      className="rounded-[14px] border overflow-hidden"
                      style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                    >
                      <div className="h-56 overflow-hidden">
                        <ToolImage tool={form} className="w-full h-full" />
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Studio Footer */}
            <div
              className="px-6 py-3.5 border-t flex items-center justify-between gap-3 shrink-0"
              style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-light)' }}
            >
              <span className="text-xs hidden sm:inline" style={{ color: 'var(--text-muted)' }}>
                Tip: Gunakan mode Fullscreen Studio untuk melihat perubahan gambar secara langsung.
              </span>
              <div className="flex items-center gap-2 ml-auto">
                <button type="button" onClick={() => setDrawerOpen(false)} className="btn">
                  Batal
                </button>
                <button type="button" onClick={handleSaveTool} className="btn btn-primary">
                  <Save size={14} /> Simpan Materi &amp; Gambar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
