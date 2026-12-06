import { useState, useEffect } from 'react';
import { Wrench } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { autoCropWhitespace, DEFAULT_IMAGE_CONFIG } from '../utils/imageProcessor';

const ToolImage = ({
  tool,
  src: propSrc,
  alt: propAlt,
  configOverride,
  className = 'w-full h-full',
  hoverZoom = false,
}) => {
  const { globalImageSettings } = useApp();
  const rawSrc = propSrc ?? tool?.image ?? '';
  const alt = propAlt ?? tool?.name ?? 'Ilustrasi Alat';

  // Gabungkan pengaturan global -> pengaturan per alat -> override prop (misal di Live Preview Editor)
  const cfg = {
    ...DEFAULT_IMAGE_CONFIG,
    ...(globalImageSettings || {}),
    ...(tool?.imageConfig || {}),
    ...(configOverride || {}),
  };

  const [displaySrc, setDisplaySrc] = useState(rawSrc);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    let active = true;
    setImgError(false);

    if (!rawSrc) {
      setDisplaySrc('');
      return () => { active = false; };
    }

    if (cfg.autoCrop) {
      autoCropWhitespace(rawSrc, cfg.tolerance ?? 28).then((cropped) => {
        if (active) setDisplaySrc(cropped);
      });
    } else {
      setDisplaySrc(rawSrc);
    }

    return () => {
      active = false;
    };
  }, [rawSrc, cfg.autoCrop, cfg.tolerance]);

  const resolveBg = () => {
    if (cfg.bg === 'subtle') return 'var(--bg-subtle)';
    if (cfg.bg === 'surface') return 'var(--bg-surface)';
    if (cfg.bg === 'transparent') return 'transparent';
    return cfg.bg || '#ffffff';
  };

  if (!displaySrc || imgError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-1.5 select-none ${className}`}
        style={{ background: 'var(--bg-subtle)', color: 'var(--text-light)' }}
      >
        <Wrench size={24} />
        <span className="text-[11px] font-semibold text-center px-2 truncate max-w-full">
          {alt}
        </span>
      </div>
    );
  }

  const scaleFactor = (Number(cfg.scale) || 100) / 100;
  const padPx = cfg.fit === 'cover' ? 0 : Math.max(0, Number(cfg.padding ?? 10));

  return (
    <div
      className={`relative overflow-hidden flex items-center justify-center ${className}`}
      style={{ background: resolveBg() }}
    >
      <img
        src={displaySrc}
        alt={alt}
        onError={() => setImgError(true)}
        loading="lazy"
        className={`w-full h-full transition-transform duration-300 ${
          hoverZoom ? 'group-hover:scale-[1.04]' : ''
        }`}
        style={{
          objectFit: cfg.fit === 'cover' ? 'cover' : 'contain',
          objectPosition: `${cfg.posX ?? 50}% ${cfg.posY ?? 50}%`,
          padding: `${padPx}px`,
          transform: scaleFactor !== 1 ? `scale(${scaleFactor})` : undefined,
        }}
      />
    </div>
  );
};

export default ToolImage;

