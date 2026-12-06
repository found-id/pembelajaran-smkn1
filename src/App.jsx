import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import AppShell from './components/AppShell';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';

const LandingPage = lazy(() => import('./pages/LandingPage'));
const CatalogPage = lazy(() => import('./pages/CatalogPage'));
const CategoryPage = lazy(() => import('./pages/CategoryPage'));
const DetailPage = lazy(() => import('./pages/DetailPage'));
const K3Page = lazy(() => import('./pages/K3Page'));
const JobsheetPage = lazy(() => import('./pages/JobsheetPage'));
const BookmarkPage = lazy(() => import('./pages/BookmarkPage'));
const ProgressPage = lazy(() => import('./pages/ProgressPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const PreTestPage = lazy(() => import('./pages/TestPage').then((m) => ({ default: m.PreTestPage })));
const PostTestPage = lazy(() => import('./pages/TestPage').then((m) => ({ default: m.PostTestPage })));

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 80);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
};

const PageLoader = () => (
  <div className="panel">
    <div className="panel-body py-16 flex flex-col items-center justify-center gap-3">
      <div
        className="w-6 h-6 border-2 border-t-transparent rounded-full animate-spin"
        style={{ borderColor: 'var(--accent)', borderTopColor: 'transparent' }}
      />
      <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
        Memuat modul pembelajaran...
      </span>
    </div>
  </div>
);

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <ScrollProgress />
        <AppShell>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/katalog" element={<CatalogPage />} />
              <Route path="/kategori/:slug" element={<CategoryPage />} />
              <Route path="/alat/:id" element={<DetailPage />} />
              <Route path="/k3lh" element={<K3Page />} />
              <Route path="/jobsheet" element={<JobsheetPage />} />
              <Route path="/bookmark" element={<BookmarkPage />} />
              <Route path="/progres" element={<ProgressPage />} />
              <Route path="/pre-test" element={<PreTestPage />} />
              <Route path="/post-test" element={<PostTestPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route
                path="*"
                element={
                  <div className="panel max-w-xl mx-auto mt-10">
                    <div className="panel-body py-14 text-center">
                      <h1 className="text-xl font-extrabold mb-2" style={{ color: 'var(--text-main)' }}>
                        404 — Modul Tidak Ditemukan
                      </h1>
                      <p className="text-sm mb-5" style={{ color: 'var(--text-muted)' }}>
                        Halaman atau modul pembelajaran yang Anda tuju tidak tersedia.
                      </p>
                      <Link to="/" className="btn btn-primary">
                        Kembali ke Halaman Utama
                      </Link>
                    </div>
                  </div>
                }
              />
            </Routes>
          </Suspense>
        </AppShell>
        <BackToTop />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
