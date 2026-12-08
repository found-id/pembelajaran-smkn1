import { useState, useEffect, useCallback } from 'react';
import {
  Plus, Edit2, Trash2, Save, X, Maximize2, Minimize2, RotateCcw,
  Database, RefreshCw, CheckCircle2, CloudOff, KeyRound, Activity, Download, Users
} from 'lucide-react';
import { generateId, slugify } from '../utils/helpers';
import { sqlApiRequest } from '../lib/sqlClient';

// Reusable Modal / Fullscreen Studio Wrapper for Sub-Editors
export const StudioModal = ({
  open,
  title,
  subtitle,
  fullscreen,
  onToggleFullscreen,
  onClose,
  onSave,
  saveLabel = 'Simpan Perubahan',
  children,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-end"
      style={{ background: 'rgba(15, 23, 42, 0.48)', backdropFilter: 'blur(4px)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className={`flex flex-col border-l shadow-2xl transition-all duration-200 ${
          fullscreen ? 'w-screen h-screen max-w-none border-l-0' : 'w-full max-w-[680px] h-full'
        }`}
        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        <div
          className="px-6 py-4 border-b flex items-center justify-between gap-3 shrink-0"
          style={{ borderColor: 'var(--border-light)' }}
        >
          <div className="min-w-0">
            <h3 className="text-[16px] font-extrabold truncate" style={{ color: 'var(--text-main)' }}>
              {title}
            </h3>
            {subtitle && (
              <p className="text-[12px] truncate m-0" style={{ color: 'var(--text-muted)' }}>
                {subtitle}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleFullscreen}
              className="btn btn-sm"
              title={fullscreen ? 'Kecilkan ke Mode Panel Samping' : 'Perluas ke Layar Penuh (Fullscreen)'}
            >
              {fullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
              <span className="hidden sm:inline">{fullscreen ? 'Mode Panel' : 'Fullscreen'}</span>
            </button>
            <button type="button" onClick={onClose} className="btn btn-icon btn-sm" title="Tutup">
              <X size={15} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className={fullscreen ? 'max-w-4xl mx-auto' : ''}>{children}</div>
        </div>

        <div
          className="px-6 py-3.5 border-t flex items-center justify-end gap-2.5 shrink-0"
          style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-light)' }}
        >
          <button type="button" onClick={onClose} className="btn">
            Batal
          </button>
          <button type="button" onClick={onSave} className="btn btn-primary">
            <Save size={14} /> {saveLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

// Simple Reusable String Array Input
export const SimpleListEditor = ({ label, items = [], onChange, placeholder }) => {
  const [val, setVal] = useState('');
  const add = () => {
    if (!val.trim()) return;
    onChange([...items, val.trim()]);
    setVal('');
  };
  return (
    <div>
      <label className="form-label">{label}</label>
      <div className="flex gap-2 mb-2">
        <input
          type="text"
          value={val}
          onChange={(e) => setVal(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              add();
            }
          }}
          placeholder={placeholder || 'Ketik item lalu tekan Enter...'}
          className="input"
        />
        <button type="button" onClick={add} className="btn shrink-0">
          <Plus size={14} /> Tambah
        </button>
      </div>
      {items.length > 0 && (
        <div className="space-y-1.5">
          {items.map((txt, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between gap-2 px-3 py-2 rounded-[8px] border text-[12.5px]"
              style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-light)' }}
            >
              <span className="flex-1" style={{ color: 'var(--text-main)' }}>
                <strong className="tabular mr-1.5">{idx + 1}.</strong>
                {txt}
              </span>
              <button
                type="button"
                onClick={() => onChange(items.filter((_, i) => i !== idx))}
                className="btn btn-icon btn-sm !w-6 !h-6"
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ==================== 1. CATEGORIES MANAGER ==================== */
export const CategoriesManager = ({
  categories,
  allTools,
  onSave,
  onDelete,
  askConfirm,
  showToast,
}) => {
  const [open, setOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [form, setForm] = useState({
    id: '',
    code: 'MOD-06',
    name: '',
    englishName: '',
    slug: '',
    description: '',
    icon: 'Wrench',
    color: '#2563EB',
    badgeTone: 'badge-info',
  });

  const openNew = () => {
    const nextNum = String(categories.length + 1).padStart(2, '0');
    setForm({
      id: '',
      code: `MOD-${nextNum}`,
      name: '',
      englishName: '',
      slug: '',
      description: '',
      icon: 'Wrench',
      color: '#2563EB',
      badgeTone: 'badge-info',
    });
    setOpen(true);
  };

  const openEdit = (cat) => {
    setForm({ ...cat });
    setOpen(true);
  };

  const handleSave = () => {
    if (!form.name.trim()) {
      showToast('Nama kategori wajib diisi', 'error');
      return;
    }
    const cleanSlug = slugify(form.slug || form.name);
    const cleanId = form.id || cleanSlug || `cat-${generateId()}`;
    onSave({
      ...form,
      id: cleanId,
      slug: cleanSlug || cleanId,
    });
    setOpen(false);
  };

  const handleDelete = async (cat) => {
    const toolCount = allTools.filter((t) => t.category === cat.id || t.category === cat.slug).length;
    const ok = await askConfirm({
      title: `Hapus Kategori "${cat.name}"?`,
      message:
        toolCount > 0
          ? `Terdapat ${toolCount} alat pada kategori ini. Menghapus kategori tidak menghapus alat, namun Anda disarankan memindahkan kategorinya terlebih dahulu.`
          : `Yakin ingin menghapus kategori "${cat.name}"?`,
      okLabel: 'Ya, Hapus Kategori',
      tone: 'danger',
    });
    if (ok) onDelete(cat.id);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-[15px] font-extrabold" style={{ color: 'var(--text-main)' }}>
            Manajemen Kategori Modul ({categories.length})
          </h3>
          <p className="text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
            Perubahan kategori otomatis tersinkron ke Sidebar, Sub-Tab Siswa, Katalog, dan Rapor.
          </p>
        </div>
        <button type="button" onClick={openNew} className="btn btn-primary">
          <Plus size={15} /> Tambah Kategori Baru
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => {
          const cnt = allTools.filter((t) => t.category === cat.id || t.category === cat.slug).length;
          return (
            <div key={cat.id} className="panel p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className={`badge ${cat.badgeTone || 'badge-info'}`}>{cat.code}</span>
                  <div className="flex items-center gap-1.5">
                    <span
                      className="w-3.5 h-3.5 rounded-full border"
                      style={{ background: cat.color, borderColor: 'var(--border-subtle)' }}
                    />
                    <span className="text-xs font-bold tabular" style={{ color: 'var(--text-muted)' }}>
                      {cnt} Alat
                    </span>
                  </div>
                </div>
                <h4 className="text-[15px] font-extrabold mb-0.5" style={{ color: 'var(--text-main)' }}>
                  {cat.name}
                </h4>
                <div className="text-[11px] font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-light)' }}>
                  {cat.englishName || cat.slug}
                </div>
                <p className="text-[12.5px] leading-relaxed mb-4 line-clamp-3" style={{ color: 'var(--text-secondary)' }}>
                  {cat.description}
                </p>
              </div>
              <div className="pt-3 border-t flex items-center justify-between gap-2" style={{ borderColor: 'var(--border-light)' }}>
                <span className="text-[11px] tabular" style={{ color: 'var(--text-light)' }}>
                  /kategori/{cat.slug}
                </span>
                <div className="flex items-center gap-1.5">
                  <button type="button" onClick={() => openEdit(cat)} className="btn btn-sm">
                    <Edit2 size={12} /> Edit
                  </button>
                  <button type="button" onClick={() => handleDelete(cat)} className="btn btn-icon btn-sm btn-danger">
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <StudioModal
        open={open}
        title={form.id ? `Edit Kategori: ${form.name}` : 'Tambah Kategori Modul Baru'}
        subtitle="Atur identitas, warna progres, ikon, dan deskripsi kategori kurikulum"
        fullscreen={fullscreen}
        onToggleFullscreen={() => setFullscreen((f) => !f)}
        onClose={() => setOpen(false)}
        onSave={handleSave}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="form-label">Kode Modul</label>
              <input
                type="text"
                value={form.code}
                onChange={(e) => setForm((p) => ({ ...p, code: e.target.value }))}
                className="input tabular"
                placeholder="MOD-06"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="form-label">Nama Kategori *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) =>
                  setForm((p) => ({
                    ...p,
                    name: e.target.value,
                    slug: p.id ? p.slug : slugify(e.target.value),
                  }))
                }
                className="input"
                placeholder="Contoh: Alat Diagnostik Elektronik"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="form-label">Istilah Bahasa Inggris</label>
              <input
                type="text"
                value={form.englishName || ''}
                onChange={(e) => setForm((p) => ({ ...p, englishName: e.target.value }))}
                className="input"
                placeholder="Diagnostic Tools"
              />
            </div>
            <div>
              <label className="form-label">Slug URL</label>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => setForm((p) => ({ ...p, slug: slugify(e.target.value) }))}
                className="input tabular"
                placeholder="diagnostic-tool"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="form-label">Ikon Kategori</label>
              <select
                value={form.icon}
                onChange={(e) => setForm((p) => ({ ...p, icon: e.target.value }))}
                className="select"
              >
                <option value="Wrench">Wrench (Kunci)</option>
                <option value="Zap">Zap (Listrik)</option>
                <option value="Ruler">Ruler (Alat Ukur)</option>
                <option value="Settings">Settings (Bengkel)</option>
                <option value="Cpu">Cpu (SST / ECU)</option>
                <option value="Layers">Layers (Modul Umum)</option>
                <option value="ShieldCheck">ShieldCheck (Keselamatan)</option>
              </select>
            </div>
            <div>
              <label className="form-label">Warna Badge</label>
              <select
                value={form.badgeTone}
                onChange={(e) => setForm((p) => ({ ...p, badgeTone: e.target.value }))}
                className="select"
              >
                <option value="badge-info">Biru (Info)</option>
                <option value="badge-success">Hijau (Success)</option>
                <option value="badge-accent">Ungu/Aksen (Accent)</option>
                <option value="badge-warning">Kuning/Oranye (Warning)</option>
                <option value="badge-danger">Merah (Danger)</option>
                <option value="badge-neutral">Abu-abu (Neutral)</option>
              </select>
            </div>
            <div>
              <label className="form-label">Warna Indikator Bar</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={form.color || '#2563EB'}
                  onChange={(e) => setForm((p) => ({ ...p, color: e.target.value }))}
                  className="h-9 w-12 rounded cursor-pointer border p-0.5 bg-transparent"
                  style={{ borderColor: 'var(--border-subtle)' }}
                />
                <input
                  type="text"
                  value={form.color || '#2563EB'}
                  onChange={(e) => setForm((p) => ({ ...p, color: e.target.value }))}
                  className="input tabular"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="form-label">Deskripsi Kompetensi Kategori</label>
            <textarea
              rows={4}
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              className="textarea"
              placeholder="Jelaskan cakupan peralatan dan kompetensi pada kategori ini..."
            />
          </div>
        </div>
      </StudioModal>
    </div>
  );
};

/* ==================== 2. JOBSHEETS (LKPD) MANAGER ==================== */
export const JobsheetsManager = ({
  jobsheets,
  categories,
  allTools,
  onSave,
  onDelete,
  askConfirm,
  showToast,
}) => {
  const [open, setOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [form, setForm] = useState({
    id: '',
    code: '',
    title: '',
    phase: 'Fase E (Kelas X)',
    duration: '2 × 45 Menit',
    category: categories[0]?.id || 'hand-tool',
    competency: '',
    apd: ['Wearpack Kerja', 'Safety Shoes'],
    requiredTools: [],
    steps: [],
  });

  const openNew = () => {
    const nextNo = String(jobsheets.length + 1).padStart(2, '0');
    setForm({
      id: `js-${generateId()}`,
      code: `LKPD-OTO-${nextNo}`,
      title: '',
      phase: 'Fase E (Kelas X)',
      duration: '2 × 45 Menit',
      category: categories[0]?.id || 'hand-tool',
      competency: '',
      apd: ['Wearpack Kerja', 'Safety Shoes'],
      requiredTools: [],
      steps: [],
    });
    setOpen(true);
  };

  const openEdit = (js) => {
    setForm({ ...js });
    setOpen(true);
  };

  const toggleReqTool = (toolId) => {
    setForm((p) => {
      const exists = (p.requiredTools || []).includes(toolId);
      return {
        ...p,
        requiredTools: exists
          ? p.requiredTools.filter((id) => id !== toolId)
          : [...(p.requiredTools || []), toolId],
      };
    });
  };

  const handleSave = () => {
    if (!form.title.trim() || !form.code.trim()) {
      showToast('Kode LKPD dan Judul Praktikum wajib diisi', 'error');
      return;
    }
    onSave(form);
    setOpen(false);
  };

  const handleDelete = async (js) => {
    const ok = await askConfirm({
      title: `Hapus ${js.code}?`,
      message: `Yakin ingin menghapus lembar kerja "${js.title}"?`,
      okLabel: 'Hapus LKPD',
      tone: 'danger',
    });
    if (ok) onDelete(js.id);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-[15px] font-extrabold" style={{ color: 'var(--text-main)' }}>
            Manajemen Jobsheet / LKPD Praktikum ({jobsheets.length})
          </h3>
          <p className="text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
            Susun lembar kerja praktikum bengkel beserta daftar APD, peralatan, dan langkah SOP.
          </p>
        </div>
        <button type="button" onClick={openNew} className="btn btn-primary">
          <Plus size={15} /> Buat LKPD Baru
        </button>
      </div>

      <div className="table-wrap rounded-table">
        <table className="data-table">
          <thead>
            <tr>
              <th>Kode</th>
              <th>Judul Jobsheet Praktikum</th>
              <th>Fase / Kelas</th>
              <th>Durasi</th>
              <th>Langkah</th>
              <th className="text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {jobsheets.map((js) => (
              <tr key={js.id}>
                <td><span className="badge badge-accent">{js.code}</span></td>
                <td><strong>{js.title}</strong></td>
                <td>{js.phase}</td>
                <td className="tabular">{js.duration}</td>
                <td className="tabular font-semibold">{js.steps?.length || 0} Langkah</td>
                <td className="text-right">
                  <div className="inline-flex items-center gap-1.5">
                    <button type="button" onClick={() => openEdit(js)} className="btn btn-sm">
                      <Edit2 size={12} /> Edit
                    </button>
                    <button type="button" onClick={() => handleDelete(js)} className="btn btn-icon btn-sm btn-danger">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <StudioModal
        open={open}
        title={`${form.code || 'LKPD'} — ${form.title || 'Jobsheet Baru'}`}
        subtitle="Kelola capaian kompetensi, APD wajib, alat terkait, dan checklist langkah praktikum"
        fullscreen={fullscreen}
        onToggleFullscreen={() => setFullscreen((f) => !f)}
        onClose={() => setOpen(false)}
        onSave={handleSave}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="form-label">Kode LKPD *</label>
              <input
                type="text"
                value={form.code}
                onChange={(e) => setForm((p) => ({ ...p, code: e.target.value }))}
                className="input tabular"
                placeholder="LKPD-OTO-06"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="form-label">Judul Praktikum *</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                className="input"
                placeholder="Pemeriksaan Sistem Rem Cakram..."
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="form-label">Fase / Tingkat Kelas</label>
              <input
                type="text"
                value={form.phase}
                onChange={(e) => setForm((p) => ({ ...p, phase: e.target.value }))}
                className="input"
                placeholder="Fase F (Kelas XI)"
              />
            </div>
            <div>
              <label className="form-label">Alokasi Waktu</label>
              <input
                type="text"
                value={form.duration}
                onChange={(e) => setForm((p) => ({ ...p, duration: e.target.value }))}
                className="input"
                placeholder="3 × 45 Menit"
              />
            </div>
            <div>
              <label className="form-label">Kategori Utama</label>
              <select
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                className="select"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="form-label">Capaian Kompetensi Praktikum</label>
            <textarea
              rows={3}
              value={form.competency}
              onChange={(e) => setForm((p) => ({ ...p, competency: e.target.value }))}
              className="textarea"
              placeholder="Peserta didik mampu..."
            />
          </div>

          <SimpleListEditor
            label="Perlengkapan K3 / APD Wajib"
            items={form.apd || []}
            onChange={(apd) => setForm((p) => ({ ...p, apd }))}
            placeholder="Contoh: Safety Glasses..."
          />

          <div>
            <label className="form-label">Pilih Peralatan yang Digunakan ({form.requiredTools?.length || 0} dipilih)</label>
            <div
              className="max-h-44 overflow-y-auto p-3 rounded-[10px] border grid grid-cols-1 sm:grid-cols-2 gap-1.5"
              style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
            >
              {allTools.map((t) => {
                const checked = (form.requiredTools || []).includes(t.id);
                return (
                  <label
                    key={t.id}
                    className="flex items-center gap-2 px-2.5 py-1.5 rounded-[7px] text-[12px] cursor-pointer"
                    style={{
                      background: checked ? 'var(--accent-light)' : 'var(--bg-surface)',
                      color: 'var(--text-main)',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleReqTool(t.id)}
                    />
                    <span className="truncate">{t.name}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <SimpleListEditor
            label="Urutan Langkah Kerja Praktikum (SOP)"
            items={form.steps || []}
            onChange={(steps) => setForm((p) => ({ ...p, steps }))}
            placeholder="Tulis langkah kerja lalu tekan Enter..."
          />
        </div>
      </StudioModal>
    </div>
  );
};

/* ==================== 3. K3LH & TORQUE TABLE MANAGER ==================== */
export const K3Manager = ({ k3Data, onUpdateSection, askConfirm, showToast }) => {
  const [subTab, setSubTab] = useState('torque'); // torque | apd | 5r | emergency
  const [open, setOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [editIdx, setEditIdx] = useState(-1);
  const [itemForm, setItemForm] = useState({});

  const openEditor = (idx, defaultObj) => {
    setEditIdx(idx);
    setItemForm(defaultObj);
    setOpen(true);
  };

  const handleSaveTorque = () => {
    if (!itemForm.component?.trim()) {
      showToast('Nama komponen baut wajib diisi', 'error');
      return;
    }
    const list = [...(k3Data.torqueReferenceTable || [])];
    if (editIdx >= 0) list[editIdx] = itemForm;
    else list.push(itemForm);
    onUpdateSection('torqueReferenceTable', list);
    setOpen(false);
  };

  const handleSaveApd = () => {
    if (!itemForm.name?.trim()) {
      showToast('Nama APD wajib diisi', 'error');
      return;
    }
    const list = [...(k3Data.apdItems || [])];
    if (editIdx >= 0) list[editIdx] = itemForm;
    else list.push({ ...itemForm, id: `apd-${generateId()}` });
    onUpdateSection('apdItems', list);
    setOpen(false);
  };

  const handleSave5R = () => {
    if (!itemForm.idName?.trim()) {
      showToast('Nama prinsip 5R wajib diisi', 'error');
      return;
    }
    const list = [...(k3Data.budaya5R || [])];
    if (editIdx >= 0) list[editIdx] = itemForm;
    else list.push(itemForm);
    onUpdateSection('budaya5R', list);
    setOpen(false);
  };

  const handleDeleteRow = async (sectionKey, idx, label) => {
    const ok = await askConfirm({
      title: 'Hapus Data K3LH?',
      message: `Yakin ingin menghapus "${label}"?`,
      okLabel: 'Hapus',
      tone: 'danger',
    });
    if (ok) {
      const list = (k3Data[sectionKey] || []).filter((_, i) => i !== idx);
      onUpdateSection(sectionKey, list);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'torque', label: `Tabel Torsi Baut (${k3Data.torqueReferenceTable?.length || 0})` },
            { id: 'apd', label: `APD Wajib (${k3Data.apdItems?.length || 0})` },
            { id: '5r', label: `Budaya 5R (${k3Data.budaya5R?.length || 0})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`pill-btn ${subTab === t.id ? 'active' : ''}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {subTab === 'torque' && (
          <button
            type="button"
            onClick={() =>
              openEditor(-1, { component: '', size: '14 mm', torqueNm: '35 Nm', torqueKgfm: '3.5 kgf·m', notes: '' })
            }
            className="btn btn-primary btn-sm"
          >
            <Plus size={14} /> Tambah Spesifikasi Torsi
          </button>
        )}
        {subTab === 'apd' && (
          <button
            type="button"
            onClick={() =>
              openEditor(-1, {
                code: `APD-0${(k3Data.apdItems?.length || 0) + 1}`,
                name: '',
                mandatory: 'WAJIB',
                purpose: '',
                inspection: '',
              })
            }
            className="btn btn-primary btn-sm"
          >
            <Plus size={14} /> Tambah Item APD
          </button>
        )}
        {subTab === '5r' && (
          <button
            type="button"
            onClick={() =>
              openEditor(-1, {
                code: `R${(k3Data.budaya5R?.length || 0) + 1}`,
                jp: '',
                idName: '',
                desc: '',
                action: '',
              })
            }
            className="btn btn-primary btn-sm"
          >
            <Plus size={14} /> Tambah Poin 5R
          </button>
        )}
      </div>

      {subTab === 'torque' && (
        <div className="table-wrap rounded-table">
          <table className="data-table">
            <thead>
              <tr>
                <th>Komponen Baut</th>
                <th>Ukuran Kunci</th>
                <th>Torsi (Nm)</th>
                <th>Konversi (kgf·m)</th>
                <th>Catatan</th>
                <th className="text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {(k3Data.torqueReferenceTable || []).map((row, idx) => (
                <tr key={idx}>
                  <td><strong>{row.component}</strong></td>
                  <td className="tabular">{row.size}</td>
                  <td className="tabular font-bold">{row.torqueNm}</td>
                  <td className="tabular">{row.torqueKgfm}</td>
                  <td className="max-w-xs truncate">{row.notes}</td>
                  <td className="text-right">
                    <div className="inline-flex gap-1.5">
                      <button type="button" onClick={() => openEditor(idx, { ...row })} className="btn btn-sm">
                        <Edit2 size={12} /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteRow('torqueReferenceTable', idx, row.component)}
                        className="btn btn-icon btn-sm btn-danger"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {subTab === 'apd' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {(k3Data.apdItems || []).map((apd, idx) => (
            <div key={apd.id || idx} className="panel p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="badge badge-accent">{apd.code}</span>
                  <span className="badge badge-danger">{apd.mandatory}</span>
                </div>
                <strong className="block text-[14px] mb-1">{apd.name}</strong>
                <p className="text-[12.5px] mb-2" style={{ color: 'var(--text-secondary)' }}>{apd.purpose}</p>
                <div className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                  <strong>Inspeksi:</strong> {apd.inspection}
                </div>
              </div>
              <div className="flex justify-end gap-1.5 mt-3 pt-2.5 border-t" style={{ borderColor: 'var(--border-light)' }}>
                <button type="button" onClick={() => openEditor(idx, { ...apd })} className="btn btn-sm">
                  <Edit2 size={12} /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteRow('apdItems', idx, apd.name)}
                  className="btn btn-icon btn-sm btn-danger"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {subTab === '5r' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {(k3Data.budaya5R || []).map((r, idx) => (
            <div key={r.code || idx} className="panel p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="badge badge-accent">{r.code}</span>
                  <span className="text-xs font-bold" style={{ color: 'var(--text-muted)' }}>{r.jp}</span>
                </div>
                <strong className="block text-[15px] mb-1">{r.idName}</strong>
                <p className="text-[12.5px] mb-2" style={{ color: 'var(--text-secondary)' }}>{r.desc}</p>
              </div>
              <div className="flex justify-end gap-1.5 mt-2 pt-2.5 border-t" style={{ borderColor: 'var(--border-light)' }}>
                <button type="button" onClick={() => openEditor(idx, { ...r })} className="btn btn-sm">
                  <Edit2 size={12} /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteRow('budaya5R', idx, r.idName)}
                  className="btn btn-icon btn-sm btn-danger"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <StudioModal
        open={open}
        title={editIdx >= 0 ? 'Edit Data K3LH & Referensi' : 'Tambah Data K3LH Baru'}
        fullscreen={fullscreen}
        onToggleFullscreen={() => setFullscreen((f) => !f)}
        onClose={() => setOpen(false)}
        onSave={subTab === 'torque' ? handleSaveTorque : subTab === 'apd' ? handleSaveApd : handleSave5R}
      >
        {subTab === 'torque' && (
          <div className="space-y-3.5">
            <div>
              <label className="form-label">Nama Komponen Baut *</label>
              <input
                type="text"
                value={itemForm.component || ''}
                onChange={(e) => setItemForm((p) => ({ ...p, component: e.target.value }))}
                className="input"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="form-label">Ukuran Kunci</label>
                <input
                  type="text"
                  value={itemForm.size || ''}
                  onChange={(e) => setItemForm((p) => ({ ...p, size: e.target.value }))}
                  className="input tabular"
                />
              </div>
              <div>
                <label className="form-label">Momen (Nm)</label>
                <input
                  type="text"
                  value={itemForm.torqueNm || ''}
                  onChange={(e) => setItemForm((p) => ({ ...p, torqueNm: e.target.value }))}
                  className="input tabular"
                />
              </div>
              <div>
                <label className="form-label">Konversi (kgf·m)</label>
                <input
                  type="text"
                  value={itemForm.torqueKgfm || ''}
                  onChange={(e) => setItemForm((p) => ({ ...p, torqueKgfm: e.target.value }))}
                  className="input tabular"
                />
              </div>
            </div>
            <div>
              <label className="form-label">Catatan Pemasangan</label>
              <textarea
                rows={2}
                value={itemForm.notes || ''}
                onChange={(e) => setItemForm((p) => ({ ...p, notes: e.target.value }))}
                className="textarea"
              />
            </div>
          </div>
        )}

        {subTab === 'apd' && (
          <div className="space-y-3.5">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="form-label">Kode APD</label>
                <input
                  type="text"
                  value={itemForm.code || ''}
                  onChange={(e) => setItemForm((p) => ({ ...p, code: e.target.value }))}
                  className="input tabular"
                />
              </div>
              <div>
                <label className="form-label">Status Kewajiban</label>
                <input
                  type="text"
                  value={itemForm.mandatory || ''}
                  onChange={(e) => setItemForm((p) => ({ ...p, mandatory: e.target.value }))}
                  className="input"
                />
              </div>
            </div>
            <div>
              <label className="form-label">Nama APD *</label>
              <input
                type="text"
                value={itemForm.name || ''}
                onChange={(e) => setItemForm((p) => ({ ...p, name: e.target.value }))}
                className="input"
              />
            </div>
            <div>
              <label className="form-label">Fungsi Perlindungan</label>
              <textarea
                rows={3}
                value={itemForm.purpose || ''}
                onChange={(e) => setItemForm((p) => ({ ...p, purpose: e.target.value }))}
                className="textarea"
              />
            </div>
            <div>
              <label className="form-label">Poin Pemeriksaan Kelayakan</label>
              <textarea
                rows={2}
                value={itemForm.inspection || ''}
                onChange={(e) => setItemForm((p) => ({ ...p, inspection: e.target.value }))}
                className="textarea"
              />
            </div>
          </div>
        )}

        {subTab === '5r' && (
          <div className="space-y-3.5">
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="form-label">Kode (R1–R5)</label>
                <input
                  type="text"
                  value={itemForm.code || ''}
                  onChange={(e) => setItemForm((p) => ({ ...p, code: e.target.value }))}
                  className="input tabular"
                />
              </div>
              <div>
                <label className="form-label">Istilah Jepang (5S)</label>
                <input
                  type="text"
                  value={itemForm.jp || ''}
                  onChange={(e) => setItemForm((p) => ({ ...p, jp: e.target.value }))}
                  className="input"
                />
              </div>
              <div>
                <label className="form-label">Nama Prinsip *</label>
                <input
                  type="text"
                  value={itemForm.idName || ''}
                  onChange={(e) => setItemForm((p) => ({ ...p, idName: e.target.value }))}
                  className="input"
                />
              </div>
            </div>
            <div>
              <label className="form-label">Penjelasan Penerapan</label>
              <textarea
                rows={3}
                value={itemForm.desc || ''}
                onChange={(e) => setItemForm((p) => ({ ...p, desc: e.target.value }))}
                className="textarea"
              />
            </div>
            <div>
              <label className="form-label">Aksi Nyata di Bengkel</label>
              <input
                type="text"
                value={itemForm.action || ''}
                onChange={(e) => setItemForm((p) => ({ ...p, action: e.target.value }))}
                className="input"
              />
            </div>
          </div>
        )}
      </StudioModal>
    </div>
  );
};

/* ==================== 4. CBT EXAM SETTINGS & QUESTION BANK MANAGER ==================== */
export const CbtBankManager = ({
  generalQuestions,
  quizPoolCount,
  appSettings,
  onUpdateAppSettings,
  onSaveQuestion,
  onDeleteQuestion,
  askConfirm,
  showToast,
}) => {
  const [open, setOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [examCfg, setExamCfg] = useState({
    kkm: appSettings.kkm ?? 75,
    preTestCount: appSettings.preTestCount ?? 10,
    preTestMinutes: appSettings.preTestMinutes ?? 10,
    postTestCount: appSettings.postTestCount ?? 15,
    postTestMinutes: appSettings.postTestMinutes ?? 15,
  });

  const [qForm, setQForm] = useState({
    id: '',
    type: 'multiple-choice',
    toolName: 'Pengetahuan Umum & K3',
    question: '',
    options: ['', '', '', ''],
    correctAnswer: 0,
    explanation: '',
  });

  const openNewQ = () => {
    setQForm({
      id: `gen-${generateId()}`,
      type: 'multiple-choice',
      toolName: 'Pengetahuan Umum & K3',
      question: '',
      options: ['', '', '', ''],
      correctAnswer: 0,
      explanation: '',
    });
    setOpen(true);
  };

  const openEditQ = (q) => {
    setQForm({
      ...q,
      options: q.options || ['', '', '', ''],
    });
    setOpen(true);
  };

  const handleSaveQ = () => {
    if (!qForm.question.trim()) {
      showToast('Teks pertanyaan wajib diisi', 'error');
      return;
    }
    const payload = {
      ...qForm,
      correctAnswer:
        qForm.type === 'true-false' ? Boolean(qForm.correctAnswer) : Number(qForm.correctAnswer),
    };
    onSaveQuestion(payload);
    setOpen(false);
  };

  return (
    <div className="space-y-5">
      {/* Parameter Ujian Card */}
      <div className="panel">
        <div className="panel-header">
          <div>
            <h3>Konfigurasi Parameter Ujian CBT (Pre-Test &amp; Post-Test)</h3>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Total kolam soal aktif saat ini: <strong className="tabular">{quizPoolCount}</strong> soal gabungan
            </span>
          </div>
          <button
            type="button"
            onClick={() => onUpdateAppSettings(examCfg)}
            className="btn btn-primary btn-sm"
          >
            <Save size={13} /> Simpan Parameter CBT
          </button>
        </div>
        <div className="panel-body grid grid-cols-2 sm:grid-cols-5 gap-3">
          <div>
            <label className="form-label">Batas KKM (%)</label>
            <input
              type="number"
              min={50}
              max={100}
              value={examCfg.kkm}
              onChange={(e) => setExamCfg((p) => ({ ...p, kkm: Number(e.target.value) }))}
              className="input tabular font-bold"
            />
          </div>
          <div>
            <label className="form-label">Soal Pre-Test</label>
            <input
              type="number"
              min={3}
              max={50}
              value={examCfg.preTestCount}
              onChange={(e) => setExamCfg((p) => ({ ...p, preTestCount: Number(e.target.value) }))}
              className="input tabular font-bold"
            />
          </div>
          <div>
            <label className="form-label">Waktu Pre (Menit)</label>
            <input
              type="number"
              min={2}
              max={120}
              value={examCfg.preTestMinutes}
              onChange={(e) => setExamCfg((p) => ({ ...p, preTestMinutes: Number(e.target.value) }))}
              className="input tabular font-bold"
            />
          </div>
          <div>
            <label className="form-label">Soal Post-Test</label>
            <input
              type="number"
              min={5}
              max={60}
              value={examCfg.postTestCount}
              onChange={(e) => setExamCfg((p) => ({ ...p, postTestCount: Number(e.target.value) }))}
              className="input tabular font-bold"
            />
          </div>
          <div>
            <label className="form-label">Waktu Post (Menit)</label>
            <input
              type="number"
              min={3}
              max={120}
              value={examCfg.postTestMinutes}
              onChange={(e) => setExamCfg((p) => ({ ...p, postTestMinutes: Number(e.target.value) }))}
              className="input tabular font-bold"
            />
          </div>
        </div>
      </div>

      {/* Bank Soal Umum */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-[15px] font-extrabold">Bank Soal Umum &amp; Keselamatan Bengkel ({generalQuestions.length})</h3>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Soal di sini digabung otomatis dengan soal-soal di setiap peralatan saat pengacakan CBT.
            </p>
          </div>
          <button type="button" onClick={openNewQ} className="btn btn-primary btn-sm">
            <Plus size={14} /> Tambah Soal Umum CBT
          </button>
        </div>

        <div className="table-wrap rounded-table">
          <table className="data-table">
            <thead>
              <tr>
                <th>No</th>
                <th>Pertanyaan</th>
                <th>Topik</th>
                <th>Tipe</th>
                <th className="text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {generalQuestions.map((q, idx) => (
                <tr key={q.id}>
                  <td className="tabular">{idx + 1}</td>
                  <td className="max-w-md truncate"><strong>{q.question}</strong></td>
                  <td><span className="badge badge-neutral">{q.toolName || 'Umum'}</span></td>
                  <td>
                    <span className="badge badge-info">
                      {q.type === 'true-false' ? 'Benar / Salah' : 'Pilihan Ganda'}
                    </span>
                  </td>
                  <td className="text-right">
                    <div className="inline-flex gap-1.5">
                      <button type="button" onClick={() => openEditQ(q)} className="btn btn-sm">
                        <Edit2 size={12} /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          const ok = await askConfirm({
                            title: 'Hapus Butir Soal?',
                            message: 'Yakin ingin menghapus soal ujian ini?',
                            okLabel: 'Hapus',
                            tone: 'danger',
                          });
                          if (ok) onDeleteQuestion(q.id);
                        }}
                        className="btn btn-icon btn-sm btn-danger"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <StudioModal
        open={open}
        title="Editor Butir Soal CBT"
        fullscreen={fullscreen}
        onToggleFullscreen={() => setFullscreen((f) => !f)}
        onClose={() => setOpen(false)}
        onSave={handleSaveQ}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="form-label">Tipe Pertanyaan</label>
              <select
                value={qForm.type}
                onChange={(e) =>
                  setQForm((p) => ({
                    ...p,
                    type: e.target.value,
                    correctAnswer: e.target.value === 'true-false' ? true : 0,
                  }))
                }
                className="select"
              >
                <option value="multiple-choice">Pilihan Ganda (A–D)</option>
                <option value="true-false">Pernyataan Benar / Salah</option>
              </select>
            </div>
            <div>
              <label className="form-label">Label Topik Materi</label>
              <input
                type="text"
                value={qForm.toolName || ''}
                onChange={(e) => setQForm((p) => ({ ...p, toolName: e.target.value }))}
                className="input"
                placeholder="Keselamatan Kerja"
              />
            </div>
          </div>

          <div>
            <label className="form-label">Naskah Pertanyaan *</label>
            <textarea
              rows={3}
              value={qForm.question}
              onChange={(e) => setQForm((p) => ({ ...p, question: e.target.value }))}
              className="textarea"
              placeholder="Tuliskan pertanyaan ujian dengan jelas..."
            />
          </div>

          {qForm.type === 'multiple-choice' ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i}>
                    <label className="form-label">Opsi {String.fromCharCode(65 + i)}</label>
                    <input
                      type="text"
                      value={qForm.options?.[i] || ''}
                      onChange={(e) => {
                        const next = [...(qForm.options || ['', '', '', ''])];
                        next[i] = e.target.value;
                        setQForm((p) => ({ ...p, options: next }));
                      }}
                      className="input"
                    />
                  </div>
                ))}
              </div>
              <div>
                <label className="form-label">Kunci Jawaban Benar</label>
                <select
                  value={Number(qForm.correctAnswer)}
                  onChange={(e) => setQForm((p) => ({ ...p, correctAnswer: Number(e.target.value) }))}
                  className="select"
                >
                  <option value={0}>Pilihan A</option>
                  <option value={1}>Pilihan B</option>
                  <option value={2}>Pilihan C</option>
                  <option value={3}>Pilihan D</option>
                </select>
              </div>
            </>
          ) : (
            <div>
              <label className="form-label">Kunci Pernyataan</label>
              <select
                value={String(Boolean(qForm.correctAnswer))}
                onChange={(e) => setQForm((p) => ({ ...p, correctAnswer: e.target.value === 'true' }))}
                className="select"
              >
                <option value="true">BENAR (Sesuai SOP)</option>
                <option value="false">SALAH (Tidak Tepat)</option>
              </select>
            </div>
          )}

          <div>
            <label className="form-label">Pembahasan / Koreksi Teknis</label>
            <textarea
              rows={3}
              value={qForm.explanation || ''}
              onChange={(e) => setQForm((p) => ({ ...p, explanation: e.target.value }))}
              className="textarea"
              placeholder="Jelaskan alasan jawaban tersebut benar..."
            />
          </div>
        </div>
      </StudioModal>
    </div>
  );
};

/* ==================== 5. SYSTEM SETTINGS & BACKUP ==================== */
export const SystemSettingsManager = ({
  appSettings,
  onUpdateAppSettings,
  onResetAllCms,
  sqlConnected,
  mysqlConnected,
  sqlSyncing,
  lastSqlSync,
  onSyncAllToSql,
  adminToken,
  onVerifyAdminToken,
  askConfirm,
}) => {
  const [form, setForm] = useState({ ...appSettings });
  const [tokenDraft, setTokenDraft] = useState(adminToken || '');

  const handleSave = (e) => {
    e.preventDefault();
    onUpdateAppSettings(form);
  };

  const handleFactoryReset = async () => {
    const ok = await askConfirm({
      title: 'Kembalikan Seluruh Konten ke Standar Awal?',
      message:
        'Semua kustomisasi peralatan, pengaturan crop gambar, kategori tambahan, LKPD, dan soal kustom akan dikembalikan ke standar pabrik.',
      okLabel: 'Ya, Kembalikan Default',
      tone: 'danger',
    });
    if (ok) onResetAllCms();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <form onSubmit={handleSave} className="panel lg:col-span-7">
        <div className="panel-header">
          <h3>Identitas Sistem &amp; Satuan Pendidikan (SMK)</h3>
          <button type="submit" className="btn btn-primary btn-sm">
            <Save size={13} /> Simpan Pengaturan
          </button>
        </div>
        <div className="panel-body space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="form-label">Nama Aplikasi / Portal</label>
              <input
                type="text"
                value={form.appName || ''}
                onChange={(e) => setForm((p) => ({ ...p, appName: e.target.value }))}
                className="input"
              />
            </div>
            <div>
              <label className="form-label">Tahun Ajaran Aktif</label>
              <input
                type="text"
                value={form.academicYear || ''}
                onChange={(e) => setForm((p) => ({ ...p, academicYear: e.target.value }))}
                className="input tabular"
              />
            </div>
          </div>
          <div>
            <label className="form-label">Subjudul Sistem (Control Center)</label>
            <input
              type="text"
              value={form.appSubtitle || ''}
              onChange={(e) => setForm((p) => ({ ...p, appSubtitle: e.target.value }))}
              className="input"
            />
          </div>
          <div>
            <label className="form-label">Nama Sekolah Default (Kop Cetak LKPD &amp; Rapor)</label>
            <input
              type="text"
              value={form.schoolName || ''}
              onChange={(e) => setForm((p) => ({ ...p, schoolName: e.target.value }))}
              className="input"
            />
          </div>
        </div>
      </form>

      <div className="lg:col-span-5 space-y-5">
        {/* Database SQL Sync Card */}
        <div className="panel">
          <div className="panel-header">
            <h3 className="flex items-center gap-2">
              <Database size={15} style={{ color: 'var(--accent)' }} />
              Database SQL Server
            </h3>
            <span className={`badge ${sqlConnected ? 'badge-success' : 'badge-warning'}`}>
              {sqlConnected ? (
                <><CheckCircle2 size={11} /> {mysqlConnected ? 'MySQL Aktif' : 'SQL Aktif'}</>
              ) : (
                <><CloudOff size={11} /> Mode Lokal</>
              )}
            </span>
          </div>
          <div className="panel-body space-y-3">
            <p className="text-[12.5px] leading-relaxed m-0" style={{ color: 'var(--text-secondary)' }}>
              {mysqlConnected
                ? 'Terhubung langsung ke database MySQL server (foundsho_ototools). Masukkan Token Admin Guru sekali pada perangkat ini agar setiap perubahan tersimpan permanen di server.'
                : sqlConnected
                  ? 'Terhubung ke database PostgreSQL Supabase.'
                  : 'Mode pengembangan lokal aktif (localStorage). Saat di-deploy ke server hosting, aplikasi otomatis terhubung ke MySQL.'}
            </p>

            <div>
              <label className="form-label flex items-center justify-between">
                <span>Token Admin SQL (Guru)</span>
                {adminToken && (
                  <span className="text-[11px] font-bold" style={{ color: 'var(--k3-green)' }}>
                    Tersimpan di perangkat
                  </span>
                )}
              </label>
              <div className="flex gap-2">
                <input
                  type="password"
                  value={tokenDraft}
                  onChange={(e) => setTokenDraft(e.target.value)}
                  className="input tabular flex-1"
                  placeholder="Tempel Token Admin..."
                />
                <button
                  type="button"
                  onClick={() => onVerifyAdminToken && onVerifyAdminToken(tokenDraft)}
                  className="btn shrink-0"
                >
                  <KeyRound size={13} /> Simpan Token
                </button>
              </div>
            </div>

            {lastSqlSync && (
              <div className="text-[11.5px] tabular" style={{ color: 'var(--text-muted)' }}>
                Sinkronisasi terakhir: {new Date(lastSqlSync).toLocaleString('id-ID')}
              </div>
            )}
            <button
              type="button"
              onClick={onSyncAllToSql}
              disabled={sqlSyncing}
              className="btn btn-primary w-full"
            >
              <RefreshCw size={14} className={sqlSyncing ? 'animate-spin' : ''} />
              {sqlSyncing ? 'Menyinkronkan ke SQL...' : 'Sinkronkan / Seed Semua Data ke SQL'}
            </button>
          </div>
        </div>

        {/* Factory Reset Card */}
        <div className="panel">
          <div className="panel-header">
            <h3>Pemulihan Standar Kurikulum</h3>
          </div>
          <div className="panel-body space-y-4">
            <p className="text-[12.5px] leading-relaxed m-0" style={{ color: 'var(--text-secondary)' }}>
              Kembalikan seluruh pengeditan alat, pengaturan crop gambar, perubahan kategori, atau soal kuis kustom ke standar kurikulum awal.
            </p>
            <button type="button" onClick={handleFactoryReset} className="btn btn-danger w-full">
              <RotateCcw size={14} /> Reset Seluruh Konten ke Standar Awal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ==================== 6. REALTIME STUDENT MONITORING & EVALUATION ==================== */
export const StudentResultsManager = ({ kkm = 75, mysqlConnected, adminToken, showToast }) => {
  const [attempts, setAttempts] = useState([]);
  const [liveSessions, setLiveSessions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [authRequired, setAuthRequired] = useState(false);
  const [search, setSearch] = useState('');
  const [modeFilter, setModeFilter] = useState('all'); // all | pre | post
  const [statusFilter, setStatusFilter] = useState('all'); // all | pass | fail

  const fetchResults = useCallback(async (silent = false) => {
    if (!mysqlConnected) return;
    if (!silent) setLoading(true);
    try {
      const res = await sqlApiRequest('list_attempts', { method: 'GET' });
      if (res?.status === 401) {
        setAuthRequired(true);
        return;
      }
      if (res?.ok) {
        setAuthRequired(false);
        setAttempts(Array.isArray(res.attempts) ? res.attempts : []);
        setLiveSessions(Array.isArray(res.liveSessions) ? res.liveSessions : []);
      }
    } catch {
      // silent offline fallback
    } finally {
      if (!silent) setLoading(false);
    }
  }, [mysqlConnected]);

  useEffect(() => {
    fetchResults(false);
    if (!mysqlConnected) return undefined;
    const timer = setInterval(() => fetchResults(true), 5000);
    return () => clearInterval(timer);
  }, [fetchResults, mysqlConnected]);

  const filteredAttempts = attempts.filter((a) => {
    if (modeFilter !== 'all' && a.exam_mode !== modeFilter) return false;
    const pass = Number(a.percentage) >= kkm;
    if (statusFilter === 'pass' && !pass) return false;
    if (statusFilter === 'fail' && pass) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        String(a.student_name || '').toLowerCase().includes(q) ||
        String(a.student_class || '').toLowerCase().includes(q) ||
        String(a.student_nis || '').toLowerCase().includes(q)
      );
    }
    return true;
  });

  const avgPct =
    filteredAttempts.length > 0
      ? Math.round(filteredAttempts.reduce((s, a) => s + Number(a.percentage || 0), 0) / filteredAttempts.length)
      : 0;
  const passCount = filteredAttempts.filter((a) => Number(a.percentage) >= kkm).length;
  const passRate = filteredAttempts.length > 0 ? Math.round((passCount / filteredAttempts.length) * 100) : 0;

  const handleExportCsv = () => {
    const header = ['Nama Siswa', 'Kelas', 'NIS', 'Jenis Ujian', 'Benar', 'Total Soal', 'Nilai (%)', 'Grade', 'Status', 'Waktu'];
    const rows = filteredAttempts.map((a) => [
      a.student_name,
      a.student_class,
      a.student_nis,
      a.exam_mode === 'pre' ? 'Pre-Test' : 'Post-Test',
      a.score,
      a.total_questions,
      a.percentage,
      a.grade,
      Number(a.percentage) >= kkm ? 'Kompeten' : 'Remedial',
      a.created_at,
    ]);
    const csv = [header, ...rows]
      .map((r) => r.map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rekap-nilai-ototools-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast?.('Rekap nilai siswa berhasil diekspor ke CSV', 'success');
  };

  if (!mysqlConnected) {
    return (
      <div className="panel p-8 text-center space-y-2">
        <Users size={28} className="mx-auto opacity-50" style={{ color: 'var(--accent)' }} />
        <h3 className="text-[15px] font-extrabold m-0">Monitoring Realtime Memerlukan Server MySQL</h3>
        <p className="text-[13px] m-0 max-w-md mx-auto" style={{ color: 'var(--text-muted)' }}>
          Saat ini aplikasi berjalan di mode lokal. Buka versi produksi (<code>ototools.foundshodiq.my.id</code>) untuk memantau pengerjaan soal siswa secara realtime.
        </p>
      </div>
    );
  }

  if (authRequired || !adminToken) {
    return (
      <div className="panel p-8 text-center space-y-3">
        <KeyRound size={28} className="mx-auto" style={{ color: 'var(--accent)' }} />
        <h3 className="text-[15px] font-extrabold m-0">Token Admin SQL Diperlukan</h3>
        <p className="text-[13px] m-0 max-w-md mx-auto" style={{ color: 'var(--text-muted)' }}>
          Masukkan Token Admin SQL di tab <strong>Pengaturan Sistem</strong> terlebih dahulu agar Anda dapat memantau nilai siswa secara realtime.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Live Sessions (Students currently answering) */}
      <div className="panel">
        <div className="panel-header">
          <div className="flex items-center gap-2">
            <Activity size={16} style={{ color: 'var(--accent)' }} />
            <h3>Sedang Mengerjakan Soal (Realtime • Auto-refresh 5 detik)</h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="badge badge-accent tabular">{liveSessions.length} Siswa Aktif</span>
            <button type="button" onClick={() => fetchResults(false)} className="btn btn-sm" disabled={loading}>
              <RefreshCw size={13} className={loading ? 'animate-spin' : ''} /> Refresh
            </button>
          </div>
        </div>
        <div className="panel-body">
          {liveSessions.length === 0 ? (
            <p className="text-[13px] text-center py-4 m-0" style={{ color: 'var(--text-muted)' }}>
              Belum ada siswa yang sedang aktif mengerjakan ujian CBT dalam 20 menit terakhir.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {liveSessions.map((s) => {
                const progPct = Math.min(100, Math.round((Number(s.answered_count || 0) / Math.max(1, Number(s.total_questions || 1))) * 100));
                return (
                  <div
                    key={s.session_key}
                    className="p-3.5 rounded-[12px] border space-y-2"
                    style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <strong className="block text-[13.5px] truncate" style={{ color: 'var(--text-main)' }}>
                          {s.student_name}
                        </strong>
                        <span className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                          {s.student_class || '-'} • {s.exam_mode === 'pre' ? 'Pre-Test' : 'Post-Test'}
                        </span>
                      </div>
                      <span className="badge badge-accent tabular shrink-0">{s.percentage}%</span>
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] mb-1 tabular" style={{ color: 'var(--text-muted)' }}>
                        <span>Terjawab {s.answered_count}/{s.total_questions}</span>
                        <span>{progPct}%</span>
                      </div>
                      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--bg-surface)' }}>
                        <div className="h-full rounded-full transition-all duration-300" style={{ width: `${progPct}%`, background: 'var(--accent)' }} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Summary KPI */}
      <div className="kpi-strip">
        <div className="kpi-card">
          <div className="kpi-card-head"><span>Total Ujian Selesai</span></div>
          <div className="kpi-card-val tabular">{filteredAttempts.length}</div>
          <div className="kpi-card-foot"><span>Tersimpan di MySQL</span></div>
        </div>
        <div className="kpi-card">
          <div className="kpi-card-head"><span>Rata-Rata Nilai Kelas</span></div>
          <div className="kpi-card-val tabular">{avgPct}%</div>
          <div className="kpi-card-foot"><span>KKM ≥ {kkm}%</span></div>
        </div>
        <div className="kpi-card">
          <div className="kpi-card-head"><span>Lulus / Kompeten</span></div>
          <div className="kpi-card-val tabular">{passCount}</div>
          <div className="kpi-card-foot"><span className="badge badge-accent tabular">{passRate}% Ketuntasan</span></div>
        </div>
        <div className="kpi-card">
          <div className="kpi-card-head"><span>Perlu Remedial</span></div>
          <div className="kpi-card-val tabular">{filteredAttempts.length - passCount}</div>
          <div className="kpi-card-foot"><span>Di bawah KKM {kkm}%</span></div>
        </div>
      </div>

      {/* Completed Attempts Table */}
      <div className="table-toolbar attached">
        <div className="flex flex-wrap items-center gap-2 flex-1">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama siswa / kelas / NIS..."
            className="input !w-full sm:!w-64 !py-1.5"
          />
          <select value={modeFilter} onChange={(e) => setModeFilter(e.target.value)} className="select !w-auto !py-1.5">
            <option value="all">Semua Ujian</option>
            <option value="pre">Pre-Test</option>
            <option value="post">Post-Test</option>
          </select>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="select !w-auto !py-1.5">
            <option value="all">Semua Status</option>
            <option value="pass">Kompeten (≥ KKM)</option>
            <option value="fail">Remedial (&lt; KKM)</option>
          </select>
        </div>
        <button type="button" onClick={handleExportCsv} className="btn btn-sm" disabled={filteredAttempts.length === 0}>
          <Download size={13} /> Ekspor CSV
        </button>
      </div>

      <div className="table-wrap rounded-table">
        <table className="data-table">
          <thead>
            <tr>
              <th>Nama Siswa</th>
              <th>Kelas</th>
              <th>Ujian</th>
              <th>Skor</th>
              <th>Nilai</th>
              <th>Status</th>
              <th>Waktu</th>
            </tr>
          </thead>
          <tbody>
            {filteredAttempts.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-8" style={{ color: 'var(--text-muted)' }}>
                  Belum ada data hasil ujian yang sesuai filter.
                </td>
              </tr>
            ) : (
              filteredAttempts.map((a) => {
                const pass = Number(a.percentage) >= kkm;
                return (
                  <tr key={a.id}>
                    <td>
                      <strong>{a.student_name}</strong>
                      {a.student_nis && a.student_nis !== '-' && (
                        <span className="block text-[11px] tabular" style={{ color: 'var(--text-muted)' }}>NIS: {a.student_nis}</span>
                      )}
                    </td>
                    <td>{a.student_class || '-'}</td>
                    <td><span className="badge badge-neutral">{a.exam_mode === 'pre' ? 'Pre-Test' : 'Post-Test'}</span></td>
                    <td className="tabular">{a.score}/{a.total_questions}</td>
                    <td className="tabular font-extrabold">{a.percentage}% ({a.grade})</td>
                    <td>
                      <span className={`badge ${pass ? 'badge-accent' : 'badge-danger'}`}>
                        {pass ? 'Kompeten' : 'Remedial'}
                      </span>
                    </td>
                    <td className="text-[11.5px] tabular" style={{ color: 'var(--text-muted)' }}>
                      {a.created_at ? new Date(a.created_at).toLocaleString('id-ID') : '-'}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

