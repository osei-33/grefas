import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { HelmetProvider } from 'react-helmet-async';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Portfolio from './pages/Portfolio';
import Gallery from './pages/Gallery';
import Booking from './pages/Booking';
import Contact from './pages/Contact';
import Team from './pages/Team';
import Admin from './pages/Admin';
import MyApplications from './pages/MyApplications';
import WorkWithUs from './pages/WorkWithUs';
import Sponsorship from './pages/Sponsorship';
import PrivacyPolicy from './pages/PrivacyPolicy';
import VerifyLetter from './pages/VerifyLetter';
import { Toaster } from 'sonner';
import ErrorBoundary from './components/ErrorBoundary';
import { LanguageProvider } from './lib/LanguageContext';
import { PaystackProvider } from './providers/PaystackProvider';

function EnforceHomeOnRefresh() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    let isReload = false;
    try {
      const navEntries = performance.getEntriesByType('navigation');
      const navType = navEntries.length > 0 ? (navEntries[0] as PerformanceNavigationTiming).type : '';
      const isExplicitReload = navType === 'reload' || (window.performance as any)?.navigation?.type === 1;
      const isSessionRefresh = (!navType || navType === 'reload') && sessionStorage.getItem('grefas_page_refresh') === 'true';

      isReload = Boolean(isExplicitReload || isSessionRefresh);
      sessionStorage.removeItem('grefas_page_refresh');
    } catch {}

    if (isReload && location.pathname !== '/' && location.pathname !== '') {
      navigate('/', { replace: true });
    }

    const markRefresh = () => {
      try {
        sessionStorage.setItem('grefas_page_refresh', 'true');
      } catch {}
    };

    window.addEventListener('beforeunload', markRefresh);
    window.addEventListener('pagehide', markRefresh);

    return () => {
      window.removeEventListener('beforeunload', markRefresh);
      window.removeEventListener('pagehide', markRefresh);
    };
  }, []); // Run only on initial mount/page load

  return null;
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="w-full flex-grow flex flex-col"
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/about-us" element={<Navigate to="/about" replace />} />

            <Route path="/services" element={<Services />} />
            <Route path="/service" element={<Navigate to="/services" replace />} />
            <Route path="/our-services" element={<Navigate to="/services" replace />} />
            <Route path="/services/:id" element={<ServiceDetail />} />

            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/projects" element={<Navigate to="/portfolio" replace />} />
            <Route path="/our-work" element={<Navigate to="/portfolio" replace />} />

            <Route path="/gallery" element={<Gallery />} />
            <Route path="/gallery/*" element={<Gallery />} />
            <Route path="/Gallery" element={<Navigate to="/gallery" replace />} />
            <Route path="/media" element={<Navigate to="/gallery" replace />} />
            <Route path="/photos" element={<Navigate to="/gallery" replace />} />
            <Route path="/videos" element={<Navigate to="/gallery" replace />} />

            <Route path="/team" element={<Team />} />
            <Route path="/our-team" element={<Navigate to="/team" replace />} />
            <Route path="/staff" element={<Navigate to="/team" replace />} />

            <Route path="/booking" element={<Booking />} />
            <Route path="/book" element={<Navigate to="/booking" replace />} />
            <Route path="/book-now" element={<Navigate to="/booking" replace />} />
            <Route path="/appointments" element={<Navigate to="/booking" replace />} />
            <Route path="/schedule" element={<Navigate to="/booking" replace />} />

            <Route path="/contact" element={<Contact />} />
            <Route path="/contact-us" element={<Navigate to="/contact" replace />} />

            <Route path="/sponsorship" element={<Sponsorship />} />
            <Route path="/sponsor" element={<Navigate to="/sponsorship" replace />} />
            <Route path="/sponsor-us" element={<Navigate to="/sponsorship" replace />} />
            <Route path="/donate" element={<Navigate to="/sponsorship" replace />} />
            <Route path="/donations" element={<Navigate to="/sponsorship" replace />} />

            <Route path="/work-with-us" element={<WorkWithUs />} />
            <Route path="/workwithus" element={<Navigate to="/work-with-us" replace />} />
            <Route path="/careers" element={<Navigate to="/work-with-us" replace />} />
            <Route path="/jobs" element={<Navigate to="/work-with-us" replace />} />
            <Route path="/auditions" element={<Navigate to="/work-with-us" replace />} />
            <Route path="/casting" element={<Navigate to="/work-with-us" replace />} />

            <Route path="/my-applications" element={<MyApplications />} />
            <Route path="/applications" element={<Navigate to="/my-applications" replace />} />
            <Route path="/my-apps" element={<Navigate to="/my-applications" replace />} />

            <Route path="/privacy-policy" element={<PrivacyPolicy defaultTab="privacy" />} />
            <Route path="/privacy" element={<PrivacyPolicy defaultTab="privacy" />} />
            <Route path="/terms-of-service" element={<PrivacyPolicy defaultTab="terms" />} />
            <Route path="/terms" element={<PrivacyPolicy defaultTab="terms" />} />
            <Route path="/refund-policy" element={<PrivacyPolicy defaultTab="refund" />} />
            <Route path="/refund" element={<PrivacyPolicy defaultTab="refund" />} />
            <Route path="/verify-letter" element={<VerifyLetter />} />
            <Route path="/verify-letter/:ref" element={<VerifyLetter />} />
            <Route path="/verify-member" element={<VerifyLetter />} />
            <Route path="/verify-member/:ref" element={<VerifyLetter />} />
            <Route path="/verify-team" element={<VerifyLetter />} />
            <Route path="/verify-team/:ref" element={<VerifyLetter />} />
            <Route path="/verify-staff" element={<VerifyLetter />} />
            <Route path="/verify-staff/:ref" element={<VerifyLetter />} />
            <Route path="/verify" element={<VerifyLetter />} />
            <Route path="/verify/:ref" element={<VerifyLetter />} />
            <Route path="/letter-verify" element={<VerifyLetter />} />
            <Route path="/letter-verify/:ref" element={<VerifyLetter />} />
            <Route path="/letter/verify" element={<VerifyLetter />} />
            <Route path="/letter/verify/:ref" element={<VerifyLetter />} />
            <Route path="/letters/verify" element={<VerifyLetter />} />
            <Route path="/letters/verify/:ref" element={<VerifyLetter />} />
            <Route path="/verify-document" element={<VerifyLetter />} />
            <Route path="/verify-document/:ref" element={<VerifyLetter />} />
            <Route path="/verification" element={<VerifyLetter />} />
            <Route path="/verification/:ref" element={<VerifyLetter />} />

            <Route path="/blog" element={<Navigate to="/" replace />} />
            <Route path="/blog/:slug" element={<Navigate to="/" replace />} />

            <Route path="/admin/*" element={<Admin />} />
            <Route path="/assets" element={<Navigate to="/admin/assets" replace />} />
            <Route path="/company-assets" element={<Navigate to="/admin/assets" replace />} />
            <Route path="/inventory" element={<Navigate to="/admin/assets" replace />} />
            <Route path="/login" element={<Navigate to="/admin" replace />} />
            <Route path="/admin-login" element={<Navigate to="/admin" replace />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <LanguageProvider>
          <PaystackProvider>
            <Router>
              <EnforceHomeOnRefresh />
              <Layout>
                <AnimatedRoutes />
              </Layout>
              <Toaster position="top-center" />
            </Router>
          </PaystackProvider>
        </LanguageProvider>
      </HelmetProvider>
    </ErrorBoundary>
  );
}


