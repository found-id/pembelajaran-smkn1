import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X, ChevronLeft, ChevronRight, ChevronDown, List,
  ShieldAlert, AlertTriangle, CheckCircle2, Wrench, Sparkles,
  Play, HelpCircle, Info, ShieldCheck, Layers,
  RotateCcw, Eye, ExternalLink, Sun, Moon, ArrowRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import ToolImage from './ToolImage';
import { getCategoryLabel, getCategoryCode } from '../utils/helpers';

const chunkArray = (arr, size) => {
  if (!Array.isArray(arr) || arr.length === 0) return [];
  const out = [];
  for (let i = 0; i < arr.length; i += size) {
    out.push(arr.slice(i, i + size));
  }
  return out;
};

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.055, delayChildren: 0.04 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
  },
};

const slideVariants = {
  enter: (direction) => ({
    x: direction >= 0 ? 32 : -32,
    opacity: 0,
    scale: 0.985,
    filter: 'blur(10px)',
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (direction) => ({
    x: direction >= 0 ? -32 : 32,
    opacity: 0,
    scale: 0.985,
    filter: 'blur(10px)',
    transition: { duration: 0.2, ease: [0.4, 0, 1, 1] },
  }),
};

const extractYoutubeId = (raw) => {
  if (!raw) return '';
  const str = String(raw).trim();
  const match = str.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([A-Za-z0-9_-]{6,15})/);
  return match ? match[1] : str;
};

const PresentationDeck = () => {
  const location = useLocation();
  const {
    presentationMode,
    presentationTarget,
    closePresentation,
    openPresentation,
    darkMode,
    toggleDarkMode,
    appSettings,
    allCategories,
    allTools,
    allJobsheets,
    k3Data,
    generalQuestions,
    quizPool,
  } = useApp();

  const [slideIndex, setSlideIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [outlineOpen, setOutlineOpen] = useState(false);
  const [topicMenuOpen, setTopicMenuOpen] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [galleryPerSlide, setGalleryPerSlide] = useState(4); // 1 | 4 tools per slide
  const topicMenuRef = useRef(null);
  const idleTimerRef = useRef(null);

  // Interactive Quiz State inside PPT Deck
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizRevealed, setQuizRevealed] = useState({});

  // Determine active deck subject from explicit target or current URL
  const activeDeckSpec = useMemo(() => {
    if (presentationTarget?.type) {
      return presentationTarget;
    }
    const p = location.pathname;
    if (p.startsWith('/alat/')) {
      return { type: 'tool', id: p.replace('/alat/', '') };
    }
    if (p.startsWith('/kategori/')) {
      return { type: 'category', id: p.replace('/kategori/', '') };
    }
    if (p === '/k3lh') {
      return { type: 'k3' };
    }
    if (p === '/jobsheet') {
      const params = new URLSearchParams(location.search);
      return { type: 'jobsheet', id: params.get('id') || allJobsheets[0]?.id };
    }
    return { type: 'overview' };
  }, [presentationTarget, location.pathname, location.search, allJobsheets]);

  // Build Dynamic Slides based on Content
  const deck = useMemo(() => {
    const slides = [];
    let deckTitle = `${appSettings.appName} — Presentasi Materi`;

    // ==================== 1. TOOL INFOGRAPHIC DECK ====================
    if (activeDeckSpec.type === 'tool') {
      const tool = allTools.find((t) => t.id === activeDeckSpec.id) || allTools[0];
      if (tool) {
        const catLabel = getCategoryLabel(tool.category, allCategories);
        const catCode = getCategoryCode(tool.category, allCategories);
        deckTitle = `${tool.name} (${catLabel})`;

        slides.push({
          id: 'tool-cover',
          tag: `${catCode} • ${catLabel}`,
          title: tool.name,
          kind: 'tool-cover',
          tool,
          catLabel,
        });

        if (tool.description || tool.workingPrinciple) {
          slides.push({
            id: 'tool-concept',
            tag: 'Konsep & Mekanisme',
            title: 'Karakteristik & Prinsip Kerja',
            kind: 'tool-concept',
            tool,
          });
        }

        if (tool.advantages?.length > 0 || tool.disadvantages?.length > 0) {
          slides.push({
            id: 'tool-proscons',
            tag: 'Analisis Teknis',
            title: 'Keunggulan vs Keterbatasan Alat',
            kind: 'tool-proscons',
            tool,
          });
        }

        const sopChunks = chunkArray(tool.usageInstructions || [], 4);
        sopChunks.forEach((steps, idx) => {
          slides.push({
            id: `tool-sop-${idx}`,
            tag: 'Standar Operasional Prosedur (SOP)',
            title:
              sopChunks.length > 1
                ? `Prosedur Penggunaan (Bagian ${idx + 1}/${sopChunks.length})`
                : 'Alur Prosedur Penggunaan (SOP)',
            kind: 'tool-sop',
            steps,
            startNumber: idx * 4 + 1,
          });
        });

        if (tool.safetyTips?.length > 0 || tool.commonMistakes?.length > 0) {
          slides.push({
            id: 'tool-safety',
            tag: 'Keselamatan Bengkel',
            title: 'Standar K3LH & Kesalahan Umum',
            kind: 'tool-safety',
            tool,
          });
        }

        if (tool.maintenance?.length > 0 || tool.interestingFacts?.length > 0) {
          slides.push({
            id: 'tool-5r',
            tag: 'Perawatan & Wawasan',
            title: 'Perawatan 5R & Fakta Industri',
            kind: 'tool-5r',
            tool,
          });
        }

        if (tool.youtubeVideoId) {
          slides.push({
            id: 'tool-video',
            tag: 'Visual Audio Bengkel',
            title: 'Video Demonstrasi Penggunaan',
            kind: 'tool-video',
            ytId: extractYoutubeId(tool.youtubeVideoId),
            toolName: tool.name,
          });
        }

        const questions = tool.quizQuestions || [];
        questions.forEach((q, idx) => {
          slides.push({
            id: `tool-quiz-${q.id || idx}`,
            tag: `Evaluasi Pemahaman • Soal ${idx + 1}/${questions.length}`,
            title: `Uji Pemahaman: ${tool.name}`,
            kind: 'quiz',
            question: q,
            qKey: `tool-${tool.id}-${idx}`,
            number: idx + 1,
            total: questions.length,
          });
        });
      }
    }

    // ==================== 2. CATEGORY MODULE DECK ====================
    else if (activeDeckSpec.type === 'category') {
      const cat =
        allCategories.find((c) => c.slug === activeDeckSpec.id || c.id === activeDeckSpec.id) ||
        allCategories[0];
      if (cat) {
        const catTools = allTools.filter((t) => t.category === cat.id || t.category === cat.slug);
        deckTitle = `Modul ${cat.name}`;

        slides.push({
          id: 'cat-cover',
          tag: `Modul Kategori • ${cat.code}`,
          title: cat.name,
          kind: 'cat-cover',
          category: cat,
          toolCount: catTools.length,
        });

        const toolGroups = chunkArray(catTools, galleryPerSlide);
        toolGroups.forEach((group, idx) => {
          slides.push({
            id: `cat-gallery-${galleryPerSlide}-${idx}`,
            tag: `${cat.name} • ${galleryPerSlide === 1 ? `Alat ${idx + 1}/${toolGroups.length}` : `Galeri ${idx + 1}/${toolGroups.length}`}`,
            title: galleryPerSlide === 1 ? group[0].name : `Katalog Visual ${cat.name}`,
            kind: galleryPerSlide === 1 ? 'tool-cover' : 'tool-gallery',
            tool: group[0],
            tools: group,
          });
        });

        const catQuestions = catTools
          .flatMap((t) => (t.quizQuestions || []).map((q) => ({ ...q, toolName: t.name })))
          .slice(0, 4);

        catQuestions.forEach((q, idx) => {
          slides.push({
            id: `cat-quiz-${idx}`,
            tag: `Kuis Modul ${cat.code} • Soal ${idx + 1}/${catQuestions.length}`,
            title: `Evaluasi Kelas: ${q.toolName || cat.name}`,
            kind: 'quiz',
            question: q,
            qKey: `cat-${cat.id}-${idx}`,
            number: idx + 1,
            total: catQuestions.length,
          });
        });
      }
    }

    // ==================== 3. K3LH & SAFETY BRIEFING DECK ====================
    else if (activeDeckSpec.type === 'k3') {
      deckTitle = 'Briefing K3LH, Budaya 5R & Standar Torsi';

      slides.push({
        id: 'k3-cover',
        tag: 'Safety First • Zero Accident',
        title: 'Standar Keselamatan Kerja Bengkel (K3LH)',
        kind: 'k3-cover',
      });

      if (k3Data.apdItems?.length > 0) {
        slides.push({
          id: 'k3-apd',
          tag: 'Alat Pelindung Diri',
          title: 'APD Wajib Praktikan di Bengkel',
          kind: 'k3-apd',
          items: k3Data.apdItems.slice(0, 6),
        });
      }

      if (k3Data.budaya5R?.length > 0) {
        slides.push({
          id: 'k3-5r',
          tag: 'Standar Industri Manufaktur',
          title: 'Budaya Kerja 5R / 5S Otomotif',
          kind: 'k3-5r',
          items: k3Data.budaya5R,
        });
      }

      if (k3Data.emergencyProcedures?.length > 0 || k3Data.safetyPyramid?.length > 0) {
        slides.push({
          id: 'k3-emergency',
          tag: 'Mitigasi Risiko',
          title: 'Piramida Insiden & Tanggap Darurat',
          kind: 'k3-emergency',
          pyramid: k3Data.safetyPyramid || [],
          emergency: k3Data.emergencyProcedures || [],
        });
      }

      if (k3Data.torqueReferenceTable?.length > 0) {
        slides.push({
          id: 'k3-torque',
          tag: 'Spesifikasi Pengencangan',
          title: 'Referensi Standar Momen Torsi Baut',
          kind: 'k3-torque',
          rows: k3Data.torqueReferenceTable.slice(0, 7),
        });
      }

      generalQuestions.slice(0, 4).forEach((q, idx, arr) => {
        slides.push({
          id: `k3-quiz-${idx}`,
          tag: `Evaluasi K3LH • Soal ${idx + 1}/${arr.length}`,
          title: 'Uji Kesiapan Keselamatan Bengkel',
          kind: 'quiz',
          question: q,
          qKey: `k3-q-${idx}`,
          number: idx + 1,
          total: arr.length,
        });
      });
    }

    // ==================== 4. JOBSHEET / LKPD BRIEFING DECK ====================
    else if (activeDeckSpec.type === 'jobsheet') {
      const js = allJobsheets.find((j) => j.id === activeDeckSpec.id) || allJobsheets[0];
      if (js) {
        deckTitle = `${js.code} — ${js.title}`;
        const reqTools = (js.requiredTools || [])
          .map((id) => allTools.find((t) => t.id === id))
          .filter(Boolean);

        slides.push({
          id: 'js-cover',
          tag: `Briefing Praktikum • ${js.code}`,
          title: js.title,
          kind: 'js-cover',
          jobsheet: js,
        });

        slides.push({
          id: 'js-prep',
          tag: 'Kesiapan Praktikum',
          title: 'Checklist APD & Peralatan Wajib',
          kind: 'js-prep',
          jobsheet: js,
          reqTools,
        });

        const stepChunks = chunkArray(js.steps || [], 4);
        stepChunks.forEach((steps, idx) => {
          slides.push({
            id: `js-steps-${idx}`,
            tag: `${js.code} • Tahap Kerja`,
            title:
              stepChunks.length > 1
                ? `Prosedur Kerja Praktikum (${idx + 1}/${stepChunks.length})`
                : 'Prosedur Langkah Kerja Praktikum',
            kind: 'tool-sop',
            steps,
            startNumber: idx * 4 + 1,
          });
        });
      }
    }

    // ==================== 4b. PRE-TEST / POST-TEST LCD GUIDE ====================
    else if (activeDeckSpec.type === 'pretest' || activeDeckSpec.type === 'posttest') {
      const isPre = activeDeckSpec.type === 'pretest';
      const count = isPre ? (appSettings.preTestCount || 10) : (appSettings.postTestCount || 15);
      const mins = isPre ? (appSettings.preTestMinutes || 10) : (appSettings.postTestMinutes || 15);
      const listQs = (quizPool || []).slice(0, count);
      deckTitle = isPre ? 'Panduan Pre-Test Diagnostik (LCD Kelas)' : 'Panduan Post-Test Evaluasi (LCD Kelas)';

      slides.push({
        id: `${activeDeckSpec.type}-cover`,
        tag: `Evaluasi Kelas • KKM ≥ ${appSettings.kkm}`,
        title: isPre ? 'Briefing Pre-Test Diagnostik' : 'Pembahasan Post-Test Kompetensi',
        kind: 'k3-cover',
      });

      listQs.forEach((q, idx) => {
        slides.push({
          id: `${activeDeckSpec.type}-q-${idx}`,
          tag: `${isPre ? 'Pre-Test' : 'Post-Test'} (${mins} Menit) • Soal ${idx + 1}/${listQs.length}`,
          title: `Diskusi Soal #${idx + 1}: ${q.toolName || 'Evaluasi Otomotif'}`,
          kind: 'quiz',
          question: q,
          qKey: `${activeDeckSpec.type}-${idx}`,
          number: idx + 1,
          total: listQs.length,
        });
      });
    }

    // ==================== 5. CURRICULUM OVERVIEW DECK ====================
    else {
      deckTitle = `${appSettings.appName} — Ringkasan Kurikulum Otomotif`;

      slides.push({
        id: 'ov-cover',
        tag: appSettings.schoolName,
        title: `${appSettings.appName}: ${appSettings.appSubtitle}`,
        kind: 'ov-cover',
      });

      slides.push({
        id: 'ov-categories',
        tag: 'Peta Kompetensi Kurikulum',
        title: `${allCategories.length} Kategori Utama Peralatan Otomotif`,
        kind: 'ov-categories',
      });

      if (k3Data.budaya5R?.length > 0) {
        slides.push({
          id: 'ov-5r',
          tag: 'Disiplin Bengkel',
          title: 'Fondasi Budaya Kerja 5R / 5S',
          kind: 'k3-5r',
          items: k3Data.budaya5R,
        });
      }

      const firstVideoTool = allTools.find((t) => Boolean(t.youtubeVideoId));
      if (firstVideoTool) {
        slides.push({
          id: 'ov-video',
          tag: 'Demonstrasi Bengkel',
          title: `Video Praktik: ${firstVideoTool.name}`,
          kind: 'tool-video',
          ytId: extractYoutubeId(firstVideoTool.youtubeVideoId),
          toolName: firstVideoTool.name,
        });
      }

      generalQuestions.slice(0, 3).forEach((q, idx, arr) => {
        slides.push({
          id: `ov-quiz-${idx}`,
          tag: `Kuis Pemantik Kelas • Soal ${idx + 1}/${arr.length}`,
          title: 'Diskusi Interaktif Kelas',
          kind: 'quiz',
          question: q,
          qKey: `ov-q-${idx}`,
          number: idx + 1,
          total: arr.length,
        });
      });
    }

    return { title: deckTitle, slides };
  }, [activeDeckSpec, allCategories, allJobsheets, allTools, appSettings, generalQuestions, k3Data, galleryPerSlide, quizPool]);

  // Reset slide index when deck changes
  useEffect(() => {
    setSlideIndex(0);
    setDirection(1);
  }, [activeDeckSpec.type, activeDeckSpec.id]);

  const totalSlides = deck.slides.length;
  const safeIndex = Math.min(Math.max(0, slideIndex), Math.max(0, totalSlides - 1));
  const currentSlide = deck.slides[safeIndex];

  const goToSlide = useCallback(
    (nextIdx) => {
      if (nextIdx < 0 || nextIdx >= totalSlides) return;
      setDirection(nextIdx >= safeIndex ? 1 : -1);
      setSlideIndex(nextIdx);
    },
    [safeIndex, totalSlides]
  );

  const goNext = useCallback(() => goToSlide(safeIndex + 1), [goToSlide, safeIndex]);
  const goPrev = useCallback(() => goToSlide(safeIndex - 1), [goToSlide, safeIndex]);

  // Auto-hide header & footer after 3 seconds of cursor inactivity
  useEffect(() => {
    if (!presentationMode) return undefined;

    const resetIdleTimer = () => {
      setControlsVisible(true);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      if (topicMenuOpen || outlineOpen) return;
      idleTimerRef.current = setTimeout(() => {
        setControlsVisible(false);
      }, 3000);
    };

    resetIdleTimer();
    const events = ['mousemove', 'mousedown', 'keydown', 'touchstart'];
    events.forEach((ev) => window.addEventListener(ev, resetIdleTimer, { passive: true }));
    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      events.forEach((ev) => window.removeEventListener(ev, resetIdleTimer));
    };
  }, [presentationMode, topicMenuOpen, outlineOpen]);

  // Close custom topic dropdown on outside click
  useEffect(() => {
    const onDocClick = (e) => {
      if (topicMenuRef.current && !topicMenuRef.current.contains(e.target)) {
        setTopicMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  useEffect(() => {
    if (!presentationMode) return;
    const onKeyDown = (e) => {
      if (e.target.tagName === 'SELECT' || e.target.tagName === 'INPUT') return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key.toLowerCase() === 'o') {
        e.preventDefault();
        setOutlineOpen((p) => !p);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        if (document.fullscreenElement) {
          document.exitFullscreen?.().catch(() => {});
        }
        closePresentation();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [presentationMode, goNext, goPrev, closePresentation]);

  if (!presentationMode || !currentSlide) return null;

  const handleSelectDeckTopic = (val) => {
    if (!val) return;
    const [type, id] = val.split('::');
    openPresentation({ type, id });
  };

  const selectorValue = activeDeckSpec.id
    ? `${activeDeckSpec.type}::${activeDeckSpec.id}`
    : `${activeDeckSpec.type}::`;

  const renderQuizSlide = (slide) => {
    const q = slide.question;
    const selected = quizAnswers[slide.qKey];
    const revealed = !!quizRevealed[slide.qKey];
    const isTF = q.type === 'true-false';
    const options = isTF ? ['BENAR (Sesuai Standar SOP)', 'SALAH (Tidak Tepat / Berbahaya)'] : q.options || [];
    const correctIndex = isTF ? (q.correctAnswer === true ? 0 : 1) : Number(q.correctAnswer);

    return (
      <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-3xl mx-auto space-y-5">
        <motion.div
          variants={itemVariants}
          className="p-5 sm:p-6 rounded-[18px] border"
          style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span className="badge badge-accent">
              <HelpCircle size={12} /> Pertanyaan Diskusi #{slide.number}
            </span>
            {q.toolName && <span className="badge badge-neutral">{q.toolName}</span>}
          </div>
          <h3 className="text-[18px] sm:text-[22px] font-extrabold leading-snug m-0" style={{ color: 'var(--text-main)' }}>
            {q.question}
          </h3>
        </motion.div>

        <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {options.map((optText, idx) => {
            const letter = String.fromCharCode(65 + idx);
            const isPicked = selected === idx;
            const isCorrect = idx === correctIndex;

            let bg = 'var(--bg-surface)';
            let border = 'var(--border-subtle)';
            if (revealed) {
              if (isCorrect) {
                bg = 'var(--k3-green-soft)';
                border = 'var(--k3-green)';
              } else if (isPicked && !isCorrect) {
                bg = 'var(--k3-red-soft)';
                border = 'var(--k3-red)';
              }
            } else if (isPicked) {
              bg = 'var(--accent-light)';
              border = 'var(--accent)';
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setQuizAnswers((prev) => ({ ...prev, [slide.qKey]: idx }));
                }}
                className="p-4 rounded-[14px] border text-left flex items-start gap-3 cursor-pointer transition-all hover:-translate-y-0.5"
                style={{ background: bg, borderColor: border }}
              >
                <span
                  className="w-7 h-7 rounded-[8px] flex items-center justify-center text-xs font-extrabold shrink-0 tabular"
                  style={{
                    background:
                      revealed && isCorrect
                        ? 'var(--k3-green)'
                        : isPicked
                          ? 'var(--accent)'
                          : 'var(--bg-subtle)',
                    color: (revealed && isCorrect) || isPicked ? '#ffffff' : 'var(--text-secondary)',
                  }}
                >
                  {letter}
                </span>
                <span className="text-[13.5px] sm:text-[14.5px] font-semibold leading-snug" style={{ color: 'var(--text-main)' }}>
                  {optText}
                </span>
              </button>
            );
          })}
        </motion.div>

        <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setQuizRevealed((prev) => ({ ...prev, [slide.qKey]: !prev[slide.qKey] }))}
              className="btn btn-primary"
            >
              <Eye size={14} />
              {revealed ? 'Sembunyikan Kunci' : 'Tampilkan Kunci & Pembahasan'}
            </button>
            {(selected !== undefined || revealed) && (
              <button
                type="button"
                onClick={() => {
                  setQuizAnswers((prev) => {
                    const next = { ...prev };
                    delete next[slide.qKey];
                    return next;
                  });
                  setQuizRevealed((prev) => ({ ...prev, [slide.qKey]: false }));
                }}
                className="btn"
              >
                <RotateCcw size={13} /> Ulangi Soal
              </button>
            )}
          </div>
          {selected !== undefined && !revealed && (
            <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
              Pilihan kelas: Opsi {String.fromCharCode(65 + selected)} — klik tombol untuk verifikasi
            </span>
          )}
        </motion.div>

        <AnimatePresence>
          {revealed && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="p-4 rounded-[14px] border flex items-start gap-3"
              style={{
                background: 'var(--k3-green-soft)',
                borderColor: 'rgba(16, 185, 129, 0.35)',
              }}
            >
              <CheckCircle2 size={18} className="shrink-0 mt-0.5" style={{ color: 'var(--k3-green)' }} />
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider mb-0.5" style={{ color: 'var(--k3-green-text)' }}>
                  Kunci Jawaban: Opsi {String.fromCharCode(65 + correctIndex)}
                </div>
                <p className="text-[13.5px] leading-relaxed m-0" style={{ color: 'var(--text-main)' }}>
                  {q.explanation || 'Jawaban tersebut sesuai dengan prosedur standar keselamatan dan teknik otomotif.'}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  };

  const renderSlideBody = (slide) => {
    switch (slide.kind) {
      case 'tool-cover': {
        const t = slide.tool;
        return (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
          >
            <motion.div variants={itemVariants} className="lg:col-span-7 space-y-4">
              <p className="text-[14.5px] sm:text-[16px] leading-relaxed m-0" style={{ color: 'var(--text-secondary)' }}>
                {t.shortDescription}
              </p>

              <div
                className="p-4 sm:p-5 rounded-[16px] border"
                style={{ background: 'var(--accent-light)', borderColor: 'var(--accent-border)' }}
              >
                <div className="text-[11px] font-extrabold uppercase tracking-wider mb-1 flex items-center gap-1.5" style={{ color: 'var(--accent-hover)' }}>
                  <Info size={13} /> Fungsi Utama Peralatan
                </div>
                <p className="text-[14.5px] sm:text-[15.5px] font-bold leading-relaxed m-0" style={{ color: 'var(--text-main)' }}>
                  {t.function}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                {[
                  { label: 'Langkah SOP', val: t.usageInstructions?.length || 0, unit: 'Tahap' },
                  { label: 'Aturan K3LH', val: t.safetyTips?.length || 0, unit: 'Poin' },
                  { label: 'Perawatan 5R', val: t.maintenance?.length || 0, unit: 'Rutin' },
                  { label: 'Soal Evaluasi', val: t.quizQuestions?.length || 0, unit: 'Butir' },
                ].map((st) => (
                  <div
                    key={st.label}
                    className="p-3 rounded-[12px] border"
                    style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
                  >
                    <span className="block text-[10.5px] font-bold uppercase" style={{ color: 'var(--text-muted)' }}>
                      {st.label}
                    </span>
                    <strong className="text-[18px] font-extrabold tabular" style={{ color: 'var(--text-main)' }}>
                      {st.val} <span className="text-xs font-semibold opacity-70">{st.unit}</span>
                    </strong>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="lg:col-span-5">
              <div
                className="rounded-[20px] border overflow-hidden h-[260px] sm:h-[340px] lg:h-[380px] shadow-sm"
                style={{ background: '#ffffff', borderColor: 'var(--border-subtle)' }}
              >
                <ToolImage tool={t} className="w-full h-full" />
              </div>
            </motion.div>
          </motion.div>
        );
      }

      case 'tool-concept': {
        const t = slide.tool;
        return (
          <motion.div variants={containerVariants} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <motion.div
              variants={itemVariants}
              className="p-5 sm:p-6 rounded-[18px] border flex flex-col justify-between"
              style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
            >
              <div>
                <span className="badge badge-info mb-3">01 • Konstruksi &amp; Spesifikasi</span>
                <h4 className="text-[16px] font-extrabold mb-2" style={{ color: 'var(--text-main)' }}>
                  Deskripsi Teknis Peralatan
                </h4>
                <p className="text-[14px] sm:text-[15px] leading-relaxed m-0" style={{ color: 'var(--text-secondary)' }}>
                  {t.description || t.shortDescription}
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="p-5 sm:p-6 rounded-[18px] border flex flex-col justify-between"
              style={{ background: 'var(--accent-light)', borderColor: 'var(--accent-border)' }}
            >
              <div>
                <span className="badge badge-accent mb-3">02 • Mekanika &amp; Fisika Kerja</span>
                <h4 className="text-[16px] font-extrabold mb-2" style={{ color: 'var(--text-main)' }}>
                  Prinsip Kerja Mekanis
                </h4>
                <p className="text-[14px] sm:text-[15px] leading-relaxed m-0" style={{ color: 'var(--text-main)' }}>
                  {t.workingPrinciple || t.function}
                </p>
              </div>
            </motion.div>
          </motion.div>
        );
      }

      case 'tool-proscons': {
        const t = slide.tool;
        return (
          <motion.div variants={containerVariants} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <motion.div
              variants={itemVariants}
              className="p-5 rounded-[18px] border"
              style={{ background: 'var(--k3-green-soft)', borderColor: 'rgba(16,185,129,0.28)' }}
            >
              <div className="flex items-center gap-2 font-extrabold text-[14px] mb-3.5" style={{ color: 'var(--k3-green-text)' }}>
                <CheckCircle2 size={17} /> KEUNGGULAN TEKNIS
              </div>
              <ul className="space-y-2.5 m-0 p-0 list-none">
                {(t.advantages || []).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[14px] font-medium" style={{ color: 'var(--text-main)' }}>
                    <span className="w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 mt-0.5 text-white" style={{ background: 'var(--k3-green)' }}>
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="p-5 rounded-[18px] border"
              style={{ background: 'var(--k3-amber-soft)', borderColor: 'rgba(245,158,11,0.28)' }}
            >
              <div className="flex items-center gap-2 font-extrabold text-[14px] mb-3.5" style={{ color: 'var(--k3-amber-text)' }}>
                <AlertTriangle size={17} /> KETERBATASAN &amp; PERHATIAN
              </div>
              <ul className="space-y-2.5 m-0 p-0 list-none">
                {(t.disadvantages || []).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[14px] font-medium" style={{ color: 'var(--text-main)' }}>
                    <span className="w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 mt-0.5 text-white" style={{ background: 'var(--k3-amber)' }}>
                      !
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        );
      }

      case 'tool-sop': {
        return (
          <motion.div variants={containerVariants} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {slide.steps.map((step, idx) => {
              const num = slide.startNumber + idx;
              return (
                <motion.div
                  key={num}
                  variants={itemVariants}
                  className="p-4 sm:p-5 rounded-[16px] border flex items-start gap-3.5"
                  style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
                >
                  <div
                    className="w-9 h-9 rounded-[10px] flex items-center justify-center text-sm font-extrabold text-white shrink-0 tabular"
                    style={{ background: 'var(--accent)' }}
                  >
                    {String(num).padStart(2, '0')}
                  </div>
                  <div className="text-[14px] sm:text-[14.8px] font-semibold leading-relaxed" style={{ color: 'var(--text-main)' }}>
                    {step}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        );
      }

      case 'tool-safety': {
        const t = slide.tool;
        return (
          <motion.div variants={containerVariants} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <motion.div
              variants={itemVariants}
              className="p-5 rounded-[18px] border"
              style={{ background: 'var(--k3-red-soft)', borderColor: 'rgba(239,68,68,0.3)' }}
            >
              <div className="flex items-center gap-2 font-extrabold text-[14px] mb-3.5" style={{ color: 'var(--k3-red-text)' }}>
                <ShieldAlert size={17} /> WAJIB PATUHI (ATURAN K3LH)
              </div>
              <ul className="space-y-2.5 m-0 p-0 list-none">
                {(t.safetyTips || []).map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[14px] font-medium" style={{ color: 'var(--text-main)' }}>
                    <span className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ background: 'var(--k3-red)' }} />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="p-5 rounded-[18px] border"
              style={{ background: 'var(--k3-amber-soft)', borderColor: 'rgba(245,158,11,0.3)' }}
            >
              <div className="flex items-center gap-2 font-extrabold text-[14px] mb-3.5" style={{ color: 'var(--k3-amber-text)' }}>
                <AlertTriangle size={17} /> HINDARI KESALAHAN PRAKTIKAN
              </div>
              <ul className="space-y-2.5 m-0 p-0 list-none">
                {(t.commonMistakes || []).map((m, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[14px] font-medium" style={{ color: 'var(--text-main)' }}>
                    <span className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ background: 'var(--k3-amber)' }} />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        );
      }

      case 'tool-5r': {
        const t = slide.tool;
        return (
          <motion.div variants={containerVariants} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <motion.div
              variants={itemVariants}
              className="p-5 rounded-[18px] border"
              style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex items-center gap-2 font-extrabold text-[14px] mb-3.5" style={{ color: 'var(--accent)' }}>
                <Wrench size={16} /> PERAWATAN &amp; PENYIMPANAN (5R)
              </div>
              <ul className="space-y-2.5 m-0 p-0 list-none">
                {(t.maintenance || []).map((m, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[14px]" style={{ color: 'var(--text-main)' }}>
                    <span className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ background: 'var(--accent)' }} />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="p-5 rounded-[18px] border"
              style={{ background: 'var(--accent-light)', borderColor: 'var(--accent-border)' }}
            >
              <div className="flex items-center gap-2 font-extrabold text-[14px] mb-3.5" style={{ color: 'var(--accent-hover)' }}>
                <Sparkles size={16} /> WAWASAN INDUSTRI OTOMOTIF
              </div>
              <ul className="space-y-2.5 m-0 p-0 list-none">
                {(t.interestingFacts || []).map((f, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[14px]" style={{ color: 'var(--text-main)' }}>
                    <span className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ background: 'var(--k3-blue)' }} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        );
      }

      case 'tool-video': {
        const watchUrl = `https://www.youtube.com/watch?v=${slide.ytId}`;
        return (
          <div className="max-w-3xl mx-auto space-y-3">
            <div className="relative w-full overflow-hidden rounded-[16px] bg-black border shadow-md" style={{ paddingTop: '52%', borderColor: 'var(--border-subtle)' }}>
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube-nocookie.com/embed/${slide.ytId}?rel=0&modestbranding=1`}
                title={`Demonstrasi ${slide.toolName}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <div className="flex items-center justify-between text-xs" style={{ color: 'var(--text-muted)' }}>
              <span className="flex items-center gap-1.5">
                <Play size={13} style={{ color: 'var(--k3-red)' }} /> Putar langsung di slide atau buka tab baru bila dibatasi jaringan sekolah
              </span>
              <a href={watchUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
                <ExternalLink size={12} /> Buka di YouTube
              </a>
            </div>
          </div>
        );
      }

      case 'cat-cover': {
        const c = slide.category;
        return (
          <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-3xl mx-auto text-center space-y-5 py-6">
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-extrabold" style={{ background: 'var(--accent-light)', color: 'var(--accent-hover)' }}>
              <Layers size={14} /> {c.code} • {c.englishName}
            </motion.div>
            <motion.p variants={itemVariants} className="text-[16px] sm:text-[18px] leading-relaxed m-0" style={{ color: 'var(--text-secondary)' }}>
              {c.description}
            </motion.p>
            <motion.div variants={itemVariants} className="inline-flex items-center gap-6 pt-2">
              <div className="px-5 py-3 rounded-[14px] border" style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <span className="block text-[11px] font-bold uppercase" style={{ color: 'var(--text-muted)' }}>Cakupan Materi</span>
                <strong className="text-2xl font-extrabold tabular" style={{ color: 'var(--accent)' }}>{slide.toolCount} Peralatan</strong>
              </div>
              <div className="px-5 py-3 rounded-[14px] border" style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <span className="block text-[11px] font-bold uppercase" style={{ color: 'var(--text-muted)' }}>Standar Kompetensi</span>
                <strong className="text-2xl font-extrabold tabular" style={{ color: 'var(--text-main)' }}>SOP &amp; K3LH</strong>
              </div>
            </motion.div>
          </motion.div>
        );
      }

      case 'tool-gallery': {
        return (
          <motion.div variants={containerVariants} initial="hidden" animate="show" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {slide.tools.map((t) => (
              <motion.div
                key={t.id}
                variants={itemVariants}
                className="rounded-[18px] border overflow-hidden flex flex-col justify-between transition-all hover:border-[var(--accent-border)]"
                style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
              >
                <div className="h-40 sm:h-44 w-full bg-white border-b overflow-hidden" style={{ borderColor: 'var(--border-light)' }}>
                  <ToolImage tool={t} className="w-full h-full" />
                </div>
                <div className="p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <strong className="block text-[15px] font-extrabold truncate" style={{ color: 'var(--text-main)' }}>
                      {t.name}
                    </strong>
                    <p className="text-[12.5px] line-clamp-2 m-0 mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                      {t.shortDescription}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openPresentation({ type: 'tool', id: t.id })}
                    className="btn btn-sm btn-primary shrink-0"
                    title="Buka slide lengkap alat ini"
                  >
                    <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        );
      }

      case 'k3-cover': {
        return (
          <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-3xl mx-auto text-center space-y-5 py-6">
            <motion.div variants={itemVariants} className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center" style={{ background: 'var(--k3-red-soft)', color: 'var(--k3-red)' }}>
              <ShieldCheck size={34} />
            </motion.div>
            <motion.p variants={itemVariants} className="text-[16px] sm:text-[18px] leading-relaxed m-0" style={{ color: 'var(--text-secondary)' }}>
              Briefing wajib sebelum memulai kegiatan praktikum di bengkel otomotif: disiplin penggunaan APD, penerapan 5R, prosedur darurat, dan kepatuhan torsi pengencangan.
            </motion.p>
            <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-3 pt-2">
              <span className="badge badge-danger !text-xs !py-1.5 !px-3.5">Zero Accident Target</span>
              <span className="badge badge-success !text-xs !py-1.5 !px-3.5">Disiplin Budaya 5R / 5S</span>
              <span className="badge badge-info !text-xs !py-1.5 !px-3.5">Presisi Torsi Standar Pabrikan</span>
            </motion.div>
          </motion.div>
        );
      }

      case 'k3-apd': {
        return (
          <motion.div variants={containerVariants} initial="hidden" animate="show" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {slide.items.map((apd, idx) => (
              <motion.div
                key={apd.id || idx}
                variants={itemVariants}
                className="p-4 rounded-[15px] border flex flex-col justify-between"
                style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="badge badge-accent">{apd.code || `APD-${idx + 1}`}</span>
                    <span className="text-[11px] font-extrabold" style={{ color: 'var(--k3-red-text)' }}>
                      {apd.mandatory || 'Wajib'}
                    </span>
                  </div>
                  <strong className="block text-[14px] font-extrabold mb-1" style={{ color: 'var(--text-main)' }}>
                    {apd.name}
                  </strong>
                  <p className="text-[12.5px] leading-relaxed m-0" style={{ color: 'var(--text-secondary)' }}>
                    {apd.purpose || apd.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        );
      }

      case 'k3-5r': {
        return (
          <motion.div variants={containerVariants} initial="hidden" animate="show" className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            {slide.items.map((item, idx) => (
              <motion.div
                key={item.code || idx}
                variants={itemVariants}
                className="p-4 rounded-[16px] border flex flex-col justify-between"
                style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
              >
                <div>
                  <div className="w-9 h-9 rounded-[10px] flex items-center justify-center font-extrabold text-sm text-white mb-3 tabular" style={{ background: 'var(--accent)' }}>
                    {item.code || `${idx + 1}R`}
                  </div>
                  <div className="text-[15px] font-extrabold" style={{ color: 'var(--text-main)' }}>
                    {item.idName || item.id || item.title}
                  </div>
                  <div className="text-[11px] font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--accent-hover)' }}>
                    {item.jp}
                  </div>
                  <p className="text-[12.5px] leading-relaxed m-0" style={{ color: 'var(--text-secondary)' }}>
                    {item.desc || item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        );
      }

      case 'k3-emergency': {
        return (
          <motion.div variants={containerVariants} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <motion.div variants={itemVariants} className="space-y-2.5">
              <div className="text-xs font-extrabold uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>
                Piramida Pencegahan Insiden
              </div>
              {slide.pyramid.map((p, idx) => (
                <div
                  key={p.level || idx}
                  className="p-3 rounded-[12px] border flex items-center justify-between gap-3"
                  style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
                >
                  <div>
                    <strong className="block text-[13px]" style={{ color: 'var(--text-main)' }}>{p.label || p.level}</strong>
                    <span className="text-[11.5px]" style={{ color: 'var(--text-secondary)' }}>{p.tip || p.desc}</span>
                  </div>
                  <span className="badge badge-neutral tabular shrink-0">{p.target || p.ratio}</span>
                </div>
              ))}
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-2.5">
              <div className="text-xs font-extrabold uppercase tracking-wider mb-1" style={{ color: 'var(--k3-red-text)' }}>
                Prosedur Tanggap Darurat
              </div>
              {slide.emergency.map((em, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-[12px] border"
                  style={{ background: 'var(--k3-red-soft)', borderColor: 'rgba(239,68,68,0.28)' }}
                >
                  <strong className="block text-[13.5px] mb-1.5" style={{ color: 'var(--k3-red-text)' }}>
                    {em.title}
                  </strong>
                  <ol className="m-0 pl-4 space-y-1 text-[12.5px]" style={{ color: 'var(--text-main)' }}>
                    {(em.steps || []).slice(0, 3).map((s, sIdx) => (
                      <li key={sIdx}>{s}</li>
                    ))}
                  </ol>
                </div>
              ))}
            </motion.div>
          </motion.div>
        );
      }

      case 'k3-torque': {
        return (
          <div className="table-wrap rounded-table">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Komponen Kendaraan</th>
                  <th>Ukuran Kunci</th>
                  <th>Momen Standar (Nm)</th>
                  <th>Konversi (kgf·m)</th>
                  <th>Catatan K3</th>
                </tr>
              </thead>
              <tbody>
                {slide.rows.map((r, idx) => (
                  <tr key={idx}>
                    <td><strong>{r.component}</strong></td>
                    <td className="tabular">{r.size}</td>
                    <td><span className="badge badge-info tabular">{r.torqueNm}</span></td>
                    <td className="tabular">{r.torqueKgfm}</td>
                    <td style={{ color: 'var(--text-secondary)' }}>{r.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }

      case 'js-cover': {
        const js = slide.jobsheet;
        return (
          <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-3xl mx-auto space-y-5 py-4">
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-2">
              <span className="badge badge-accent">{js.code}</span>
              <span className="badge badge-info">{js.phase}</span>
              <span className="badge badge-neutral tabular">Durasi: {js.duration}</span>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="p-5 rounded-[18px] border"
              style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="text-xs font-extrabold uppercase tracking-wider mb-1.5" style={{ color: 'var(--accent)' }}>
                Capaian Kompetensi Praktikum
              </div>
              <p className="text-[16px] font-semibold leading-relaxed m-0" style={{ color: 'var(--text-main)' }}>
                {js.competency}
              </p>
            </motion.div>
          </motion.div>
        );
      }

      case 'js-prep': {
        const js = slide.jobsheet;
        return (
          <motion.div variants={containerVariants} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <motion.div
              variants={itemVariants}
              className="md:col-span-5 p-5 rounded-[18px] border"
              style={{ background: 'var(--k3-amber-soft)', borderColor: 'rgba(245,158,11,0.3)' }}
            >
              <div className="flex items-center gap-2 font-extrabold text-[14px] mb-3" style={{ color: 'var(--k3-amber-text)' }}>
                <ShieldCheck size={17} /> APD WAJIB DIGUNAKAN
              </div>
              <ul className="space-y-2 m-0 p-0 list-none">
                {(js.apd || []).map((a, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-[14px] font-semibold" style={{ color: 'var(--text-main)' }}>
                    <CheckCircle2 size={15} style={{ color: 'var(--k3-green)' }} />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div variants={itemVariants} className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {slide.reqTools.map((t) => (
                <div
                  key={t.id}
                  className="p-3 rounded-[14px] border flex items-center gap-3"
                  style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="w-14 h-14 rounded-[10px] overflow-hidden bg-white border shrink-0" style={{ borderColor: 'var(--border-light)' }}>
                    <ToolImage tool={t} className="w-full h-full" />
                  </div>
                  <div className="min-w-0">
                    <strong className="block text-[13.5px] truncate" style={{ color: 'var(--text-main)' }}>{t.name}</strong>
                    <button
                      type="button"
                      onClick={() => openPresentation({ type: 'tool', id: t.id })}
                      className="text-[11.5px] font-bold bg-transparent border-none p-0 cursor-pointer"
                      style={{ color: 'var(--accent)' }}
                    >
                      Lihat Slide SOP Alat →
                    </button>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        );
      }

      case 'ov-cover': {
        return (
          <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-3xl mx-auto text-center space-y-5 py-4">
            <motion.div variants={itemVariants} className="w-16 h-16 rounded-2xl bg-white border p-2 mx-auto shadow-sm" style={{ borderColor: 'var(--border-subtle)' }}>
              <img src="/logo.png" alt={appSettings.appName} className="w-full h-full object-contain" />
            </motion.div>
            <motion.p variants={itemVariants} className="text-[15.5px] sm:text-[17px] leading-relaxed m-0" style={{ color: 'var(--text-secondary)' }}>
              Sistem pembelajaran visual peralatan bengkel otomotif terintegrasi: spesifikasi teknis, SOP keselamatan K3LH, simulasi LKPD praktikum, dan evaluasi kompetensi interaktif.
            </motion.p>
            <motion.div variants={itemVariants} className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {[
                { label: 'Modul Alat', val: allTools.length },
                { label: 'Kategori', val: allCategories.length },
                { label: 'Jobsheet LKPD', val: allJobsheets.length },
                { label: 'Standar KKM', val: `≥ ${appSettings.kkm}` },
              ].map((k) => (
                <div key={k.label} className="p-3.5 rounded-[14px] border" style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                  <span className="block text-[11px] font-bold uppercase" style={{ color: 'var(--text-muted)' }}>{k.label}</span>
                  <strong className="text-2xl font-extrabold tabular" style={{ color: 'var(--accent)' }}>{k.val}</strong>
                </div>
              ))}
            </motion.div>
          </motion.div>
        );
      }

      case 'ov-categories': {
        return (
          <motion.div variants={containerVariants} initial="hidden" animate="show" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {allCategories.map((cat) => {
              const count = allTools.filter((t) => t.category === cat.id || t.category === cat.slug).length;
              return (
                <motion.div
                  key={cat.id}
                  variants={itemVariants}
                  className="p-4 rounded-[16px] border flex flex-col justify-between"
                  style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className={`badge ${cat.badgeTone || 'badge-info'}`}>{cat.code}</span>
                      <span className="text-xs font-extrabold tabular" style={{ color: 'var(--text-muted)' }}>{count} Alat</span>
                    </div>
                    <strong className="block text-[15px] font-extrabold mb-1" style={{ color: 'var(--text-main)' }}>
                      {cat.name}
                    </strong>
                    <p className="text-[12.5px] line-clamp-2 mb-3" style={{ color: 'var(--text-secondary)' }}>
                      {cat.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openPresentation({ type: 'category', id: cat.slug })}
                    className="btn btn-sm w-full"
                  >
                    Presentasikan Kategori <ArrowRight size={13} />
                  </button>
                </motion.div>
              );
            })}
          </motion.div>
        );
      }

      case 'quiz':
        return renderQuizSlide(slide);

      default:
        return null;
    }
  };

  return (
    <div
      className="fixed inset-0 z-[125] flex flex-col no-print"
      style={{ background: 'var(--bg-canvas)', color: 'var(--text-main)' }}
    >
      {/* Top Presenter Bar (Auto-hides after 3s idle) */}
      <motion.header
        initial={false}
        animate={{
          y: controlsVisible ? 0 : -64,
          opacity: controlsVisible ? 1 : 0,
        }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-30 h-14 px-3 sm:px-5 border-b flex items-center justify-between gap-3"
        style={{
          background: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          pointerEvents: controlsVisible ? 'auto' : 'none',
        }}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setOutlineOpen((p) => !p)}
            className={`btn btn-sm ${outlineOpen ? 'btn-primary' : ''}`}
            title="Daftar Slide (Pintasan: O)"
          >
            <List size={14} />
            <span className="hidden sm:inline">Slide ({totalSlides})</span>
          </button>

          {/* Custom Sleek Topic Dropdown */}
          <div className="relative" ref={topicMenuRef}>
            <button
              type="button"
              onClick={() => setTopicMenuOpen((p) => !p)}
              className="btn btn-sm max-w-[200px] sm:max-w-[320px] justify-between gap-2"
              title="Pilih Topik Presentasi"
            >
              <span className="truncate">{deck.title}</span>
              <ChevronDown
                size={14}
                className="shrink-0 transition-transform duration-200"
                style={{ transform: topicMenuOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
              />
            </button>

            <AnimatePresence>
              {topicMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 top-10 w-[300px] sm:w-[360px] max-h-[70vh] overflow-y-auto rounded-[14px] border p-2 shadow-2xl z-50"
                  style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                  {[
                    {
                      group: 'Ringkasan & Briefing Bengkel',
                      items: [
                        { val: 'overview::', label: `Pengantar Kurikulum ${appSettings.appName}` },
                        { val: 'k3::', label: 'Briefing K3LH, 5R & Standar Torsi' },
                        { val: 'pretest::', label: 'Panduan Pre-Test (LCD Kelas)' },
                        { val: 'posttest::', label: 'Panduan Post-Test (LCD Kelas)' },
                      ],
                    },
                    {
                      group: 'Modul Kategori',
                      items: allCategories.map((c) => ({
                        val: `category::${c.slug}`,
                        label: `Kategori: ${c.name}`,
                      })),
                    },
                    {
                      group: 'Jobsheet / LKPD Praktikum',
                      items: allJobsheets.map((j) => ({
                        val: `jobsheet::${j.id}`,
                        label: `${j.code} — ${j.title}`,
                      })),
                    },
                    {
                      group: 'Presentasi Detail Alat + Soal',
                      items: allTools.map((t) => ({
                        val: `tool::${t.id}`,
                        label: t.name,
                      })),
                    },
                  ].map((sec) => (
                    <div key={sec.group} className="mb-2 last:mb-0">
                      <div
                        className="px-2.5 py-1 text-[10.5px] font-extrabold uppercase tracking-wider"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {sec.group}
                      </div>
                      <div className="space-y-0.5">
                        {sec.items.map((it) => {
                          const active = selectorValue === it.val;
                          return (
                            <button
                              key={it.val}
                              type="button"
                              onClick={() => {
                                handleSelectDeckTopic(it.val);
                                setTopicMenuOpen(false);
                              }}
                              className="w-full text-left px-2.5 py-1.5 rounded-[8px] text-[12.5px] font-semibold border-none cursor-pointer transition-colors flex items-center justify-between gap-2"
                              style={{
                                background: active ? 'var(--accent-light)' : 'transparent',
                                color: active ? 'var(--accent-hover)' : 'var(--text-main)',
                              }}
                            >
                              <span className="truncate">{it.label}</span>
                              {active && <CheckCircle2 size={13} className="shrink-0" style={{ color: 'var(--accent)' }} />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {activeDeckSpec.type === 'category' && (
            <div
              className="hidden sm:inline-flex items-center p-0.5 rounded-[9px] border mr-1"
              style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
              title="Jumlah alat per slide"
            >
              {[1, 4].map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => {
                    setGalleryPerSlide(cnt);
                    setSlideIndex(0);
                  }}
                  className="px-2.5 py-1 rounded-[7px] text-[11.5px] font-bold border-none cursor-pointer transition-all"
                  style={{
                    background: galleryPerSlide === cnt ? 'var(--accent)' : 'transparent',
                    color: galleryPerSlide === cnt ? '#ffffff' : 'var(--text-muted)',
                  }}
                >
                  {cnt} Alat/Slide
                </button>
              ))}
            </div>
          )}
          <button
            type="button"
            onClick={toggleDarkMode}
            className="icon-ghost-btn"
            title={darkMode ? 'Mode Terang' : 'Mode Gelap'}
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            type="button"
            onClick={closePresentation}
            className="btn btn-sm"
            title="Tutup Mode Presentasi (Esc)"
          >
            <X size={14} />
            <span>Tutup</span>
          </button>
        </div>
      </motion.header>

      {/* Main Workspace: Collapsible Outline Drawer + Slide Stage */}
      <div className="flex-1 flex min-h-0 relative overflow-hidden">
        <AnimatePresence>
          {outlineOpen && (
            <motion.aside
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 260, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="border-r overflow-y-auto shrink-0 hidden md:block"
              style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="p-3 space-y-1">
                <div className="px-2 py-1 text-[10.5px] font-extrabold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  Daftar Urutan Slide
                </div>
                {deck.slides.map((s, idx) => {
                  const active = idx === safeIndex;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      className="w-full text-left px-3 py-2 rounded-[9px] border-none cursor-pointer transition-colors flex items-start gap-2.5"
                      style={{
                        background: active ? 'var(--accent-light)' : 'transparent',
                        color: active ? 'var(--accent-hover)' : 'var(--text-secondary)',
                      }}
                    >
                      <span className="text-[11px] font-extrabold tabular mt-0.5 opacity-75">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[12.5px] font-bold truncate">{s.title}</div>
                        <div className="text-[10.5px] truncate opacity-75">{s.tag}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Mobile Outline Overlay */}
        {outlineOpen && (
          <div
            className="md:hidden fixed inset-0 top-14 z-30 flex"
            style={{ background: 'rgba(15,23,42,0.4)' }}
            onClick={() => setOutlineOpen(false)}
          >
            <div
              className="w-72 max-w-[82vw] h-full overflow-y-auto p-3 space-y-1 border-r"
              style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
              onClick={(e) => e.stopPropagation()}
            >
              {deck.slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    goToSlide(idx);
                    setOutlineOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-[9px] border-none cursor-pointer flex items-start gap-2"
                  style={{
                    background: idx === safeIndex ? 'var(--accent-light)' : 'transparent',
                    color: idx === safeIndex ? 'var(--accent-hover)' : 'var(--text-secondary)',
                  }}
                >
                  <span className="text-[11px] font-extrabold tabular">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="text-[12.5px] font-bold truncate">{s.title}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Center PPT Slide Canvas (Full-Canvas, No Outer Card) */}
        <div
          className="flex-1 overflow-y-auto px-5 sm:px-10 lg:px-16 py-6 sm:py-8 flex flex-col justify-center"
          style={{ background: 'var(--bg-surface)' }}
        >
          <div className="w-full max-w-[1380px] mx-auto my-auto">
            <motion.div
              key={`${activeDeckSpec.type}-${activeDeckSpec.id || 'root'}-${currentSlide.id}`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
            >
              {/* Slide Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b" style={{ borderColor: 'var(--border-light)' }}>
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider block mb-1" style={{ color: 'var(--accent)' }}>
                    {currentSlide.tag}
                  </span>
                  <h2 className="text-[22px] sm:text-[30px] font-extrabold tracking-tight m-0" style={{ color: 'var(--text-main)' }}>
                    {currentSlide.title}
                  </h2>
                </div>
                <span
                  className="px-3.5 py-1 rounded-full text-xs font-extrabold tabular border"
                  style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
                >
                  Slide {safeIndex + 1} / {totalSlides}
                </span>
              </div>

              {/* Slide Dynamic Infographic Content */}
              {renderSlideBody(currentSlide)}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Slide Navigation Bar (Auto-hides after 3s idle) */}
      <motion.footer
        initial={false}
        animate={{
          y: controlsVisible ? 0 : 64,
          opacity: controlsVisible ? 1 : 0,
        }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="fixed bottom-0 left-0 right-0 z-30 h-14 px-3 sm:px-6 border-t flex items-center justify-between gap-3"
        style={{
          background: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          pointerEvents: controlsVisible ? 'auto' : 'none',
        }}
      >
        <button
          type="button"
          onClick={goPrev}
          disabled={safeIndex === 0}
          className="btn btn-sm"
        >
          <ChevronLeft size={15} />
          <span>Sebelumnya</span>
        </button>

        {/* Interactive Slide Dots */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-[46vw] py-1">
          {deck.slides.map((s, idx) => {
            const active = idx === safeIndex;
            const isQuiz = s.kind === 'quiz';
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => goToSlide(idx)}
                title={`Slide ${idx + 1}: ${s.title}`}
                className="h-2 rounded-full border-none cursor-pointer transition-all shrink-0 p-0"
                style={{
                  width: active ? 24 : 8,
                  background: active
                    ? 'var(--accent)'
                    : isQuiz
                      ? 'var(--accent-border)'
                      : 'var(--border-strong)',
                }}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={goNext}
          disabled={safeIndex >= totalSlides - 1}
          className="btn btn-primary btn-sm"
        >
          <span>Berikutnya</span>
          <ChevronRight size={15} />
        </button>
      </motion.footer>
    </div>
  );
};

export default PresentationDeck;
