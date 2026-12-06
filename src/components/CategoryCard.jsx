import { Link } from 'react-router-dom';
import { Wrench, Zap, Settings, Cpu, Ruler, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

const iconMap = {
  Wrench,
  Zap,
  Ruler,
  Settings,
  Cpu,
};

const CategoryCard = ({ category }) => {
  const { allTools, progress } = useApp();
  const Icon = iconMap[category.icon] || Wrench;

  const catTools = allTools.filter((t) => t.category === category.id);
  const viewedCount = catTools.filter((t) => progress.viewedTools.includes(t.id)).length;
  const pct = catTools.length > 0 ? Math.round((viewedCount / catTools.length) * 100) : 0;

  return (
    <Link
      to={`/kategori/${category.slug}`}
      className="group block rounded-[15px] border p-5 no-underline transition-all duration-200 hover:-translate-y-0.5"
      style={{
        background: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
        boxShadow: 'var(--shadow-xs)',
      }}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="kpi-icon-pill">
          <Icon size={16} />
        </div>
        <span className={`badge ${category.badgeTone || 'badge-neutral'}`}>
          {category.code || 'MODUL'} • {catTools.length} Alat
        </span>
      </div>

      <h3 className="text-[15px] font-extrabold mb-0.5" style={{ color: 'var(--text-main)' }}>
        {category.name}
      </h3>
      <div className="text-[11px] font-semibold uppercase tracking-wider mb-2.5" style={{ color: 'var(--text-light)' }}>
        {category.englishName}
      </div>

      <p className="text-[12.5px] leading-relaxed mb-4 line-clamp-2" style={{ color: 'var(--text-muted)' }}>
        {category.description}
      </p>

      {/* Progress bar */}
      <div className="mb-3">
        <div className="flex items-center justify-between text-[11px] font-semibold mb-1">
          <span style={{ color: 'var(--text-muted)' }}>Progres Modul</span>
          <span className="tabular" style={{ color: 'var(--text-main)' }}>
            {viewedCount}/{catTools.length} ({pct}%)
          </span>
        </div>
        <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--bg-subtle)' }}>
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${pct}%`, background: 'var(--accent)' }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-[12px] font-bold" style={{ color: 'var(--accent-hover)' }}>
        <span>Pelajari Kategori</span>
        <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
};

export default CategoryCard;
