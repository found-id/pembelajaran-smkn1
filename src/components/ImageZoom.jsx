import { useState, useEffect } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, X } from 'lucide-react';
import ToolImage from './ToolImage';
import { useApp } from '../context/AppContext';
import { autoCropWhitespace, DEFAULT_IMAGE_CONFIG } from '../utils/imageProcessor';

const ImageZoom = ({ tool, src, alt, className = 'w-full h-72 sm:h-80' }) => {
  const { globalImageSettings } = useApp();
  const [open, setOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [lightboxSrc, setLightboxSrc] = useState(src || tool?.image || '');

  const rawSrc = src || tool?.image || '';
  const label = alt || tool?.name || 'Gambar Peralatan';

  const cfg = {
    ...DEFAULT_IMAGE_CONFIG,
    ...(globalImageSettings || {}),
    ...(tool?.imageConfig || {}),
  };

  useEffect(() => {
    let active = true;
    if (!rawSrc) {
      setLightboxSrc('');
      return () => { active = false; };
    }
    if (cfg.autoCrop) {
      autoCropWhitespace(rawSrc, cfg.tolerance ?? 28).then((res) => {
        if (active) setLightboxSrc(res);
      });
    } else {
      setLightboxSrc(rawSrc);
    }
    return () => { active = false; };
  }, [rawSrc, cfg.autoCrop, cfg.tolerance]);

  useEffect(() => {
    if (!open) {
      setZoomLevel(1);
      return;
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key === '+' || e.key === '=') setZoomLevel((z) => Math.min(2.5, +(z + 0.25).toFixed(2)));
      if (e.key === '-') setZoomLevel((z) => Math.max(0.5, +(z - 0.25).toFixed(2)));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <div
        className="relative group cursor-zoom-in overflow-hidden border-b"
        style={{ borderColor: 'var(--border-light)' }}
        onClick={() => rawSrc && setOpen(true)}
      >
        <ToolImage tool={tool} src={src} alt={label} className={className} hoverZoom />

        {rawSrc && (
          <div
            className="absolute z-10 bottom-3 right-3 px-2.5 py-1 rounded-[8px] text-[11px] font-semibold flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity pointer-events-none"
            style={{
              background: 'rgba(15, 23, 42, 0.76)',
              color: '#ffffff',
              backdropFilter: 'blur(4px)',
            }}
          >
            <ZoomIn size={12} /> Perbesar Gambar
          </div>
        )}
      </div>

      {open && lightboxSrc && (
        <div
          className="zoom-overlay flex-col gap-4"
          onClick={() => setOpen(false)}
        >
          {/* Lightbox Controls */}
          <div
            className="fixed top-5 right-5 z-[210] flex items-center gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.max(0.5, +(z - 0.25).toFixed(2)))}
              className="w-9 h-9 rounded-full flex items-center justify-center bg-white/15 hover:bg-white/25 text-white border border-white/20 cursor-pointer"
              title="Perkecil (-)"
            >
              <ZoomOut size={16} />
            </button>
            <span className="px-2.5 py-1 rounded-full bg-white/15 text-white text-xs font-bold tabular border border-white/20">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.min(2.5, +(z + 0.25).toFixed(2)))}
              className="w-9 h-9 rounded-full flex items-center justify-center bg-white/15 hover:bg-white/25 text-white border border-white/20 cursor-pointer"
              title="Perbesar (+)"
            >
              <ZoomIn size={16} />
            </button>
            <button
              type="button"
              onClick={() => setZoomLevel(1)}
              className="w-9 h-9 rounded-full flex items-center justify-center bg-white/15 hover:bg-white/25 text-white border border-white/20 cursor-pointer"
              title="Ukuran Normal (100%)"
            >
              <RotateCcw size={15} />
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="w-9 h-9 rounded-full flex items-center justify-center bg-red-500/80 hover:bg-red-500 text-white border border-white/20 cursor-pointer ml-1"
              title="Tutup (Esc)"
            >
              <X size={17} />
            </button>
          </div>

          <div
            className="overflow-auto max-w-[94vw] max-h-[84vh] flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxSrc}
              alt={label}
              className="bg-white rounded-[12px] p-3 transition-transform duration-200"
              style={{
                maxWidth: '88vw',
                maxHeight: '78vh',
                objectFit: 'contain',
                transform: `scale(${zoomLevel})`,
                transformOrigin: 'center center',
              }}
            />
          </div>

          <div className="text-white/80 text-xs font-semibold">{label}</div>
        </div>
      )}
    </>
  );
};

export default ImageZoom;
