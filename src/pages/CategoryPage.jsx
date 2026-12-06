import { useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Search, LayoutGrid, Table2, CheckCircle2, ArrowUpRight, ArrowLeft, Settings2 } from 'lucide-react';
import ToolCard from '../components/ToolCard';
import ToolImage from '../components/ToolImage';
import Breadcrumb from '../components/Breadcrumb';
import { useApp } from '../context/AppContext';

const CategoryPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { getToolsByCategory, allCategories, progress, userProfile, isTeacherRole } = useApp();

  const category = allCategories.find((c) => c.slug === slug || c.id === slug);
  const tools = getToolsByCategory(slug);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sort, setSort] = useState('default');
  const [view, setView] = useState('grid');

  const filtered = useMemo(() => {
    let result = [...tools];
    if (statusFilter === 'viewed') {
      result = result.filter((t) => progress.viewedTools.includes(t.id));
    } else if (statusFilter === 'unviewed') {
      result = result.filter((t) => !progress.viewedTools.includes(t.id));
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.shortDescription.toLowerCase().includes(q) ||
          t.function?.toLowerCase().includes(q)
      );
    }
    if (sort === 'name-asc') result.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'name-desc') result.sort((a, b) => b.name.localeCompare(a.name));
    return result;
  }, [tools, search, sort, statusFilter, progress.viewedTools]);

  if (!category) {
    return (
      <div className="panel">
        <div className="panel-body py-16 text-center">
          <h2 className="text-lg font-extrabold mb-2">Kategori Tidak Ditemukan</h2>
          <p className="text-sm mb-5" style={{ color: 'var(--text-muted)' }}>
            Kategori peralatan yang Anda tuju tidak tersedia atau telah diubah.
          </p>
          <Link to="/katalog" className="btn btn-primary">
            <ArrowLeft size={14} /> Kembali ke Master Katalog
          </Link>
        </div>
      </div>
    );
  }

  const viewedInCat = tools.filter((t) => progress.viewedTools.includes(t.id)).length;
  const pct = tools.length > 0 ? Math.round((viewedInCat / tools.length) * 100) : 0;

  return (
    <div>
      <Breadcrumb
        items={[
          { label: 'Master Katalog', to: '/katalog' },
          { label: category.name, to: `/kategori/${category.slug}` },
        ]}
      />

      {userProfile.roleCode !== 'SISWA' && (
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {allCategories.map((cat) => (
            <Link
              key={cat.id}
              to={`/kategori/${cat.slug}`}
              className={`pill-btn no-underline ${cat.slug === slug ? 'active' : ''}`}
            >
              <span>{cat.code}</span>
              <span>•</span>
              <span>{cat.name}</span>
            </Link>
          ))}
        </div>
      )}

      {/* Category Hero Panel */}
      <div className="dash-toolbar anim-fade-up">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-1.5">
            <span className={`badge ${category.badgeTone || 'badge-info'}`}>{category.code}</span>
            {category.englishName && (
              <span className="text-[12px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-light)' }}>
                {category.englishName}
              </span>
            )}
          </div>
          <h1>{category.name}</h1>
          <p className="mt-1 leading-relaxed">{category.description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {isTeacherRole && (
            <Link to="/admin?section=categories" className="btn btn-sm">
              <Settings2 size={14} /> Edit Kategori
            </Link>
          )}
          <div
            className="p-3.5 rounded-[12px] border min-w-[200px]"
            style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex items-center justify-between text-[12px] font-bold mb-1.5">
              <span style={{ color: 'var(--text-secondary)' }}>Progres Kategori</span>
              <span className="tabular" style={{ color: 'var(--accent-hover)' }}>
                {viewedInCat}/{tools.length} ({pct}%)
              </span>
            </div>
            <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--bg-surface)' }}>
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${pct}%`, background: category.color || 'var(--accent)' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className={`table-toolbar ${view === 'list' ? 'attached' : ''}`}>
        <div className="flex flex-wrap items-center gap-2.5 flex-1">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: 'var(--text-light)' }}
            />
            <input
              type="text"
              placeholder={`Cari di ${category.name}...`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input !pl-9 !py-2"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="select !w-auto !py-2"
          >
            <option value="all">Semua Alat ({tools.length})</option>
            <option value="viewed">Sudah Dipelajari ({viewedInCat})</option>
            <option value="unviewed">Belum Dipelajari ({tools.length - viewedInCat})</option>
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="select !w-auto !py-2"
          >
            <option value="default">Urutan Standar</option>
            <option value="name-asc">Nama A – Z</option>
            <option value="name-desc">Nama Z – A</option>
          </select>
        </div>

        <div
          className="inline-flex rounded-[8px] p-0.5 border"
          style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
        >
          <button
            type="button"
            onClick={() => setView('grid')}
            className="px-2.5 py-1 rounded-[6px] text-xs font-bold flex items-center gap-1.5 cursor-pointer border-none"
            style={{
              background: view === 'grid' ? 'var(--bg-surface)' : 'transparent',
              color: view === 'grid' ? 'var(--text-main)' : 'var(--text-muted)',
            }}
          >
            <LayoutGrid size={13} /> Kartu
          </button>
          <button
            type="button"
            onClick={() => setView('list')}
            className="px-2.5 py-1 rounded-[6px] text-xs font-bold flex items-center gap-1.5 cursor-pointer border-none"
            style={{
              background: view === 'list' ? 'var(--bg-surface)' : 'transparent',
              color: view === 'list' ? 'var(--text-main)' : 'var(--text-muted)',
            }}
          >
            <Table2 size={13} /> Tabel
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="panel">
          <div className="panel-body py-14 text-center">
            <p className="text-sm font-semibold mb-2" style={{ color: 'var(--text-secondary)' }}>
              Tidak ditemukan alat untuk kriteria pencarian ini.
            </p>
            <button
              type="button"
              onClick={() => { setSearch(''); setStatusFilter('all'); }}
              className="btn btn-sm"
            >
              Reset Pencarian
            </button>
          </div>
        </div>
      ) : view === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 anim-fade-up">
          {filtered.map((tool) => (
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
                  <th>Nama Alat</th>
                  <th>Deskripsi Singkat</th>
                  <th>Status</th>
                  <th className="text-right">Modul</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((tool, idx) => {
                  const viewed = progress.viewedTools.includes(tool.id);
                  return (
                    <tr
                      key={tool.id}
                      className="cursor-pointer"
                      onClick={() => navigate(`/alat/${tool.id}`)}
                    >
                      <td className="tabular font-semibold">{idx + 1}</td>
                      <td>
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 rounded-[7px] overflow-hidden shrink-0 border"
                            style={{ borderColor: 'var(--border-subtle)' }}
                          >
                            <ToolImage tool={tool} configOverride={{ padding: 2 }} />
                          </div>
                          <strong style={{ color: 'var(--text-main)' }}>{tool.name}</strong>
                        </div>
                      </td>
                      <td className="max-w-md truncate" style={{ color: 'var(--text-muted)' }}>
                        {tool.shortDescription}
                      </td>
                      <td>
                        {viewed ? (
                          <span className="badge badge-success">
                            <CheckCircle2 size={11} /> Dipelajari
                          </span>
                        ) : (
                          <span className="badge badge-neutral">Belum</span>
                        )}
                      </td>
                      <td className="text-right">
                        <Link
                          to={`/alat/${tool.id}`}
                          onClick={(e) => e.stopPropagation()}
                          className="btn btn-sm btn-primary"
                        >
                          Pelajari <ArrowUpRight size={13} />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="table-footer">
            <span>Menampilkan {filtered.length} alat pada kategori {category.name}</span>
          </div>
        </>
      )}
    </div>
  );
};

export default CategoryPage;
