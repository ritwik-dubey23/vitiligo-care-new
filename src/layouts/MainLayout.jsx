import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import VitaChatWidget from '../components/VitaChatWidget.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import { BrandLockup } from '../components/BrandLogo.jsx';
import { EDITORIAL_EASE } from '../components/MotionPrimitives.jsx';
import { CLINIC_INFO } from '../data/clinicContent.js';

const PRIMARY_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about-us', label: 'About Us' },
  { to: '/understanding-vitiligo', label: 'Understanding Vitiligo' },
  { to: '/treatments', label: 'Treatments' },
  { to: '/our-doctors', label: 'Our Doctor' },
  { to: '/our-centres', label: 'Our Centres' },
  { to: '/contact-us', label: 'Contact Us' },
];

const MOBILE_EXTRA_LINKS = [
  { to: '/online-consultation', label: 'Online Consultation' },
  { to: '/patient-stories', label: 'Patient Stories' },
];

const FOOTER_CLINIC_LINKS = [
  { to: '/about-us', label: 'About Us' },
  { to: '/understanding-vitiligo', label: 'Understanding Vitiligo' },
  { to: '/treatments', label: 'Treatments' },
  { to: '/our-doctors', label: 'Our Doctor' },
  { to: '/our-centres', label: 'Our Centres' },
  { to: '/patient-stories', label: 'Patient Stories' },
];

const FOOTER_PATIENT_LINKS = [
  { to: '/book-consultation', label: 'Book Consultation' },
  { to: '/online-consultation', label: 'Online Consultation' },
  { to: '/contact-us', label: 'Contact Us' },
];

const FOOTER_POLICY_LINKS = [
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/terms-and-conditions', label: 'Terms & Conditions' },
  { to: '/consent-policy', label: 'Consent Policy' },
  { to: '/cancellation-and-refund-policy', label: 'Cancellation & Refund' },
  { to: '/medical-disclaimer', label: 'Medical Disclaimer' },
];

export default function MainLayout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
  }, [menuOpen]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F1E9] text-[#292C29]">
      {/* Clean Sticky Dermatology Clinic Navbar */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
        className="sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#D4CFC5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-[76px] sm:h-[88px] md:h-[98px] lg:h-[108px] xl:h-[116px] flex items-center justify-between gap-4">
          <Link to="/" aria-label="Vitiligo Care Home" className="shrink-0 flex items-center py-1">
            <BrandLockup variant="dark" placement="header" />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-5"
          >
            {PRIMARY_LINKS.map((item) => {
              const isActive =
                item.to === '/' ? pathname === '/' : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative py-1 text-[13.5px] font-medium whitespace-nowrap transition-colors ${
                    isActive ? 'text-[#243D35]' : 'text-[#525752] hover:text-[#243D35]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="clinicNavUnderline"
                      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#243D35]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/book-consultation"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-[#243D35] text-[#F5F1E9] text-[13.5px] font-medium hover:bg-[#1B2F28] transition-colors whitespace-nowrap"
            >
              Book Consultation
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="xl:hidden w-10 h-10 rounded-md border border-[#D4CFC5] text-[#243D35] flex items-center justify-center hover:bg-[#F5F1E9] transition-colors cursor-pointer"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-50 xl:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 bg-[#243D35]/30 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="absolute top-0 right-0 h-full w-[86%] max-w-sm bg-[#FFFFFF] border-l border-[#D4CFC5] shadow-xl flex flex-col justify-between p-6 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#D4CFC5]">
                  <Link to="/" onClick={() => setMenuOpen(false)}>
                    <BrandLockup variant="dark" compact />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-9 h-9 rounded-md border border-[#D4CFC5] text-[#243D35] flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-4.5 h-4.5" />
                  </button>
                </div>

                <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-1">
                  {[...PRIMARY_LINKS, ...MOBILE_EXTRA_LINKS].map((item) => {
                    const isActive =
                      item.to === '/' ? pathname === '/' : pathname.startsWith(item.to);
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setMenuOpen(false)}
                        className={`px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[#F5F1E9] text-[#243D35]'
                            : 'text-[#525752] hover:bg-[#F5F1E9] hover:text-[#243D35]'
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-6 mt-6 border-t border-[#D4CFC5] space-y-2.5">
                <p className="text-xs text-[#525752]">
                  Ujjain, Madhya Pradesh · Dedicated Vitiligo Care
                </p>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#243D35] hover:underline tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  {CLINIC_INFO.phoneDisplay}
                </a>
                <Link
                  to="/book-consultation"
                  onClick={() => setMenuOpen(false)}
                  className="block w-full text-center px-5 py-3 rounded-md bg-[#243D35] text-[#F5F1E9] text-sm font-medium hover:bg-[#1B2F28] transition-colors"
                >
                  Book Consultation
                </Link>
                <WhatsAppButton
                  label="Connect on WhatsApp"
                  variant="primary"
                  className="w-full"
                />
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Deep Forest Footer */}
      <footer className="bg-[#243D35] text-[#E6EAE2] border-t border-[#1B2F28]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
            <div className="lg:col-span-4 space-y-4">
              <Link to="/" className="inline-block">
                <BrandLockup variant="light" />
              </Link>
              <p className="text-sm text-[#E6EAE2] leading-relaxed max-w-sm">
                {CLINIC_INFO.tagline}
              </p>
              <p className="text-xs text-[#A8B5A0] leading-relaxed">
                {CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressCityLine}
              </p>
              <div className="pt-1 space-y-2.5">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#F5F1E9] hover:text-[#FFFFFF] hover:underline tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#A8B5A0]" aria-hidden="true" />
                  {CLINIC_INFO.phoneDisplay}
                </a>
                <div>
                  <WhatsAppButton
                    label="Connect Directly on WhatsApp"
                    variant="footer"
                    className="px-4 py-2.5 min-h-[42px] text-xs"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#D8C8B4] mb-4">
                Clinic &amp; Education
              </h3>
              <ul className="space-y-2.5 text-sm">
                {FOOTER_CLINIC_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-[#E6EAE2] hover:text-[#FFFFFF] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#D8C8B4] mb-4">
                Consultations
              </h3>
              <ul className="space-y-2.5 text-sm">
                {FOOTER_PATIENT_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-[#E6EAE2] hover:text-[#FFFFFF] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#D8C8B4] mb-4">
                Policies &amp; Disclaimer
              </h3>
              <ul className="space-y-2.5 text-sm">
                {FOOTER_POLICY_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-[#E6EAE2] hover:text-[#FFFFFF] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#A8B5A0]">
            <p>© {new Date().getFullYear()} Vitiligo Care · Ujjain, Madhya Pradesh. All rights reserved.</p>
            <p className="max-w-lg sm:text-right">
              Information on this site is for educational purposes and does not substitute an in-person evaluation by a qualified dermatologist.
            </p>
          </div>
        </div>
      </footer>

      <VitaChatWidget />
    </div>
  );
}
