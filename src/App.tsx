import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import ScrollToTop from './components/ScrollToTop.jsx';
import AppErrorBoundary from './components/AppErrorBoundary.jsx';
import { PageTransition } from './components/MotionPrimitives.jsx';
import MainLayout from './layouts/MainLayout.jsx';
import {
  BrandedInitialLoader,
  HomePageSkeleton,
  AboutPageSkeleton,
  UnderstandingVitiligoPageSkeleton,
  TreatmentsPageSkeleton,
  DoctorsPageSkeleton,
  CentresPageSkeleton,
  BookConsultationPageSkeleton,
  OnlineConsultationPageSkeleton,
  PatientStoriesPageSkeleton,
  ContactUsPageSkeleton,
} from './components/Skeletons.jsx';

const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const AboutUsPage = lazy(() => import('./pages/AboutUsPage.jsx'));
const UnderstandingVitiligoPage = lazy(() => import('./pages/UnderstandingVitiligoPage.jsx'));
const TreatmentsPage = lazy(() => import('./pages/TreatmentsPage.jsx'));
const OurDoctorsPage = lazy(() => import('./pages/OurDoctorsPage.jsx'));
const OurCentresPage = lazy(() => import('./pages/OurCentresPage.jsx'));
const BookConsultationPage = lazy(() => import('./pages/BookConsultationPage.jsx'));
const OnlineConsultationPage = lazy(() => import('./pages/OnlineConsultationPage.jsx'));
const PatientStoriesPage = lazy(() => import('./pages/PatientStoriesPage.jsx'));
const ContactUsPage = lazy(() => import('./pages/ContactUsPage.jsx'));
const PolicyPage = lazy(() => import('./pages/PolicyPage.jsx'));

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <PageTransition key={location.pathname}>
        <Routes location={location}>
          <Route
            path="/"
            element={
              <Suspense fallback={<HomePageSkeleton />}>
                <HomePage />
              </Suspense>
            }
          />
          <Route
            path="/about-us"
            element={
              <Suspense fallback={<AboutPageSkeleton />}>
                <AboutUsPage />
              </Suspense>
            }
          />
          <Route
            path="/understanding-vitiligo"
            element={
              <Suspense fallback={<UnderstandingVitiligoPageSkeleton />}>
                <UnderstandingVitiligoPage />
              </Suspense>
            }
          />
          <Route
            path="/treatments"
            element={
              <Suspense fallback={<TreatmentsPageSkeleton />}>
                <TreatmentsPage />
              </Suspense>
            }
          />
          <Route
            path="/our-doctors"
            element={
              <Suspense fallback={<DoctorsPageSkeleton />}>
                <OurDoctorsPage />
              </Suspense>
            }
          />
          <Route
            path="/our-centres"
            element={
              <Suspense fallback={<CentresPageSkeleton />}>
                <OurCentresPage />
              </Suspense>
            }
          />
          <Route
            path="/book-consultation"
            element={
              <Suspense fallback={<BookConsultationPageSkeleton />}>
                <BookConsultationPage />
              </Suspense>
            }
          />
          <Route
            path="/online-consultation"
            element={
              <Suspense fallback={<OnlineConsultationPageSkeleton />}>
                <OnlineConsultationPage />
              </Suspense>
            }
          />
          <Route
            path="/patient-stories"
            element={
              <Suspense fallback={<PatientStoriesPageSkeleton />}>
                <PatientStoriesPage />
              </Suspense>
            }
          />
          <Route
            path="/contact-us"
            element={
              <Suspense fallback={<ContactUsPageSkeleton />}>
                <ContactUsPage />
              </Suspense>
            }
          />
          <Route
            path="/privacy-policy"
            element={
              <Suspense fallback={<AboutPageSkeleton />}>
                <PolicyPage policyKey="privacy-policy" />
              </Suspense>
            }
          />
          <Route
            path="/terms-and-conditions"
            element={
              <Suspense fallback={<AboutPageSkeleton />}>
                <PolicyPage policyKey="terms-and-conditions" />
              </Suspense>
            }
          />
          <Route
            path="/consent-policy"
            element={
              <Suspense fallback={<AboutPageSkeleton />}>
                <PolicyPage policyKey="consent-policy" />
              </Suspense>
            }
          />
          <Route
            path="/cancellation-and-refund-policy"
            element={
              <Suspense fallback={<AboutPageSkeleton />}>
                <PolicyPage policyKey="cancellation-and-refund-policy" />
              </Suspense>
            }
          />
          <Route
            path="/medical-disclaimer"
            element={
              <Suspense fallback={<AboutPageSkeleton />}>
                <PolicyPage policyKey="medical-disclaimer" />
              </Suspense>
            }
          />
          <Route path="/about" element={<Navigate to="/about-us" replace />} />
          <Route path="/contact" element={<Navigate to="/contact-us" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </PageTransition>
    </AnimatePresence>
  );
}

export default function App() {
  const [showInitialLoader, setShowInitialLoader] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delay = prefersReduced ? 80 : 480;
    const timer = setTimeout(() => setShowInitialLoader(false), delay);
    return () => clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AnimatePresence>
          {showInitialLoader && (
            <motion.div
              key="initial-brand-loader"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 z-[100]"
            >
              <BrandedInitialLoader />
            </motion.div>
          )}
        </AnimatePresence>
        <ScrollToTop />
        <AppErrorBoundary>
          <MainLayout>
            <AnimatedRoutes />
          </MainLayout>
        </AppErrorBoundary>
      </BrowserRouter>
    </MotionConfig>
  );
}
