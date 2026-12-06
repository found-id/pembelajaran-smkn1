import { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search, LayoutGrid, Table2, Download, Bookmark,
  BookmarkCheck, CheckCircle2, ArrowUpRight, RotateCcw, Edit2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import ToolCard from '../components/ToolCard';
import ToolImage from '../components/ToolImage';
import Breadcrumb from '../components/Breadcrumb';
import { getCategoryLabel, getCategoryBadgeClass } from '../utils/helpers';

const CatalogPage = () => {
  const navigate = useNavigate();
  const {
    allTools,
    allCategories,
    progress,
    bookmarks,
    toggleBookmark,
    isBookmarked,
    isTeacherRole,
    showToast,
  } = useApp();

  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sort, setSort] = useState('default');
  const [viewMode, setViewMode] = useState('grid');

  const filteredTools = useMemo(() => {
    let list = [...allTools];

    if (catFilter !== 'all') {
      list = list.filter((t) => t.category === catFilter);
    }

    if (statusFilter === 'viewed') {
      list = list.filter((t) => progress.viewedTools.includes(t.id));
    } else if (statusFilter === 'unviewed') {
      list = list.filter((t) => !progress.viewedTools.includes(t.id));
    } else if (statusFilter === 'bookmarked') {
      list = list.filter((t) => bookmarks.includes(t.id));
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.shortDescription.toLowerCase().includes(q) ||
          t.function?.toLowerCase().includes(q)
      );
    }

    if (sort === 'name-asc') list.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'name-desc') list.sort((a, b) => b.name.localeCompare(a.name));
    if (sort === 'quiz-desc') {
      list.sort(
        (a, b) =>
          (progress.quizScores?.[b.id]?.percentage ?? -1) -
          (progress.quizScores?.[a.id]?.percentage ?? -1)
      );
    }

    return list;
  }, [allTools, catFilter, statusFilter, search, sort, progress, bookmarks]);

  const viewedCount = allTools.filter((t) => progress.viewedTools.includes(t.id)).length;
  const quizCompletedCount = Object.keys(progress.quizScores || {}).length;

  const exportCsv = () => {
    const headers = ['ID', 'Nama Alat', 'Kategori', 'Status Belajar', 'Skor Kuis (%)', 'Fungsi Utama'];
    const rows = filteredTools.map((t) => [
      t.id,
      `"${t.name.replace(/"/g, '""')}"`,
      `"${getCategoryLabel(t.category, allCategories)}"`,
      progress.viewedTools.includes(t.id) ? 'Sudah Dipelajari' : 'Belum Dipelajari',
      progress.quizScores?.[t.id]?.percentage ?? '-',
      `"${(t.function || t.shortDescription || '').replace(/"/g, '""')}"`,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'katalog-peralatan-otomotif-smk.csv';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Data katalog berhasil diekspor ke CSV', 'success');
  };

  return (
    <div>
      <Breadcrumb items={[{ label: 'Master Katalog Alat', to: '/katalog' }]} />

      {/* Banner Stats */}
      <div className="banner-stats anim-fade-up">
        <div className="banner-stat">
          <span>Total Peralatan</span>
          <strong>{allTools.length}</strong>
        </div>
        <div className="banner-stat">
          <span>Sudah Dipelajari</span>
          <strong style={{ color: 'var(--k3-green-text)' }}>{viewedCount}</strong>
        </div>
        <div className="banner-stat">
          <span>Belum Dipelajari</span>
          <strong style={{ color: 'var(--k3-amber-text)' }}>{allTools.length - viewedCount}</strong>
        </div>
        <div className="banner-stat">
          <span>Kuis Diselesaikan</span>
          <strong style={{ color: 'var(--k3-blue-text)' }}>{quizCompletedCount}</strong>
        </div>
        <div className="banner-stat">
          <span>Bookmark Tersimpan</span>
          <strong>{bookmarks.length}</strong>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <button
          type="button"
          onClick={() => setCatFilter('all')}
          className={`pill-btn ${catFilter === 'all' ? 'active' : ''}`}
        >
          Semua Kategori ({allTools.length})
        </button>
        {allCategories.map((cat) => {
          const count = allTools.filter((t) => t.category === cat.id || t.category === cat.slug).length;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCatFilter(cat.id)}
              className={`pill-btn ${catFilter === cat.id ? 'active' : ''}`}
            >
              {cat.name} ({count})
            </button>
          );
        })}
      </div>

      {/* Toolbar */}
      <div className={`table-toolbar ${viewMode === 'table' ? 'attached' : ''}`}>
        <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-[240px]">
          <div className="relative flex-1 min-w-[210px] max-w-sm">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: 'var(--text-light)' }}
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama alat atau kegunaan..."
              className="input !pl-9 !py-2"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="select !w-auto !py-2"
          >
            <option value="all">Semua Status</option>
            <option value="viewed">Sudah Dipelajari</option>
            <option value="unviewed">Belum Dipelajari</option>
            <option value="bookmarked">Koleksi Bookmark</option>
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="select !w-auto !py-2"
          >
            <option value="default">Urutan Kurikulum</option>
            <option value="name-asc">Nama Alat (A–Z)</option>
            <option value="name-desc">Nama Alat (Z–A)</option>
            <option value="quiz-desc">Skor Kuis Tertinggi</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button type="button" onClick={exportCsv} className="btn btn-sm">
            <Download size={13} /> Unduh CSV
          </button>

          <div
            className="inline-flex rounded-[8px] p-0.5 border"
            style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
          >
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className="px-2.5 py-1 rounded-[6px] text-xs font-bold flex items-center gap-1.5 cursor-pointer border-none"
              style={{
                background: viewMode === 'grid' ? 'var(--bg-surface)' : 'transparent',
                color: viewMode === 'grid' ? 'var(--text-main)' : 'var(--text-muted)',
              }}
            >
              <LayoutGrid size={13} /> Kartu
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className="px-2.5 py-1 rounded-[6px] text-xs font-bold flex items-center gap-1.5 cursor-pointer border-none"
              style={{
                background: viewMode === 'table' ? 'var(--bg-surface)' : 'transparent',
                color: viewMode === 'table' ? 'var(--text-main)' : 'var(--text-muted)',
              }}
            >
              <Table2 size={13} /> Tabel
            </button>
          </div>
        </div>
      </div>

      {filteredTools.length === 0 ? (
        <div className="panel">
          <div className="panel-body py-14 text-center">
            <p className="text-[14px] font-bold mb-1" style={{ color: 'var(--text-main)' }}>
              Tidak ditemukan peralatan yang sesuai filter
            </p>
            <p className="text-[12.5px] mb-4" style={{ color: 'var(--text-muted)' }}>
              Ubah kata kunci pencarian atau reset filter untuk melihat kembali semua alat.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setCatFilter('all');
                setStatusFilter('all');
              }}
              className="btn"
            >
              <RotateCcw size={13} /> Reset Filter
            </button>
          </div>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 anim-fade-up">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      ) : (
        <>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>No</th>
                  <th>Nama Peralatan</th>
                  <th>Kategori</th>
                  <th>Fungsi Utama</th>
                  <th>Status</th>
                  <th>Skor Kuis</th>
                  <th className="text-right">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredTools.map((tool, idx) => {
                  const isViewed = progress.viewedTools.includes(tool.id);
                  const qScore = progress.quizScores?.[tool.id];
                  const saved = isBookmarked(tool.id);

                  return (
                    <tr
                      key={tool.id}
                      className="cursor-pointer"
                      onClick={() => navigate(`/alat/${tool.id}`)}
                    >
                      <td className="tabular font-semibold" style={{ color: 'var(--text-muted)' }}>
                        {idx + 1}
                      </td>
                      <td>
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 rounded-[7px] overflow-hidden shrink-0 border"
                            style={{ borderColor: 'var(--border-subtle)' }}
                          >
                            <ToolImage tool={tool} configOverride={{ padding: 2 }} />
                          </div>
                          <strong className="text-[13px]" style={{ color: 'var(--text-main)' }}>
                            {tool.name}
                          </strong>
                        </div>
                      </td>
                      <td>
                        <span className={`badge ${getCategoryBadgeClass(tool.category, allCategories)}`}>
                          {getCategoryLabel(tool.category, allCategories)}
                        </span>
                      </td>
                      <td className="max-w-[280px] truncate" style={{ color: 'var(--text-secondary)' }}>
                        {tool.shortDescription}
                      </td>
                      <td>
                        {isViewed ? (
                          <span className="badge badge-success">
                            <CheckCircle2 size={11} /> Dipelajari
                          </span>
                        ) : (
                          <span className="badge badge-neutral">Belum</span>
                        )}
                      </td>
                      <td className="tabular font-bold">
                        {qScore ? (
                          <span className={`badge ${qScore.percentage >= 75 ? 'badge-success' : 'badge-warning'}`}>
                            {qScore.percentage}%
                          </span>
                        ) : (
                          <span style={{ color: 'var(--text-light)' }}>—</span>
                        )}
                      </td>
                      <td className="text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="inline-flex items-center gap-1.5">
                          {isTeacherRole && (
                            <Link
                              to={`/admin?editTool=${encodeURIComponent(tool.id)}`}
                              className="btn btn-icon btn-sm"
                              title="Edit di Studio Guru"
                            >
                              <Edit2 size={12} />
                            </Link>
                          )}
                          <button
                            type="button"
                            onClick={() => toggleBookmark(tool.id)}
                            className="btn btn-icon btn-sm"
                            title="Bookmark"
                          >
                            {saved ? (
                              <BookmarkCheck size={13} style={{ color: 'var(--accent)' }} />
                            ) : (
                              <Bookmark size={13} />
                            )}
                          </button>
                          <Link to={`/alat/${tool.id}`} className="btn btn-sm btn-primary">
                            Buka <ArrowUpRight size={13} />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="table-footer">
            <span>
              Menampilkan <strong className="tabular">{filteredTools.length}</strong> dari{' '}
              <strong className="tabular">{allTools.length}</strong> peralatan
            </span>
            <span>Klik baris untuk membuka detail materi</span>
          </div>
        </>
      )}
    </div>
  );
};

export default CatalogPage;
