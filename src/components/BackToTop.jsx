import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="no-print fixed bottom-5 left-5 sm:left-auto sm:right-6 z-40 btn btn-icon shadow-md"
      title="Kembali ke Atas"
      aria-label="Kembali ke Atas"
    >
      <ArrowUp size={15} />
    </button>
  );
};

export default BackToTop;
