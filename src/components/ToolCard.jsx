import { Link, useNavigate } from 'react-router-dom';
import { Bookmark, BookmarkCheck, ArrowRight, CheckCircle2, Award, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getCategoryBadgeClass, getCategoryLabel, truncate } from '../utils/helpers';
import ToolImage from './ToolImage';

const ToolCard = ({ tool }) => {
  const navigate = useNavigate();
  const { toggleBookmark, isBookmarked, progress, allCategories, isTeacherRole } = useApp();

  const bookmarked = isBookmarked(tool.id);
  const viewed = progress.viewedTools.includes(tool.id);
  const quizScore = progress.quizScores?.[tool.id];

  return (
    <div
      className="group flex flex-col rounded-[15px] border overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-border)]"
      style={{
        background: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
        boxShadow: 'var(--shadow-xs)',
      }}
    >
      {/* Thumbnail Area */}
      <div
        className="relative h-48 overflow-hidden border-b"
        style={{ borderColor: 'var(--border-light)' }}
      >
        <Link to={`/alat/${tool.id}`} className="block w-full h-full no-underline">
          <ToolImage tool={tool} className="w-full h-full" hoverZoom />
        </Link>

        {/* Top-left Status Badges */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 z-10 pointer-events-none">
          {viewed && (
            <span className="badge badge-success shadow-xs">
              <CheckCircle2 size={11} /> Dipelajari
            </span>
          )}
          {quizScore && (
            <span className="badge badge-accent shadow-xs tabular">
              <Award size={11} /> {quizScore.percentage}%
            </span>
          )}
        </div>

        {/* Top-right Action Buttons (Independent, 100% clickable) */}
        <div className="absolute z-10 top-2.5 right-2.5 flex items-center gap-1.5">
          {isTeacherRole && (
            <button
              type="button"
              onClick={() => navigate(`/admin?editTool=${encodeURIComponent(tool.id)}`)}
              className="w-8 h-8 rounded-[8px] border flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
              style={{
                background: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--accent-hover)',
                boxShadow: 'var(--shadow-xs)',
              }}
              title="Edit Materi & Auto-Crop Gambar (Guru)"
            >
              <SlidersHorizontal size={13} />
            </button>
          )}

          <button
            type="button"
            onClick={() => toggleBookmark(tool.id)}
            className="w-8 h-8 rounded-[8px] border flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
            style={{
              background: bookmarked ? 'var(--accent)' : 'var(--bg-surface)',
              borderColor: bookmarked ? 'var(--accent)' : 'var(--border-subtle)',
              color: bookmarked ? '#ffffff' : 'var(--text-muted)',
              boxShadow: 'var(--shadow-xs)',
            }}
            title={bookmarked ? 'Hapus dari Bookmark' : 'Simpan ke Bookmark'}
          >
            {bookmarked ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
          </button>
        </div>
      </div>

      {/* Card Body */}
      <Link
        to={`/alat/${tool.id}`}
        className="p-4 flex-1 flex flex-col justify-between no-underline"
      >
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className={`badge ${getCategoryBadgeClass(tool.category, allCategories)}`}>
              {getCategoryLabel(tool.category, allCategories)}
            </span>
            {tool.quizQuestions?.length > 0 && (
              <span className="text-[11px] font-semibold tabular" style={{ color: 'var(--text-light)' }}>
                {tool.quizQuestions.length} Soal
              </span>
            )}
          </div>

          <h3
            className="font-bold text-[14px] leading-snug mb-1.5 group-hover:text-[var(--accent-hover)] transition-colors"
            style={{ color: 'var(--text-main)' }}
          >
            {tool.name}
          </h3>

          <p className="text-[12.5px] leading-relaxed mb-4" style={{ color: 'var(--text-muted)' }}>
            {truncate(tool.shortDescription, 88)}
          </p>
        </div>

        <div
          className="pt-3 border-t flex items-center justify-between text-[12px] font-bold"
          style={{ borderColor: 'var(--border-light)', color: 'var(--accent-hover)' }}
        >
          <span>Buka Modul Materi</span>
          <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
        </div>
      </Link>
    </div>
  );
};

export default ToolCard;
