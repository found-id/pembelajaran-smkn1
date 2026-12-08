import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const CollapsibleSection = ({
  id,
  title,
  subtitle,
  icon: Icon,
  iconColor = 'var(--accent)',
  badge,
  rightSlot,
  defaultOpen = true,
  open: controlledOpen,
  onOpenChange,
  headerStyle,
  panelStyle,
  bodyClassName = 'panel-body',
  className = '',
  printAlwaysOpen = true,
  children,
}) => {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : internalOpen;

  useEffect(() => {
    if (!id) return;
    const handleHashJump = () => {
      if (window.location.hash === `#${id}`) {
        if (!isControlled) setInternalOpen(true);
        onOpenChange?.(true);
      }
    };
    window.addEventListener('hashchange', handleHashJump);
    return () => window.removeEventListener('hashchange', handleHashJump);
  }, [id, isControlled, onOpenChange]);

  const toggle = () => {
    const next = !isOpen;
    if (!isControlled) setInternalOpen(next);
    onOpenChange?.(next);
  };

  return (
    <section
      id={id}
      data-collapsible="true"
      data-open={isOpen ? '1' : '0'}
      className={`panel scroll-mt-24 ${className}`}
      style={panelStyle}
    >
      <div
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggle();
          }
        }}
        className="panel-header cursor-pointer select-none transition-colors hover:bg-[var(--bg-subtle)]"
        style={{
          borderBottom: isOpen ? '1px solid var(--border-light)' : '1px solid transparent',
          ...headerStyle,
        }}
      >
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          {Icon && (
            <span
              className="w-7 h-7 rounded-[8px] flex items-center justify-center shrink-0"
              style={{ background: 'var(--bg-subtle)', color: iconColor }}
            >
              <Icon size={15} />
            </span>
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="m-0 text-[13.8px] font-bold truncate" style={{ color: 'var(--text-main)' }}>
                {title}
              </h3>
              {badge}
            </div>
            {subtitle && (
              <span className="block text-[11.5px] truncate mt-0.5" style={{ color: 'var(--text-muted)' }}>
                {subtitle}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {rightSlot && (
            <div onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>
              {rightSlot}
            </div>
          )}
          <span
            className="w-7 h-7 rounded-[7px] inline-flex items-center justify-center transition-transform duration-200 no-print"
            style={{
              color: 'var(--text-muted)',
              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            }}
          >
            <ChevronDown size={15} />
          </span>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div className={bodyClassName}>{children}</div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isOpen && printAlwaysOpen && (
        <div className={`hidden print:block ${bodyClassName}`}>{children}</div>
      )}
    </section>
  );
};

export default CollapsibleSection;
