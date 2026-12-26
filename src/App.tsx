import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import ScrollToTop from './components/ScrollToTop.jsx';
import { PageTransition } from './components/MotionPrimitives.jsx';
import MainLayout from './layouts/MainLayout.jsx';
import HomePage from './pages/HomePage.jsx';
import AboutUsPage from './pages/AboutUsPage.jsx';
import UnderstandingVitiligoPage from './pages/UnderstandingVitiligoPage.jsx';
import TreatmentsPage from './pages/TreatmentsPage.jsx';
import OurDoctorsPage from './pages/OurDoctorsPage.jsx';
import OurCentresPage from './pages/OurCentresPage.jsx';
import BookConsultationPage from './pages/BookConsultationPage.jsx';
import OnlineConsultationPage from './pages/OnlineConsultationPage.jsx';
import PatientStoriesPage from './pages/PatientStoriesPage.jsx';
import ContactUsPage from './pages/ContactUsPage.jsx';
import PolicyPage from './pages/PolicyPage.jsx';

function NotFoundPage() {
  return (
    <section className="px-5 sm:px-8 py-24 text-center max-w-xl mx-auto">
      <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#525752] mb-2">404</p>
      <h1 className="font-display text-4xl text-[#243D35]">Page not found</h1>
      <p className="text-sm leading-relaxed text-[#525752] mt-3">
        The page you requested could not be found. Return to the home page to explore Vitiligo Care
        resources.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center justify-center px-6 py-3 rounded-md bg-[#243D35] text-[#F5F1E9] text-sm font-medium hover:bg-[#1B2F28] transition-colors min-h-[44px]"
      >
        Back to Home
      </Link>
    </section>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <PageTransition key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about-us" element={<AboutUsPage />} />
          <Route path="/understanding-vitiligo" element={<UnderstandingVitiligoPage />} />
          <Route path="/treatments" element={<TreatmentsPage />} />
          <Route path="/our-doctors" element={<OurDoctorsPage />} />
          <Route path="/our-centres" element={<OurCentresPage />} />
          <Route path="/book-consultation" element={<BookConsultationPage />} />
          <Route path="/online-consultation" element={<OnlineConsultationPage />} />
          <Route path="/patient-stories" element={<PatientStoriesPage />} />
          <Route path="/contact-us" element={<ContactUsPage />} />
          <Route path="/privacy-policy" element={<PolicyPage policyKey="privacy-policy" />} />
          <Route
            path="/terms-and-conditions"
            element={<PolicyPage policyKey="terms-and-conditions" />}
          />
          <Route path="/consent-policy" element={<PolicyPage policyKey="consent-policy" />} />
          <Route
            path="/cancellation-and-refund-policy"
            element={<PolicyPage policyKey="cancellation-and-refund-policy" />}
          />
          <Route
            path="/medical-disclaimer"
            element={<PolicyPage policyKey="medical-disclaimer" />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </PageTransition>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <MainLayout>
          <AnimatedRoutes />
        </MainLayout>
      </BrowserRouter>
    </MotionConfig>
  );
}
