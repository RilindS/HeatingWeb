import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ROUTES } from './data/site';
import CookieBanner from './components/layout/CookieBanner';
import Footer from './components/layout/Footer';
import Header from './components/layout/Header';
import RouteEffects from './components/layout/RouteEffects';
import Home from './pages/Home';

// Everything except the landing page is split into its own chunk.
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const Contact = lazy(() => import('./pages/Contact'));
const Impressum = lazy(() => import('./pages/Impressum'));
const Datenschutz = lazy(() => import('./pages/Datenschutz'));

export default function App() {
  return (
    <BrowserRouter>
      <a className="skip-link" href="#main-content">
        Zum Inhalt springen
      </a>
      <Header />
      <main id="main-content" className="site-main" tabIndex={-1}>
        <Suspense fallback={<div className="route-fallback" aria-busy="true" />}>
          <Routes>
            <Route path={ROUTES.home} element={<Home />} />
            <Route path={ROUTES.about} element={<About />} />
            <Route path={ROUTES.services} element={<Services />} />
            <Route path={ROUTES.heating} element={<ServiceDetail id="heizung" />} />
            <Route path={ROUTES.sanitary} element={<ServiceDetail id="sanitaer" />} />
            <Route path={ROUTES.maintenance} element={<ServiceDetail id="wartung" />} />
            <Route path={ROUTES.contact} element={<Contact />} />
            <Route path={ROUTES.imprint} element={<Impressum />} />
            <Route path={ROUTES.privacy} element={<Datenschutz />} />
            {/* Legacy URLs that previously rendered duplicate or wrong content */}
            <Route path="/weißhaupt" element={<Navigate to={ROUTES.home} replace />} />
            <Route path="/heizungsanlage" element={<Navigate to={ROUTES.heating} replace />} />
            <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <CookieBanner />
      <RouteEffects />
    </BrowserRouter>
  );
}
