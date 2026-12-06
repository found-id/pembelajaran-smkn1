import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, ArrowRight, BookOpen } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ToolCard from '../components/ToolCard';
import Breadcrumb from '../components/Breadcrumb';

const BookmarkPage = () => {
  const { bookmarks, allTools, allCategories } = useApp();
  const [catFilter, setCatFilter] = useState('all');

  const bookmarkedTools = allTools.filter((t) => bookmarks.includes(t.id));
  const filtered =
    catFilter === 'all'
      ? bookmarkedTools
      : bookmarkedTools.filter((t) => t.category === catFilter);

  return (
    <div>
      <Breadcrumb items={[{ label: 'Koleksi Bookmark', to: '/bookmark' }]} />

      <div className="dash-toolbar anim-fade-up">
        <div className="dash-toolbar-title">
          <h1>Koleksi Materi Tersimpan (Bookmark)</h1>
          <p>
            Daftar peralatan penting pilihan Anda untuk akses cepat saat mengajar di kelas atau belajar mandiri.
          </p>
        </div>
        <span className="badge badge-accent tabular">{bookmarkedTools.length} Alat Tersimpan</span>
      </div>

      {bookmarkedTools.length === 0 ? (
        <div className="panel anim-fade-up">
          <div className="panel-body py-16 text-center">
            <div
              className="w-12 h-12 rounded-[12px] mx-auto mb-3 flex items-center justify-center"
              style={{ background: 'var(--bg-subtle)', color: 'var(--text-light)' }}
            >
              <Bookmark size={22} />
            </div>
            <h2 className="text-[16px] font-extrabold mb-1" style={{ color: 'var(--text-main)' }}>
              Belum Ada Materi di Koleksi Bookmark
            </h2>
            <p className="text-[13px] max-w-md mx-auto mb-5" style={{ color: 'var(--text-muted)' }}>
              Klik ikon penanda (Bookmark) di sudut kanan atas kartu alat atau halaman detail materi untuk menyimpannya di sini.
            </p>
            <Link to="/katalog" className="btn btn-primary">
              <BookOpen size={15} /> Jelajahi Katalog Alat <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <button
              type="button"
              onClick={() => setCatFilter('all')}
              className={`pill-btn ${catFilter === 'all' ? 'active' : ''}`}
            >
              Semua ({bookmarkedTools.length})
            </button>
            {allCategories.map((cat) => {
              const cnt = bookmarkedTools.filter((t) => t.category === cat.id || t.category === cat.slug).length;
              if (cnt === 0) return null;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCatFilter(cat.id)}
                  className={`pill-btn ${catFilter === cat.id ? 'active' : ''}`}
                >
                  {cat.name} ({cnt})
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 anim-fade-up">
            {filtered.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default BookmarkPage;
