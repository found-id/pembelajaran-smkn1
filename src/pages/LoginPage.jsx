import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { GraduationCap, LogIn, UserPlus, Sun, Moon, ArrowLeft, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useApp } from '../context/AppContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const { darkMode, toggleDarkMode, updateUserProfile, switchDemoProfile, userProfile, appSettings } = useApp();

  const [mode, setMode] = useState('school'); // school | cloud
  const [cloudAction, setCloudAction] = useState('signin'); // signin | signup
  const [nameInput, setNameInput] = useState(userProfile.name || '');
  const [kelasInput, setKelasInput] = useState(userProfile.kelas || 'XI TKRO 1');
  const [nisInput, setNisInput] = useState(userProfile.nisNip || '');
  const [roleSelect, setRoleSelect] = useState(userProfile.roleCode || 'SISWA');

  // Optional Supabase Cloud Auth fields
  const [cloudFullName, setCloudFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  const handleSchoolSignIn = (e) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    const roleLabelMap = {
      SISWA: 'Peserta Didik SMK',
      'GURU / ADMIN': 'Guru Produktif Otomotif (Admin)',
      'TOOLMAN / K3': 'Instruktur & Toolman Bengkel',
    };
    updateUserProfile({
      name: nameInput.trim(),
      kelas: kelasInput.trim() || 'XI TKRO 1',
      nisNip: nisInput.trim() || '-',
      roleCode: roleSelect,
      role: roleLabelMap[roleSelect] || roleSelect,
    });
    navigate(roleSelect === 'GURU / ADMIN' ? '/admin' : '/');
  };

  const handleCloudSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    if (!supabase) {
      setError('Database SQL Cloud belum dikonfigurasi di file .env. Gunakan Sesi Kelas / Lokal atau Akses Cepat di bawah.');
      return;
    }
    setLoading(true);
    try {
      if (cloudAction === 'signup') {
        const { error: signUpErr } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: cloudFullName.trim() || email.split('@')[0] },
          },
        });
        if (signUpErr) throw signUpErr;
        setSuccessMsg('Pendaftaran berhasil. Silakan cek email verifikasi atau langsung masuk.');
        setCloudAction('signin');
      } else {
        const { error: authErr } = await supabase.auth.signInWithPassword({ email, password });
        if (authErr) throw authErr;
        navigate('/admin');
      }
    } catch (err) {
      setError(err.message || 'Gagal autentikasi akun cloud.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = (presetKey, targetPath = '/') => {
    switchDemoProfile(presetKey);
    navigate(targetPath);
  };

  return (
    <div className="login-page">
      {/* Topbar */}
      <header className="px-5 sm:px-8 py-4 flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-[11px] border no-underline"
          style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <div className="w-8 h-8 rounded-[9px] overflow-hidden shrink-0 flex items-center justify-center bg-white border" style={{ borderColor: 'var(--border-subtle)' }}>
            <img src="/logo.png" alt={appSettings?.appName || 'OTOTOOLS'} className="w-full h-full object-contain" />
          </div>
          <div>
            <strong className="block text-[13.5px] font-extrabold leading-tight" style={{ color: 'var(--text-main)' }}>
              {appSettings?.appName || 'OTOTOOLS'}
            </strong>
            <span className="block text-[9.5px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              {appSettings?.appSubtitle || 'Automotive Tools Learning'}
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          <Link to="/" className="btn btn-sm">
            <ArrowLeft size={13} /> Dashboard
          </Link>
          <button
            type="button"
            onClick={toggleDarkMode}
            className="btn btn-icon"
            title="Mode Gelap / Terang"
          >
            {darkMode ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>
      </header>

      {/* Center Gate Card (Apple Minimalist like SIMK3) */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="login-card">
          <div className="mb-5">
            <span className="badge badge-accent mb-2.5">Portal Identitas Sekolah</span>
            <h1 className="text-[22px] font-extrabold tracking-tight mb-1" style={{ color: 'var(--text-main)' }}>
              Masuk ke {appSettings?.appName || 'OTOTOOLS'}
            </h1>
            <p className="text-[13px]" style={{ color: 'var(--text-muted)' }}>
              {appSettings?.appSubtitle || 'Automotive Tools Learning'} — Sesuaikan identitas untuk progres, LKPD, dan rapor kompetensi.
            </p>
          </div>

          {/* Mode Tabs */}
          <div
            className="grid grid-cols-2 p-1 rounded-[10px] mb-5 border"
            style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
          >
            <button
              type="button"
              onClick={() => { setMode('school'); setError(null); }}
              className="py-1.5 rounded-[7px] text-[12px] font-bold border-none cursor-pointer transition-all"
              style={{
                background: mode === 'school' ? 'var(--bg-surface)' : 'transparent',
                color: mode === 'school' ? 'var(--text-main)' : 'var(--text-muted)',
              }}
            >
              Sesi Kelas / Lokal
            </button>
            <button
              type="button"
              onClick={() => { setMode('cloud'); setError(null); }}
              className="py-1.5 rounded-[7px] text-[12px] font-bold border-none cursor-pointer transition-all"
              style={{
                background: mode === 'cloud' ? 'var(--bg-surface)' : 'transparent',
                color: mode === 'cloud' ? 'var(--text-main)' : 'var(--text-muted)',
              }}
            >
              Akun Cloud Guru
            </button>
          </div>

          {error && (
            <div
              className="p-3 rounded-[9px] border mb-4 flex items-start gap-2 text-[12px] font-semibold"
              style={{
                background: 'var(--k3-red-soft)',
                borderColor: 'rgba(239,68,68,0.35)',
                color: 'var(--k3-red-text)',
              }}
            >
              <AlertTriangle size={15} className="shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {successMsg && (
            <div
              className="p-3 rounded-[9px] border mb-4 flex items-start gap-2 text-[12px] font-semibold"
              style={{
                background: 'var(--k3-green-soft)',
                borderColor: 'rgba(16,185,129,0.35)',
                color: 'var(--k3-green-text)',
              }}
            >
              <CheckCircle2 size={15} className="shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          {mode === 'school' ? (
            <form onSubmit={handleSchoolSignIn} className="space-y-3.5">
              <div>
                <label className="form-label">Nama Lengkap Siswa / Guru</label>
                <input
                  type="text"
                  required
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="input"
                  placeholder="Contoh: Ahmad Fauzan"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="form-label">Kelas / Unit</label>
                  <input
                    type="text"
                    value={kelasInput}
                    onChange={(e) => setKelasInput(e.target.value)}
                    className="input"
                    placeholder="XI TKRO 1"
                  />
                </div>
                <div>
                  <label className="form-label">NIS / NIP</label>
                  <input
                    type="text"
                    value={nisInput}
                    onChange={(e) => setNisInput(e.target.value)}
                    className="input"
                    placeholder="20261042"
                  />
                </div>
              </div>

              <div>
                <label className="form-label">Peran Akses</label>
                <select
                  value={roleSelect}
                  onChange={(e) => setRoleSelect(e.target.value)}
                  className="select"
                >
                  <option value="SISWA">Peserta Didik (Belajar &amp; Praktikum)</option>
                  <option value="GURU / ADMIN">Guru Produktif (Presenter &amp; Admin)</option>
                  <option value="TOOLMAN / K3">Instruktur / Toolman Bengkel</option>
                </select>
              </div>

              <button type="submit" className="btn btn-primary btn-lg w-full mt-2">
                <LogIn size={16} /> Masuk ke Ruang Belajar
              </button>
            </form>
          ) : (
            <form onSubmit={handleCloudSubmit} className="space-y-3.5">
              {cloudAction === 'signup' && (
                <div>
                  <label className="form-label">Nama Lengkap Guru / Instruktur</label>
                  <input
                    type="text"
                    required
                    value={cloudFullName}
                    onChange={(e) => setCloudFullName(e.target.value)}
                    className="input"
                    placeholder="Contoh: Budi Santoso, S.Pd"
                  />
                </div>
              )}
              <div>
                <label className="form-label">Email Guru Sekolah</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input"
                  placeholder="guru@smk-otomotif.sch.id"
                />
              </div>
              <div>
                <label className="form-label">Kata Sandi</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input"
                  placeholder="Minimal 6 karakter"
                />
              </div>
              <button type="submit" disabled={loading} className="btn btn-primary btn-lg w-full mt-2">
                {cloudAction === 'signup' ? <UserPlus size={16} /> : <LogIn size={16} />}
                {loading
                  ? 'Memproses...'
                  : cloudAction === 'signup'
                    ? 'Daftar Akun Cloud Guru'
                    : 'Masuk Cloud SQL'}
              </button>
              <div className="text-center pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setCloudAction((prev) => (prev === 'signin' ? 'signup' : 'signin'));
                    setError(null);
                    setSuccessMsg(null);
                  }}
                  className="text-[12px] font-semibold bg-transparent border-none cursor-pointer underline"
                  style={{ color: 'var(--accent)' }}
                >
                  {cloudAction === 'signin'
                    ? 'Belum punya akun Cloud Guru? Daftar di sini'
                    : 'Sudah punya akun? Masuk sekarang'}
                </button>
              </div>
            </form>
          )}

          {/* SIMK3-style 1-Click Quick Role Chips */}
          <div className="mt-5 pt-4 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
            <div
              className="text-[10.5px] font-extrabold uppercase tracking-wider mb-2.5"
              style={{ color: 'var(--text-light)' }}
            >
              Akses Cepat Peran Sekolah (1-Klik Masuk)
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleQuickDemo('guru', '/admin')}
                className="px-3 py-1.5 rounded-[8px] border text-[12px] cursor-pointer transition-all hover:border-[var(--accent)] hover:bg-[var(--accent-light)]"
                style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
              >
                <strong>Guru Pengampu</strong> (Admin)
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemo('siswa', '/')}
                className="px-3 py-1.5 rounded-[8px] border text-[12px] cursor-pointer transition-all hover:border-[var(--accent)] hover:bg-[var(--accent-light)]"
                style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
              >
                <strong>Siswa TKRO</strong> (Praktikan)
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemo('toolman', '/k3lh')}
                className="px-3 py-1.5 rounded-[8px] border text-[12px] cursor-pointer transition-all hover:border-[var(--accent)] hover:bg-[var(--accent-light)]"
                style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
              >
                <strong>Toolman</strong> (K3LH)
              </button>
            </div>
          </div>
        </div>
      </main>

      <footer className="py-4 px-6 text-center text-[11.5px]" style={{ color: 'var(--text-light)' }}>
        &copy; 2026 {appSettings?.appName || 'OTOTOOLS'} &mdash; {appSettings?.appSubtitle || 'Automotive Tools Learning'}
      </footer>
    </div>
  );
};

export default LoginPage;
