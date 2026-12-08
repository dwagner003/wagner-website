import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import NotFoundPage from '../pages/NotFoundPage';

// The camping page pulls in Leaflet and the Supabase client, so it is loaded only when
// someone visits it instead of being part of the homepage bundle.
const CampingPage = lazy(() => import('../pages/CampingPage'));

function PageFallback() {
  return (
    <div
      role="status"
      className="min-h-screen flex items-center justify-center font-mono text-sm text-[var(--color-text-muted)]"
    >
      loading...
    </div>
  );
}

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/home" element={<Navigate to="/" replace />} />
      <Route
        path="/camping"
        element={
          <Suspense fallback={<PageFallback />}>
            <CampingPage />
          </Suspense>
        }
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};
