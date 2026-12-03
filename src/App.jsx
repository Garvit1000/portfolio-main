import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Analytics } from '@vercel/analytics/react';
import Home from './pages/Home';
import PalateCaseStudy from './pages/PalateCaseStudy';

// The Lab tools live in the archived site for now (Postmarked is postal anyway)
const ToArchive = () => {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.location.replace(`/archive${pathname}${search}`);
  }, [pathname, search]);
  return null;
};

// Reset scroll on route change; follow /#section links from other pages
const ScrollManager = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 80);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work/palate" element={<PalateCaseStudy />} />
        <Route path="/lab/*" element={<ToArchive />} />
        <Route path="/lab" element={<ToArchive />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <SpeedInsights />
      <Analytics />
    </BrowserRouter>
  );
}
