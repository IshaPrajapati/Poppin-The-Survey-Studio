import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';

const BuilderPage = lazy(() => import('./pages/BuilderPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function RouteFallback() {
  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center bg-[var(--paper)] px-6 text-[var(--ink)] transition-colors duration-300"
      role="status"
      aria-label="Loading workspace"
    >
      <div className="fixed top-0 left-0 h-[3px] w-full animate-pulse bg-[#FF4F2B]" />
      <div className="border border-[var(--ink-border)] bg-[var(--paper-card)] px-4 py-2 font-mono-label text-xs tracking-[0.12em] uppercase shadow-[4px_4px_0_var(--shadow-hard)]">
        Opening studio...
      </div>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/app" element={<BuilderPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
