import { createContext, useContext, useState, useEffect, useCallback, useMemo, useRef } from 'react';
import defaultTools from '../data/tools';
import defaultCategories from '../data/categories';
import { additionalQuestions as defaultGeneralQuestions } from '../data/quizData';
import {
  jobsheets as defaultJobsheets,
  apdItems as defaultApd,
  budaya5R as default5R,
  safetyPyramid as defaultPyramid,
  emergencyProcedures as defaultEmergency,
  torqueReferenceTable as defaultTorqueTable,
} from '../data/workshopData';
import { DEFAULT_IMAGE_CONFIG } from '../utils/imageProcessor';
import { supabase } from '../lib/supabase';
import { getAdminToken, setAdminToken, sqlApiRequest } from '../lib/sqlClient';

const AppContext = createContext(null);

const DEFAULT_APP_SETTINGS = {
  appName: 'OTOTOOLS',
  appSubtitle: 'Automotive Tools Learning',
  schoolName: 'SMK Negeri 1 Teknik Otomotif',
  academicYear: '2026/2027',
  kkm: 75,
  preTestCount: 10,
  preTestMinutes: 10,
  postTestCount: 15,
  postTestMinutes: 15,
};

const DEFAULT_PROFILE = {
  name: 'Peserta Didik',
  email: '',
  role: 'Peserta Didik SMK',
  roleCode: 'SISWA',
  kelas: 'XI TKRO 1',
  nisNip: '-',
  school: 'SMK Negeri 1 Teknik Otomotif',
};

const ROLE_PRESETS = {
  guru: {
    name: 'Guru Produktif Otomotif',
    email: '',
    role: 'Guru Pengampu & Administrator',
    roleCode: 'GURU / ADMIN',
    kelas: 'Pengampu Otomotif',
    nisNip: '-',
    school: 'SMK Negeri 1 Teknik Otomotif',
  },
  siswa: {
    name: 'Peserta Didik',
    email: '',
    role: 'Peserta Didik SMK',
    roleCode: 'SISWA',
    kelas: 'XI TKRO 1',
    nisNip: '-',
    school: 'SMK Negeri 1 Teknik Otomotif',
  },
  toolman: {
    name: 'Instruktur & Toolman',
    email: '',
    role: 'Kepala Bengkel & K3LH',
    roleCode: 'TOOLMAN / K3',
    kelas: 'Unit Bengkel Otomotif',
    nisNip: '-',
    school: 'SMK Negeri 1 Teknik Otomotif',
  },
};

const safeReadStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const mapCategoryToSql = (cat, sortOrder = 0) => ({
  id: cat.id,
  code: cat.code || 'CAT',
  name: cat.name,
  english_name: cat.englishName || '',
  description: cat.description || '',
  icon: cat.icon || 'Wrench',
  color: cat.color || '#2563EB',
  badge_tone: cat.badgeTone || 'badge-info',
  slug: cat.slug || cat.id,
  sort_order: sortOrder,
  updated_at: new Date().toISOString(),
});

const mapCategoryFromSql = (row) => ({
  id: row.id,
  code: row.code || 'CAT',
  name: row.name,
  englishName: row.english_name || '',
  description: row.description || '',
  icon: row.icon || 'Wrench',
  color: row.color || '#2563EB',
  badgeTone: row.badge_tone || 'badge-info',
  slug: row.slug || row.id,
});

const mapToolToSql = (tool, isDeleted = false) => ({
  id: tool.id,
  name: tool.name || tool.id,
  category: tool.category || 'hand-tool',
  image: tool.image || '',
  image_config: tool.imageConfig || DEFAULT_IMAGE_CONFIG,
  short_description: tool.shortDescription || '',
  function: tool.function || '',
  description: tool.description || '',
  advantages: tool.advantages || [],
  disadvantages: tool.disadvantages || [],
  working_principle: tool.workingPrinciple || '',
  usage_instructions: tool.usageInstructions || [],
  maintenance: tool.maintenance || [],
  safety_tips: tool.safetyTips || [],
  common_mistakes: tool.commonMistakes || [],
  interesting_facts: tool.interestingFacts || [],
  youtube_video_id: tool.youtubeVideoId || '',
  related_tools: tool.relatedTools || [],
  quiz_questions: tool.quizQuestions || [],
  is_deleted: isDeleted,
  updated_at: new Date().toISOString(),
});

const mapToolFromSql = (row) => ({
  id: row.id,
  name: row.name,
  category: row.category,
  image: row.image || '',
  imageConfig: row.image_config || DEFAULT_IMAGE_CONFIG,
  shortDescription: row.short_description || '',
  function: row.function || '',
  description: row.description || '',
  advantages: Array.isArray(row.advantages) ? row.advantages : [],
  disadvantages: Array.isArray(row.disadvantages) ? row.disadvantages : [],
  workingPrinciple: row.working_principle || '',
  usageInstructions: Array.isArray(row.usage_instructions) ? row.usage_instructions : [],
  maintenance: Array.isArray(row.maintenance) ? row.maintenance : [],
  safetyTips: Array.isArray(row.safety_tips) ? row.safety_tips : [],
  commonMistakes: Array.isArray(row.common_mistakes) ? row.common_mistakes : [],
  interestingFacts: Array.isArray(row.interesting_facts) ? row.interesting_facts : [],
  youtubeVideoId: row.youtube_video_id || '',
  relatedTools: Array.isArray(row.related_tools) ? row.related_tools : [],
  quizQuestions: Array.isArray(row.quiz_questions) ? row.quiz_questions : [],
});

export const AppProvider = ({ children }) => {
  // Appearance
  const [theme, setThemeState] = useState(() => localStorage.getItem('smk_theme') || 'blue');
  const [darkMode, setDarkMode] = useState(() => {
    const mode = localStorage.getItem('smk_mode');
    if (mode) return mode === 'dark';
    return safeReadStorage('smk_dark_mode', false);
  });

  // Shell states
  const [sidebarCollapsed, setSidebarCollapsed] = useState(
    () => localStorage.getItem('smk_sidebar_collapsed') === '1'
  );
  const [presentationMode, setPresentationMode] = useState(false);
  const [presentationTarget, setPresentationTarget] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);

  // Global App Settings & Global Image Settings (auto-upgrade legacy brand name)
  const [appSettings, setAppSettings] = useState(() => {
    const stored = safeReadStorage('smk_app_settings', {});
    const upgraded = { ...DEFAULT_APP_SETTINGS, ...stored };
    if (upgraded.appName === 'SMK AutoLearn') {
      upgraded.appName = 'OTOTOOLS';
      upgraded.appSubtitle = 'Automotive Tools Learning';
    }
    return upgraded;
  });

  const [globalImageSettings, setGlobalImageSettings] = useState(() => ({
    ...DEFAULT_IMAGE_CONFIG,
    ...safeReadStorage('smk_global_image_settings', {}),
  }));

  // User Profile
  const [userProfile, setUserProfile] = useState(() => ({
    ...DEFAULT_PROFILE,
    ...safeReadStorage('smk_user_profile', {}),
  }));

  // Dynamic CMS Collections (100% CRUD-able)
  const [allCategories, setAllCategories] = useState(() =>
    safeReadStorage('smk_categories_v2', defaultCategories)
  );
  const [customTools, setCustomTools] = useState(() =>
    safeReadStorage('smk_custom_tools', [])
  );
  const [deletedToolIds, setDeletedToolIds] = useState(() =>
    safeReadStorage('smk_deleted_tool_ids', [])
  );
  const [allJobsheets, setAllJobsheets] = useState(() =>
    safeReadStorage('smk_jobsheets_master', defaultJobsheets)
  );
  const [k3Data, setK3Data] = useState(() => ({
    apdItems: defaultApd,
    budaya5R: default5R,
    safetyPyramid: defaultPyramid,
    emergencyProcedures: defaultEmergency,
    torqueReferenceTable: defaultTorqueTable,
    ...safeReadStorage('smk_k3_master', {}),
  }));
  const [generalQuestions, setGeneralQuestions] = useState(() =>
    safeReadStorage('smk_general_questions', defaultGeneralQuestions)
  );

  // Student Learning Records
  const [bookmarks, setBookmarks] = useState(() => safeReadStorage('smk_bookmarks', []));
  const [progress, setProgress] = useState(() =>
    safeReadStorage('smk_progress', {
      viewedTools: [],
      completedCategories: [],
      quizScores: {},
      preTestScore: null,
      postTestScore: null,
    })
  );
  const [toolNotes, setToolNotes] = useState(() => safeReadStorage('smk_tool_notes', {}));
  const [jobsheetProgress, setJobsheetProgress] = useState(() =>
    safeReadStorage('smk_jobsheets', {})
  );

  // Search & SQL Sync status (Native MySQL /api.php + optional Supabase)
  const [searchQuery, setSearchQuery] = useState('');
  const [mysqlConnected, setMysqlConnected] = useState(false);
  const [adminToken, setAdminTokenState] = useState(() => getAdminToken());
  const sqlConnected = mysqlConnected || Boolean(supabase);
  const [sqlSyncing, setSqlSyncing] = useState(false);
  const [lastSqlSync, setLastSqlSync] = useState(() => localStorage.getItem('smk_last_sql_sync') || null);

  // Deduplicated Toasts (Never fires double in React StrictMode)
  const [toasts, setToasts] = useState([]);
  const lastToastRef = useRef({ msg: '', time: 0 });

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message, type = 'info') => {
    const now = Date.now();
    if (lastToastRef.current.msg === message && now - lastToastRef.current.time < 550) {
      return;
    }
    lastToastRef.current = { msg: message, time: now };
    const id = `${now}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  // Global Confirmation Dialog
  const [confirmState, setConfirmState] = useState(null);

  const askConfirm = useCallback(({
    title = 'Konfirmasi Tindakan',
    message = 'Apakah Anda yakin ingin melanjutkan?',
    okLabel = 'Ya, Lanjutkan',
    cancelLabel = 'Batal',
    tone = 'primary',
  }) => {
    return new Promise((resolve) => {
      setConfirmState({
        title,
        message,
        okLabel,
        cancelLabel,
        tone,
        onConfirm: () => {
          setConfirmState(null);
          resolve(true);
        },
        onCancel: () => {
          setConfirmState(null);
          resolve(false);
        },
      });
    });
  }, []);

  // Native MySQL (/api.php) + optional Supabase initial pull on mount
  useEffect(() => {
    let mounted = true;
    (async () => {
      // A. Try native cPanel MySQL API (/api.php?action=bootstrap)
      try {
        const boot = await sqlApiRequest('bootstrap');
        if (mounted && boot?.ok && boot?.connected) {
          setMysqlConnected(true);
          if (Array.isArray(boot.categories) && boot.categories.length > 0) {
            setAllCategories(boot.categories);
          }
          if (Array.isArray(boot.tools) && boot.tools.length > 0) {
            setCustomTools(
              boot.tools.map((t) => ({
                ...t,
                imageConfig: t.imageConfig || DEFAULT_IMAGE_CONFIG,
              }))
            );
          }
          if (Array.isArray(boot.deletedToolIds)) {
            setDeletedToolIds(boot.deletedToolIds);
          }
          if (boot.config && typeof boot.config === 'object') {
            if (boot.config.appSettings) {
              setAppSettings((prev) => ({ ...prev, ...boot.config.appSettings }));
            }
            if (boot.config.globalImageSettings) {
              setGlobalImageSettings((prev) => ({ ...prev, ...boot.config.globalImageSettings }));
            }
            if (Array.isArray(boot.config.jobsheets) && boot.config.jobsheets.length > 0) {
              setAllJobsheets(boot.config.jobsheets);
            }
            if (boot.config.k3Data && typeof boot.config.k3Data === 'object') {
              setK3Data((prev) => ({ ...prev, ...boot.config.k3Data }));
            }
            if (Array.isArray(boot.config.generalQuestions) && boot.config.generalQuestions.length > 0) {
              setGeneralQuestions(boot.config.generalQuestions);
            }
          }
          return;
        }
      } catch {
        // Fallback to Supabase or localStorage
      }

      // B. Optional Supabase fallback
      if (!supabase) return;
      try {
        const [catRes, toolRes, cfgRes] = await Promise.all([
          supabase.from('categories').select('*').order('sort_order', { ascending: true }),
          supabase.from('tools').select('*'),
          supabase.from('app_cms_config').select('*'),
        ]);

        if (mounted && Array.isArray(catRes.data) && catRes.data.length > 0) {
          setAllCategories(catRes.data.map(mapCategoryFromSql));
        }

        if (mounted && Array.isArray(toolRes.data) && toolRes.data.length > 0) {
          const activeRows = toolRes.data.filter((r) => !r.is_deleted).map(mapToolFromSql);
          const deletedIds = toolRes.data.filter((r) => r.is_deleted).map((r) => r.id);
          if (activeRows.length > 0) setCustomTools(activeRows);
          setDeletedToolIds(deletedIds);
        }

        if (mounted && Array.isArray(cfgRes.data) && cfgRes.data.length > 0) {
          cfgRes.data.forEach((row) => {
            if (!row.payload) return;
            if (row.config_key === 'appSettings') {
              setAppSettings((prev) => ({ ...prev, ...row.payload }));
            } else if (row.config_key === 'globalImageSettings') {
              setGlobalImageSettings((prev) => ({ ...prev, ...row.payload }));
            } else if (row.config_key === 'jobsheets' && Array.isArray(row.payload)) {
              setAllJobsheets(row.payload);
            } else if (row.config_key === 'k3Data' && typeof row.payload === 'object') {
              setK3Data((prev) => ({ ...prev, ...row.payload }));
            } else if (row.config_key === 'generalQuestions' && Array.isArray(row.payload)) {
              setGeneralQuestions(row.payload);
            }
          });
        }

        const { data: sessionData } = await supabase.auth.getSession();
        const user = sessionData?.session?.user;
        if (user && mounted) {
          setUserProfile((prev) => ({
            ...prev,
            email: user.email || prev.email,
            name: user.user_metadata?.full_name || user.email?.split('@')[0] || prev.name,
            roleCode: 'GURU / ADMIN',
            role: 'Guru Terautentikasi Cloud',
          }));

          const { data: uRow } = await supabase
            .from('user_data')
            .select('*')
            .eq('user_id', user.id)
            .maybeSingle();

          if (uRow && mounted) {
            if (Array.isArray(uRow.bookmarks)) setBookmarks(uRow.bookmarks);
            if (uRow.progress) setProgress((p) => ({ ...p, ...uRow.progress }));
            if (uRow.tool_notes) setToolNotes(uRow.tool_notes);
            if (uRow.jobsheet_progress) setJobsheetProgress(uRow.jobsheet_progress);
          }
        }
      } catch {
        // Offline fallback gracefully
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const verifyAndSaveAdminToken = useCallback(async (rawToken) => {
    const clean = String(rawToken || '').trim();
    if (!clean) {
      setAdminToken('');
      setAdminTokenState('');
      showToast('Token Admin SQL dihapus dari perangkat ini', 'info');
      return { ok: true };
    }
    try {
      const res = await sqlApiRequest('verify_token', { method: 'POST', token: clean });
      if (res.unavailable) {
        setAdminToken(clean);
        setAdminTokenState(clean);
        showToast('Token disimpan secara lokal (mode dev)', 'info');
        return { ok: true };
      }
      if (!res.ok) {
        showToast(res.error || 'Token Admin SQL tidak valid', 'error');
        return { ok: false, error: res.error };
      }
      setAdminToken(clean);
      setAdminTokenState(clean);
      showToast('Token Admin SQL valid — akses tulis database aktif', 'success');
      return { ok: true, actor: res.actor };
    } catch {
      showToast('Gagal memverifikasi Token Admin SQL', 'error');
      return { ok: false };
    }
  }, [showToast]);

  // SQL upsert helpers for CMS mutations (MySQL /api.php + Supabase)
  const pushCmsConfigToSql = useCallback(async (configKey, payload) => {
    if (mysqlConnected) {
      const res = await sqlApiRequest('upsert_config', {
        method: 'POST',
        body: { key: configKey, payload },
      }).catch(() => null);
      if (res?.status === 401) {
        showToast('Perubahan disimpan lokal. Masukkan Token Admin di Pengaturan Sistem untuk menyimpan ke SQL Server.', 'warning');
      }
      return;
    }
    if (!supabase) return;
    try {
      await supabase.from('app_cms_config').upsert({
        config_key: configKey,
        payload,
        updated_at: new Date().toISOString(),
      });
    } catch {
      // keep local state
    }
  }, [mysqlConnected, showToast]);

  const pushToolToSql = useCallback(async (tool, isDeleted = false) => {
    if (mysqlConnected) {
      const res = await sqlApiRequest('upsert_tool', {
        method: 'POST',
        body: { tool, isDeleted },
      }).catch(() => null);
      if (res?.status === 401) {
        showToast('Disimpan lokal. Masukkan Token Admin di Pengaturan Sistem untuk menyimpan ke SQL Server.', 'warning');
      }
      return;
    }
    if (!supabase) return;
    try {
      await supabase.from('tools').upsert(mapToolToSql(tool, isDeleted));
    } catch {
      // silent fallback
    }
  }, [mysqlConnected, showToast]);

  const pushCategoryToSql = useCallback(async (cat, sortOrder = 0) => {
    if (mysqlConnected) {
      const res = await sqlApiRequest('upsert_category', {
        method: 'POST',
        body: { category: cat, sortOrder },
      }).catch(() => null);
      if (res?.status === 401) {
        showToast('Disimpan lokal. Masukkan Token Admin di Pengaturan Sistem untuk menyimpan ke SQL Server.', 'warning');
      }
      return;
    }
    if (!supabase) return;
    try {
      await supabase.from('categories').upsert(mapCategoryToSql(cat, sortOrder));
    } catch {
      // silent fallback
    }
  }, [mysqlConnected, showToast]);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('smk_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const modeStr = darkMode ? 'dark' : 'light';
    localStorage.setItem('smk_mode', modeStr);
    localStorage.setItem('smk_dark_mode', JSON.stringify(darkMode));
    document.documentElement.setAttribute('data-mode', modeStr);
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('smk_sidebar_collapsed', sidebarCollapsed ? '1' : '0');
  }, [sidebarCollapsed]);

  useEffect(() => {
    localStorage.setItem('smk_app_settings', JSON.stringify(appSettings));
  }, [appSettings]);

  useEffect(() => {
    localStorage.setItem('smk_global_image_settings', JSON.stringify(globalImageSettings));
  }, [globalImageSettings]);

  useEffect(() => {
    localStorage.setItem('smk_user_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('smk_categories_v2', JSON.stringify(allCategories));
  }, [allCategories]);

  useEffect(() => {
    localStorage.setItem('smk_custom_tools', JSON.stringify(customTools));
  }, [customTools]);

  useEffect(() => {
    localStorage.setItem('smk_deleted_tool_ids', JSON.stringify(deletedToolIds));
  }, [deletedToolIds]);

  useEffect(() => {
    localStorage.setItem('smk_jobsheets_master', JSON.stringify(allJobsheets));
  }, [allJobsheets]);

  useEffect(() => {
    localStorage.setItem('smk_k3_master', JSON.stringify(k3Data));
  }, [k3Data]);

  useEffect(() => {
    localStorage.setItem('smk_general_questions', JSON.stringify(generalQuestions));
  }, [generalQuestions]);

  useEffect(() => {
    localStorage.setItem('smk_bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem('smk_progress', JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    localStorage.setItem('smk_tool_notes', JSON.stringify(toolNotes));
  }, [toolNotes]);

  useEffect(() => {
    localStorage.setItem('smk_jobsheets', JSON.stringify(jobsheetProgress));
  }, [jobsheetProgress]);

  useEffect(() => {
    document.body.classList.toggle('presentation-mode', presentationMode);
  }, [presentationMode]);

  // Push user_data to Supabase if authenticated
  useEffect(() => {
    if (!supabase) return;
    const timer = setTimeout(async () => {
      try {
        const { data } = await supabase.auth.getSession();
        const uid = data?.session?.user?.id;
        if (!uid) return;
        await supabase.from('user_data').upsert({
          user_id: uid,
          profile: userProfile,
          bookmarks,
          progress,
          tool_notes: toolNotes,
          jobsheet_progress: jobsheetProgress,
          updated_at: new Date().toISOString(),
        });
      } catch {
        // silent offline fallback
      }
    }, 800);
    return () => clearTimeout(timer);
  }, [bookmarks, progress, toolNotes, jobsheetProgress, userProfile]);

  // Combined Active Tools
  const allTools = useMemo(() => {
    const activeDefaults = defaultTools
      .filter((t) => !deletedToolIds.includes(t.id))
      .map((t) => {
        const override = customTools.find((ct) => ct.id === t.id);
        return override ? { ...t, ...override } : t;
      });
    const purelyCustom = customTools.filter(
      (ct) => !defaultTools.some((t) => t.id === ct.id) && !deletedToolIds.includes(ct.id)
    );
    return [...activeDefaults, ...purelyCustom];
  }, [customTools, deletedToolIds]);

  const isTeacherRole = userProfile.roleCode !== 'SISWA';

  // Actions (Pure updaters — toasts called outside setState!)
  const setTheme = useCallback((newTheme) => setThemeState(newTheme), []);
  const toggleDarkMode = useCallback(() => setDarkMode((prev) => !prev), []);
  const toggleSidebarCollapsed = useCallback(() => setSidebarCollapsed((prev) => !prev), []);

  const togglePresentationMode = useCallback(() => {
    const next = !presentationMode;
    setPresentationMode(next);
    if (next) {
      document.documentElement.requestFullscreen?.().catch(() => {});
      showToast('Mode Presentasi aktif — tekan Esc untuk keluar', 'info');
    } else {
      setPresentationTarget(null);
      if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {});
      }
    }
  }, [presentationMode, showToast]);

  const openPresentation = useCallback((target = null) => {
    setPresentationTarget(target);
    setPresentationMode(true);
    document.documentElement.requestFullscreen?.().catch(() => {});
  }, []);

  const closePresentation = useCallback(() => {
    setPresentationMode(false);
    setPresentationTarget(null);
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  const updateAppSettings = useCallback((patch) => {
    setAppSettings((prev) => {
      const next = { ...prev, ...patch };
      pushCmsConfigToSql('appSettings', next);
      return next;
    });
    showToast('Pengaturan sistem berhasil disimpan', 'success');
  }, [pushCmsConfigToSql, showToast]);

  const updateGlobalImageSettings = useCallback((patch, silent = false) => {
    setGlobalImageSettings((prev) => {
      const next = { ...prev, ...patch };
      pushCmsConfigToSql('globalImageSettings', next);
      return next;
    });
    if (!silent) showToast('Pengaturan tampilan gambar diperbarui', 'success');
  }, [pushCmsConfigToSql, showToast]);

  const updateUserProfile = useCallback((updates) => {
    setUserProfile((prev) => ({ ...prev, ...updates }));
    showToast('Identitas pengguna diperbarui', 'success');
  }, [showToast]);

  const switchDemoProfile = useCallback((key) => {
    const preset = ROLE_PRESETS[key];
    if (preset) {
      setUserProfile((prev) => ({ ...preset, school: appSettings.schoolName || prev.school }));
      showToast(`Beralih ke tampilan ${preset.roleCode}`, 'success');
    }
  }, [appSettings.schoolName, showToast]);

  const toggleBookmark = useCallback((toolId) => {
    const exists = bookmarks.includes(toolId);
    setBookmarks((prev) => (prev.includes(toolId) ? prev.filter((id) => id !== toolId) : [...prev, toolId]));
    showToast(exists ? 'Dihapus dari Bookmark' : 'Disimpan ke Bookmark', 'info');
  }, [bookmarks, showToast]);

  const isBookmarked = useCallback((toolId) => bookmarks.includes(toolId), [bookmarks]);

  const markToolViewed = useCallback((toolId) => {
    setProgress((prev) =>
      prev.viewedTools.includes(toolId)
        ? prev
        : { ...prev, viewedTools: [...prev.viewedTools, toolId] }
    );
  }, []);

  const saveToolNote = useCallback((toolId, text) => {
    setToolNotes((prev) => ({ ...prev, [toolId]: text }));
  }, []);

  const toggleJobsheetStep = useCallback((jsId, stepIdx, totalSteps) => {
    setJobsheetProgress((prev) => {
      const cur = prev[jsId] || { checkedSteps: [], notes: '', completedAt: null };
      const exists = cur.checkedSteps.includes(stepIdx);
      const checkedSteps = exists
        ? cur.checkedSteps.filter((i) => i !== stepIdx)
        : [...cur.checkedSteps, stepIdx];
      const isComplete = checkedSteps.length >= totalSteps;
      return {
        ...prev,
        [jsId]: {
          ...cur,
          checkedSteps,
          completedAt: isComplete ? cur.completedAt || new Date().toISOString() : null,
        },
      };
    });
  }, []);

  const saveJobsheetNote = useCallback((jsId, notes) => {
    setJobsheetProgress((prev) => {
      const cur = prev[jsId] || { checkedSteps: [], notes: '', completedAt: null };
      return { ...prev, [jsId]: { ...cur, notes } };
    });
  }, []);

  const saveQuizScore = useCallback((toolId, score, total) => {
    const percentage = Math.round((score / Math.max(1, total)) * 100);
    setProgress((prev) => ({
      ...prev,
      quizScores: {
        ...prev.quizScores,
        [toolId]: { score, total, percentage, date: new Date().toISOString() },
      },
    }));
    showToast(`Skor evaluasi materi tersimpan: ${percentage}%`, 'success');
  }, [showToast]);

  const savePreTestScore = useCallback((score, total, answersPayload = {}) => {
    const percentage = Math.round((score / Math.max(1, total)) * 100);
    const grade = percentage >= 90 ? 'A' : percentage >= 80 ? 'B' : percentage >= 70 ? 'C' : percentage >= 60 ? 'D' : 'E';
    setProgress((prev) => ({
      ...prev,
      preTestScore: { score, total, percentage, date: new Date().toISOString() },
    }));
    if (mysqlConnected) {
      sqlApiRequest('save_attempt', {
        method: 'POST',
        body: {
          student_name: userProfile.name,
          student_class: userProfile.kelas,
          student_nis: userProfile.nisNip,
          exam_mode: 'pre',
          score,
          total_questions: total,
          percentage,
          grade,
          answers: answersPayload,
        },
      }).catch(() => { });
    } else if (supabase) {
      supabase.auth.getSession().then(({ data }) => {
        const uid = data?.session?.user?.id;
        if (uid) {
          supabase.from('exam_attempts').insert({
            user_id: uid,
            student_name: userProfile.name,
            student_class: userProfile.kelas,
            exam_mode: 'pre',
            score,
            total_questions: total,
            percentage,
            grade,
            answers: answersPayload,
          }).then(() => { });
        }
      });
    }
    showToast(`Hasil Pre-Test tersimpan (${percentage}%)`, 'success');
  }, [mysqlConnected, showToast, userProfile.kelas, userProfile.name, userProfile.nisNip]);

  const savePostTestScore = useCallback((score, total, answersPayload = {}) => {
    const percentage = Math.round((score / Math.max(1, total)) * 100);
    const grade = percentage >= 90 ? 'A' : percentage >= 80 ? 'B' : percentage >= 70 ? 'C' : percentage >= 60 ? 'D' : 'E';
    setProgress((prev) => ({
      ...prev,
      postTestScore: { score, total, percentage, date: new Date().toISOString() },
    }));
    if (mysqlConnected) {
      sqlApiRequest('save_attempt', {
        method: 'POST',
        body: {
          student_name: userProfile.name,
          student_class: userProfile.kelas,
          student_nis: userProfile.nisNip,
          exam_mode: 'post',
          score,
          total_questions: total,
          percentage,
          grade,
          answers: answersPayload,
        },
      }).catch(() => { });
    } else if (supabase) {
      supabase.auth.getSession().then(({ data }) => {
        const uid = data?.session?.user?.id;
        if (uid) {
          supabase.from('exam_attempts').insert({
            user_id: uid,
            student_name: userProfile.name,
            student_class: userProfile.kelas,
            exam_mode: 'post',
            score,
            total_questions: total,
            percentage,
            grade,
            answers: answersPayload,
          }).then(() => { });
        }
      });
    }
    showToast(`Hasil Post-Test tersimpan (${percentage}%)`, 'success');
  }, [mysqlConnected, showToast, userProfile.kelas, userProfile.name, userProfile.nisNip]);

  // ==================== FULL CMS CRUD OPERATIONS ====================
  // 1. Tools CRUD
  const addCustomTool = useCallback((tool, silent = false) => {
    setDeletedToolIds((prev) => prev.filter((id) => id !== tool.id));
    setCustomTools((prev) => [...prev.filter((t) => t.id !== tool.id), tool]);
    pushToolToSql(tool, false);
    if (!silent) showToast(`Materi "${tool.name}" berhasil disimpan`, 'success');
  }, [pushToolToSql, showToast]);

  const updateToolImageConfig = useCallback((toolId, configPatch, newImageSrc) => {
    const target = allTools.find((t) => t.id === toolId);
    if (!target) return;
    const updatedTool = {
      ...target,
      ...(newImageSrc !== undefined ? { image: newImageSrc } : {}),
      imageConfig: {
        ...DEFAULT_IMAGE_CONFIG,
        ...(target.imageConfig || {}),
        ...configPatch,
      },
    };
    setCustomTools((prev) => [...prev.filter((t) => t.id !== toolId), updatedTool]);
    pushToolToSql(updatedTool, false);
    showToast(`Pengaturan gambar "${target.name}" disimpan`, 'success');
  }, [allTools, pushToolToSql, showToast]);

  const deleteTool = useCallback((toolId) => {
    const isBuiltIn = defaultTools.some((t) => t.id === toolId);
    const target = allTools.find((t) => t.id === toolId) || defaultTools.find((t) => t.id === toolId);
    setCustomTools((prev) => prev.filter((t) => t.id !== toolId));
    if (isBuiltIn) {
      setDeletedToolIds((prev) => (prev.includes(toolId) ? prev : [...prev, toolId]));
      if (target) pushToolToSql(target, true);
    } else if (mysqlConnected) {
      sqlApiRequest('delete_tool', { method: 'POST', body: { id: toolId, soft: false } }).catch(() => { });
    } else if (supabase) {
      supabase.from('tools').delete().eq('id', toolId).then(() => { });
    }
    showToast('Item peralatan berhasil dihapus', 'info');
  }, [allTools, mysqlConnected, pushToolToSql, showToast]);

  const restoreDefaultTool = useCallback((toolId) => {
    const def = defaultTools.find((t) => t.id === toolId);
    setCustomTools((prev) => prev.filter((t) => t.id !== toolId));
    setDeletedToolIds((prev) => prev.filter((id) => id !== toolId));
    if (def) pushToolToSql(def, false);
    showToast('Materi dikembalikan ke standar awal', 'info');
  }, [pushToolToSql, showToast]);

  // 2. Categories CRUD
  const saveCategory = useCallback((cat) => {
    setAllCategories((prev) => {
      const idx = prev.findIndex((c) => c.id === cat.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], ...cat };
        pushCategoryToSql(copy[idx], idx);
        return copy;
      }
      pushCategoryToSql(cat, prev.length);
      return [...prev, cat];
    });
    showToast(`Kategori "${cat.name}" berhasil disimpan`, 'success');
  }, [pushCategoryToSql, showToast]);

  const deleteCategory = useCallback((catId) => {
    setAllCategories((prev) => prev.filter((c) => c.id !== catId));
    if (mysqlConnected) {
      sqlApiRequest('delete_category', { method: 'POST', body: { id: catId } }).catch(() => { });
    } else if (supabase) {
      supabase.from('categories').delete().eq('id', catId).then(() => { });
    }
    showToast('Kategori berhasil dihapus', 'info');
  }, [mysqlConnected, showToast]);

  // 3. Jobsheets CRUD
  const saveJobsheet = useCallback((js) => {
    setAllJobsheets((prev) => {
      const idx = prev.findIndex((item) => item.id === js.id);
      const next = idx >= 0
        ? prev.map((item, i) => (i === idx ? { ...item, ...js } : item))
        : [...prev, js];
      pushCmsConfigToSql('jobsheets', next);
      return next;
    });
    showToast(`Jobsheet "${js.code}" berhasil disimpan`, 'success');
  }, [pushCmsConfigToSql, showToast]);

  const deleteJobsheet = useCallback((jsId) => {
    setAllJobsheets((prev) => {
      const next = prev.filter((j) => j.id !== jsId);
      pushCmsConfigToSql('jobsheets', next);
      return next;
    });
    showToast('Jobsheet berhasil dihapus', 'info');
  }, [pushCmsConfigToSql, showToast]);

  // 4. K3LH & Torque Table CRUD
  const updateK3Section = useCallback((sectionKey, items) => {
    setK3Data((prev) => {
      const next = { ...prev, [sectionKey]: items };
      pushCmsConfigToSql('k3Data', next);
      return next;
    });
    showToast('Data K3LH & Referensi Bengkel diperbarui', 'success');
  }, [pushCmsConfigToSql, showToast]);

  // 5. General CBT Questions CRUD
  const saveGeneralQuestion = useCallback((qObj) => {
    setGeneralQuestions((prev) => {
      const idx = prev.findIndex((q) => q.id === qObj.id);
      const next = idx >= 0
        ? prev.map((q, i) => (i === idx ? { ...q, ...qObj } : q))
        : [...prev, qObj];
      pushCmsConfigToSql('generalQuestions', next);
      return next;
    });
    showToast('Butir soal ujian berhasil disimpan', 'success');
  }, [pushCmsConfigToSql, showToast]);

  const deleteGeneralQuestion = useCallback((qId) => {
    setGeneralQuestions((prev) => {
      const next = prev.filter((q) => q.id !== qId);
      pushCmsConfigToSql('generalQuestions', next);
      return next;
    });
    showToast('Butir soal ujian dihapus', 'info');
  }, [pushCmsConfigToSql, showToast]);

  // 5b. One-Click Full SQL Sync / Seed (MySQL /api.php or Supabase)
  const syncAllToSql = useCallback(async () => {
    if (mysqlConnected) {
      setSqlSyncing(true);
      try {
        const nowIso = new Date().toISOString();
        const deletedTools = deletedToolIds
          .map((id) => defaultTools.find((t) => t.id === id))
          .filter(Boolean);
        const res = await sqlApiRequest('sync_all', {
          method: 'POST',
          body: {
            categories: allCategories,
            tools: allTools,
            deletedTools,
            configs: {
              appSettings,
              globalImageSettings,
              jobsheets: allJobsheets,
              k3Data,
              generalQuestions,
            },
          },
        });
        if (!res?.ok) {
          showToast(res?.error || 'Gagal menyinkronkan ke Database MySQL (periksa Token Admin)', 'error');
          return { ok: false, error: res?.error };
        }
        setLastSqlSync(nowIso);
        localStorage.setItem('smk_last_sql_sync', nowIso);
        showToast(`Sinkronisasi MySQL berhasil (${allCategories.length} kategori, ${allTools.length} alat, LKPD, K3LH & CBT)`, 'success');
        return { ok: true };
      } catch (e) {
        showToast(`Kesalahan koneksi SQL: ${e.message}`, 'error');
        return { ok: false, error: e.message };
      } finally {
        setSqlSyncing(false);
      }
    }

    if (!supabase) {
      showToast('Koneksi SQL belum dikonfigurasi pada environment ini.', 'warning');
      return { ok: false, reason: 'no_env' };
    }
    setSqlSyncing(true);
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      if (!sessionData?.session?.user) {
        showToast('Masuk dengan Akun Cloud Guru terlebih dahulu di halaman Login untuk menulis ke database SQL', 'warning');
        return { ok: false, reason: 'unauthenticated' };
      }

      const catRows = allCategories.map((c, idx) => mapCategoryToSql(c, idx));
      const toolRows = [
        ...allTools.map((t) => mapToolToSql(t, false)),
        ...deletedToolIds
          .map((id) => defaultTools.find((t) => t.id === id))
          .filter(Boolean)
          .map((t) => mapToolToSql(t, true)),
      ];
      const nowIso = new Date().toISOString();
      const cfgRows = [
        { config_key: 'appSettings', payload: appSettings, updated_at: nowIso },
        { config_key: 'globalImageSettings', payload: globalImageSettings, updated_at: nowIso },
        { config_key: 'jobsheets', payload: allJobsheets, updated_at: nowIso },
        { config_key: 'k3Data', payload: k3Data, updated_at: nowIso },
        { config_key: 'generalQuestions', payload: generalQuestions, updated_at: nowIso },
      ];

      const [r1, r2, r3] = await Promise.all([
        supabase.from('categories').upsert(catRows),
        supabase.from('tools').upsert(toolRows),
        supabase.from('app_cms_config').upsert(cfgRows),
      ]);

      const err = r1.error || r2.error || r3.error;
      if (err) {
        showToast(`Gagal sinkronisasi SQL: ${err.message}`, 'error');
        return { ok: false, error: err.message };
      }

      setLastSqlSync(nowIso);
      localStorage.setItem('smk_last_sql_sync', nowIso);
      showToast(`Sinkronisasi SQL berhasil (${allCategories.length} kategori, ${allTools.length} alat, LKPD, K3LH & CBT)`, 'success');
      return { ok: true };
    } catch (e) {
      showToast(`Kesalahan koneksi SQL: ${e.message}`, 'error');
      return { ok: false, error: e.message };
    } finally {
      setSqlSyncing(false);
    }
  }, [allCategories, allJobsheets, allTools, appSettings, deletedToolIds, generalQuestions, globalImageSettings, k3Data, mysqlConnected, showToast]);

  // 6. Full System Backup Export / Import / Factory Reset
  const importFullBackup = useCallback((payload) => {
    if (!payload || typeof payload !== 'object') return;
    if (Array.isArray(payload)) {
      setCustomTools(payload);
      showToast(`${payload.length} materi kustom berhasil diimpor`, 'success');
      return;
    }
    if (Array.isArray(payload.categories)) setAllCategories(payload.categories);
    if (Array.isArray(payload.customTools)) setCustomTools(payload.customTools);
    if (Array.isArray(payload.deletedToolIds)) setDeletedToolIds(payload.deletedToolIds);
    if (Array.isArray(payload.jobsheets)) setAllJobsheets(payload.jobsheets);
    if (payload.k3Data) setK3Data((p) => ({ ...p, ...payload.k3Data }));
    if (Array.isArray(payload.generalQuestions)) setGeneralQuestions(payload.generalQuestions);
    if (payload.appSettings) setAppSettings((p) => ({ ...p, ...payload.appSettings }));
    if (payload.globalImageSettings) setGlobalImageSettings((p) => ({ ...p, ...payload.globalImageSettings }));
    showToast('Seluruh data sistem berhasil dipulihkan dari backup', 'success');
  }, [showToast]);

  const resetAllCmsToDefault = useCallback(() => {
    setAllCategories(defaultCategories);
    setCustomTools([]);
    setDeletedToolIds([]);
    setAllJobsheets(defaultJobsheets);
    setK3Data({
      apdItems: defaultApd,
      budaya5R: default5R,
      safetyPyramid: defaultPyramid,
      emergencyProcedures: defaultEmergency,
      torqueReferenceTable: defaultTorqueTable,
    });
    setGeneralQuestions(defaultGeneralQuestions);
    setAppSettings(DEFAULT_APP_SETTINGS);
    setGlobalImageSettings(DEFAULT_IMAGE_CONFIG);
    showToast('Seluruh konten dikembalikan ke standar kurikulum awal', 'info');
  }, [showToast]);

  // Search across active tools, categories, & jobsheets
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const toolMatches = allTools
      .filter(
        (tool) =>
          tool.name.toLowerCase().includes(q) ||
          tool.shortDescription.toLowerCase().includes(q) ||
          tool.function?.toLowerCase().includes(q) ||
          tool.category.toLowerCase().includes(q)
      )
      .slice(0, 8)
      .map((t) => ({
        type: 'tool',
        id: t.id,
        title: t.name,
        subtitle: t.shortDescription,
        to: `/alat/${t.id}`,
        tool: t,
        badge: getCategoryByIdHelper(t.category, allCategories)?.name || 'Materi Alat',
      }));

    const jsMatches = allJobsheets
      .filter(
        (js) =>
          js.title.toLowerCase().includes(q) ||
          js.code.toLowerCase().includes(q) ||
          js.competency.toLowerCase().includes(q)
      )
      .map((js) => ({
        type: 'jobsheet',
        id: js.id,
        title: `${js.code} — ${js.title}`,
        subtitle: js.competency,
        to: `/jobsheet?id=${js.id}`,
        badge: 'LKPD Praktikum',
      }));

    return [...toolMatches, ...jsMatches];
  }, [searchQuery, allTools, allCategories, allJobsheets]);

  const handleSearch = useCallback((query) => setSearchQuery(query), []);

  const resetProgress = useCallback(() => {
    setProgress({
      viewedTools: [],
      completedCategories: [],
      quizScores: {},
      preTestScore: null,
      postTestScore: null,
    });
    setBookmarks([]);
    setJobsheetProgress({});
    setToolNotes({});
    showToast('Seluruh progres belajar dan bookmark telah direset', 'info');
  }, [showToast]);

  const getToolById = useCallback((id) => allTools.find((t) => t.id === id), [allTools]);
  const getToolsByCategory = useCallback(
    (catSlugOrId) => {
      const cat = allCategories.find((c) => c.slug === catSlugOrId || c.id === catSlugOrId);
      const targetId = cat ? cat.id : catSlugOrId;
      return allTools.filter((t) => t.category === targetId || t.category === catSlugOrId);
    },
    [allTools, allCategories]
  );

  const getCategoryById = useCallback(
    (idOrSlug) => allCategories.find((c) => c.id === idOrSlug || c.slug === idOrSlug),
    [allCategories]
  );

  // Combined Quiz Pool from ALL active tools + general questions
  const quizPool = useMemo(() => {
    const fromTools = allTools.flatMap((t) =>
      (t.quizQuestions || []).map((q) => ({ ...q, toolName: t.name, toolId: t.id }))
    );
    return [...fromTools, ...generalQuestions];
  }, [allTools, generalQuestions]);

  const viewedCount = useMemo(
    () => progress.viewedTools.filter((id) => allTools.some((t) => t.id === id)).length,
    [progress.viewedTools, allTools]
  );

  const viewedPercentage = allTools.length > 0 ? Math.round((viewedCount / allTools.length) * 100) : 0;

  const completedJobsheetsCount = useMemo(() => {
    return allJobsheets.filter((js) => {
      const st = jobsheetProgress[js.id];
      return st && st.checkedSteps?.length >= js.steps.length;
    }).length;
  }, [allJobsheets, jobsheetProgress]);

  const value = {
    theme, setTheme,
    darkMode, toggleDarkMode,
    sidebarCollapsed, toggleSidebarCollapsed,
    presentationMode, presentationTarget, togglePresentationMode, openPresentation, closePresentation,
    searchOpen, setSearchOpen,
    appSettings, updateAppSettings,
    globalImageSettings, updateGlobalImageSettings,
    userProfile, updateUserProfile, switchDemoProfile, isTeacherRole,
    bookmarks, toggleBookmark, isBookmarked,
    progress, markToolViewed, saveQuizScore, savePreTestScore, savePostTestScore, resetProgress,
    toolNotes, saveToolNote,
    jobsheetProgress, toggleJobsheetStep, saveJobsheetNote, completedJobsheetsCount,
    allCategories, saveCategory, deleteCategory,
    allTools, customTools, deletedToolIds,
    addCustomTool, updateToolImageConfig, deleteTool, restoreDefaultTool,
    allJobsheets, saveJobsheet, deleteJobsheet,
    k3Data, updateK3Section,
    generalQuestions, saveGeneralQuestion, deleteGeneralQuestion, quizPool,
    importFullBackup, resetAllCmsToDefault,
    searchQuery, searchResults, handleSearch,
    getToolById, getToolsByCategory, getCategoryById,
    viewedCount, viewedPercentage,
    sqlConnected, mysqlConnected, sqlSyncing, lastSqlSync, syncAllToSql,
    adminToken, verifyAndSaveAdminToken,
    toasts, showToast, dismissToast,
    confirmState, askConfirm,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

function getCategoryByIdHelper(idOrSlug, list) {
  return (list || []).find((c) => c.id === idOrSlug || c.slug === idOrSlug);
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

export default AppContext;
