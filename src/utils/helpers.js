import defaultCategories from '../data/categories';

export const formatDate = (dateString) => {
  if (!dateString) return '-';
  return new Date(dateString).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const slugify = (text) => {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
};

export const truncate = (text, maxLength = 100) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
};

const readStoredCategories = () => {
  try {
    const raw = localStorage.getItem('smk_categories_v2');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore
  }
  return defaultCategories;
};

export const getCategoryLabel = (categoryId, categoriesList) => {
  const list = categoriesList || readStoredCategories();
  const found = list.find((c) => c.id === categoryId || c.slug === categoryId);
  return found ? found.name : categoryId;
};

export const getCategoryCode = (categoryId, categoriesList) => {
  const list = categoriesList || readStoredCategories();
  const found = list.find((c) => c.id === categoryId || c.slug === categoryId);
  return found?.code || 'MOD';
};

export const getCategoryColor = (categoryId, categoriesList) => {
  const list = categoriesList || readStoredCategories();
  const found = list.find((c) => c.id === categoryId || c.slug === categoryId);
  return found?.color || '#2563EB';
};

export const getCategoryBadgeClass = (categoryId, categoriesList) => {
  const list = categoriesList || readStoredCategories();
  const found = list.find((c) => c.id === categoryId || c.slug === categoryId);
  return found?.badgeTone || 'badge-info';
};

export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
};

export const shuffleArray = (array) => {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

export const calculateScore = (answers, questions) => {
  let correct = 0;
  questions.forEach((q, idx) => {
    const userAnswer = answers[idx];
    if (userAnswer !== undefined && userAnswer !== null) {
      if (q.type === 'matching') {
        if (JSON.stringify(userAnswer) === JSON.stringify(q.correctAnswer)) correct++;
      } else if (userAnswer === q.correctAnswer) {
        correct++;
      }
    }
  });
  return correct;
};

export const calculateNGain = (prePct, postPct) => {
  if (prePct === null || prePct === undefined || postPct === null || postPct === undefined) return null;
  if (prePct >= 100) return { score: 1, category: 'Tinggi (Optimal)', tone: 'badge-success' };
  const gain = (postPct - prePct) / (100 - prePct);
  const rounded = Math.round(gain * 100) / 100;
  if (rounded >= 0.7) return { score: rounded, category: 'Tinggi', tone: 'badge-success' };
  if (rounded >= 0.3) return { score: rounded, category: 'Sedang', tone: 'badge-info' };
  if (rounded >= 0) return { score: rounded, category: 'Rendah', tone: 'badge-warning' };
  return { score: rounded, category: 'Menurun', tone: 'badge-danger' };
};

export const getScoreLabel = (percentage, kkm = 75) => {
  if (percentage >= 90) return 'Sangat Kompeten';
  if (percentage >= 82) return 'Kompeten';
  if (percentage >= kkm) return 'Cukup Kompeten (Tuntas)';
  if (percentage >= 60) return 'Perlu Remedial';
  return 'Belum Kompeten';
};

export const printPage = () => {
  window.print();
};
