import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const Breadcrumb = ({ items = [] }) => {
  return (
    <nav className="no-print flex items-center flex-wrap gap-1.5 text-[12px] mb-4" aria-label="Breadcrumb">
      <Link
        to="/"
        className="inline-flex items-center gap-1 font-semibold no-underline transition-colors hover:text-[var(--accent-hover)]"
        style={{ color: 'var(--text-muted)' }}
      >
        <Home size={12} />
        <span>Dashboard</span>
      </Link>

      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={idx} className="inline-flex items-center gap-1.5">
            <ChevronRight size={12} style={{ color: 'var(--text-light)' }} />
            {isLast || !item.to ? (
              <span className="font-bold truncate max-w-[260px]" style={{ color: 'var(--text-main)' }}>
                {item.label}
              </span>
            ) : (
              <Link
                to={item.to}
                className="font-semibold no-underline transition-colors hover:text-[var(--accent-hover)]"
                style={{ color: 'var(--text-muted)' }}
              >
                {item.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
};

export default Breadcrumb;
