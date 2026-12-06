-- ============================================================================
-- OTOTOOLS — Automotive Tools Learning | Full Supabase PostgreSQL Schema
-- Jalankan SQL ini di Supabase SQL Editor untuk sinkronisasi penuh
-- ============================================================================

-- 1. Tabel Kategori Kurikulum (CRUD Dinamis)
CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL,
  name TEXT NOT NULL,
  english_name TEXT,
  description TEXT,
  icon TEXT DEFAULT 'Wrench',
  color TEXT DEFAULT '#2563EB',
  badge_tone TEXT DEFAULT 'badge-info',
  slug TEXT NOT NULL UNIQUE,
  sort_order INTEGER DEFAULT 0,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 2. Tabel Master Peralatan, Pengaturan Gambar Auto-Crop & Soal Kuis
CREATE TABLE IF NOT EXISTS tools (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  image TEXT,
  image_config JSONB DEFAULT '{"autoCrop": false, "tolerance": 28, "fit": "contain", "scale": 100, "posX": 50, "posY": 50, "padding": 10, "bg": "#ffffff"}'::jsonb,
  short_description TEXT NOT NULL,
  function TEXT,
  description TEXT,
  advantages JSONB DEFAULT '[]'::jsonb,
  disadvantages JSONB DEFAULT '[]'::jsonb,
  working_principle TEXT,
  usage_instructions JSONB DEFAULT '[]'::jsonb,
  maintenance JSONB DEFAULT '[]'::jsonb,
  safety_tips JSONB DEFAULT '[]'::jsonb,
  common_mistakes JSONB DEFAULT '[]'::jsonb,
  interesting_facts JSONB DEFAULT '[]'::jsonb,
  youtube_video_id TEXT,
  related_tools JSONB DEFAULT '[]'::jsonb,
  quiz_questions JSONB DEFAULT '[]'::jsonb,
  is_deleted BOOLEAN DEFAULT false,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 3. Tabel Konfigurasi Sistem, Jobsheet LKPD, K3LH & Bank Soal CBT
CREATE TABLE IF NOT EXISTS app_cms_config (
  config_key TEXT PRIMARY KEY,
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 4. Tabel Data Progres, Bookmark, Catatan, & LKPD Siswa/Guru
CREATE TABLE IF NOT EXISTS user_data (
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  profile JSONB DEFAULT '{}'::jsonb,
  bookmarks JSONB DEFAULT '[]'::jsonb,
  progress JSONB DEFAULT '{"viewedTools": [], "completedCategories": [], "quizScores": {}, "preTestScore": null, "postTestScore": null}'::jsonb,
  tool_notes JSONB DEFAULT '{}'::jsonb,
  jobsheet_progress JSONB DEFAULT '{}'::jsonb,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 5. Tabel Riwayat Ujian CBT (Pre-Test & Post-Test)
CREATE TABLE IF NOT EXISTS exam_attempts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  student_name TEXT,
  student_class TEXT,
  exam_mode TEXT NOT NULL CHECK (exam_mode IN ('pre', 'post')),
  score INTEGER NOT NULL,
  total_questions INTEGER NOT NULL,
  percentage INTEGER NOT NULL,
  grade TEXT NOT NULL,
  answers JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE tools ENABLE ROW LEVEL SECURITY;
ALTER TABLE app_cms_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE exam_attempts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Authenticated manage categories" ON categories FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Public read tools" ON tools FOR SELECT USING (true);
CREATE POLICY "Authenticated manage tools" ON tools FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Public read cms config" ON app_cms_config FOR SELECT USING (true);
CREATE POLICY "Authenticated manage cms config" ON app_cms_config FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Users view own data" ON user_data FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users insert own data" ON user_data FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own data" ON user_data FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users view own exam attempts" ON exam_attempts FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users insert own exam attempts" ON exam_attempts FOR INSERT WITH CHECK (auth.uid() = user_id);
