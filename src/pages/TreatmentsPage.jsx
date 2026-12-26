import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import ClinicImage from '../components/ClinicImage.jsx';
import MagneticButton from '../components/MagneticButton.jsx';
import { EditorialReveal, EDITORIAL_EASE } from '../components/MotionPrimitives.jsx';
import { TREATMENTS_DATA } from '../data/clinicContent.js';

gsap.registerPlugin(ScrollTrigger);

const SUITABILITY_FAQS = [
  {
    q: 'Why does the doctor check stability before recommending treatments?',
    a: 'Active vitiligo (where new patches appear or existing borders expand) is approached differently from stable vitiligo. Stabilising immune activity typically takes priority before considering targeted repigmentation procedures or surgical options.',
  },
  {
    q: 'Are all treatments suitable for every area of the body?',
    a: 'Response and sensitivity vary noticeably by site. Facial skin, hands, joints, and hair-bearing areas respond differently, which is why personalised clinical selection matters.',
  },
  {
    q: 'Can treatment suitability be confirmed online?',
    a: 'An online request can help start a discussion and clarify next steps, but confirming diagnosis, supervising phototherapy dosing, and evaluating surgical eligibility require an in-person dermatological examination.',
  },
];

export default function TreatmentsPage() {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [activeNav, setActiveNav] = useState(TREATMENTS_DATA[0].id);
  const [openFaq, setOpenFaq] = useState(0);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.utils.toArray('.js-treatment-mask').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(10% 0% 10% 0%)', opacity: 0.72 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 82%',
              once: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  function jumpToSection(id) {
    setActiveNav(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <div ref={containerRef}>
      <PageHeader
        breadcrumb="Treatments"
        kicker="CLINICAL MODALITIES"
        title="Vitiligo Treatments"
        subtitle="Every treatment modality is selected only after individual medical assessment of disease activity, patch location, skin type, and patient comfort."
      />

      {/* Interactive Jump Navigation Bar */}
      <div className="sticky top-[76px] sm:top-[88px] md:top-[98px] lg:top-[108px] xl:top-[116px] z-20 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#D4CFC5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 overflow-x-auto">
          <div className="flex items-center gap-2 py-2.5 min-w-max">
            {TREATMENTS_DATA.map((t) => {
              const selected = activeNav === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => jumpToSection(t.id)}
                  className={`relative px-4 py-2 text-xs sm:text-sm font-medium rounded-full whitespace-nowrap transition-colors cursor-pointer ${
                    selected ? 'text-[#F5F1E9]' : 'text-[#525752] hover:text-[#243D35]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="treatmentQuickTab"
                      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 rounded-full bg-[#243D35]"
                    />
                  )}
                  <span className="relative z-10">{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Alternating Detailed Treatment Sections with GSAP Clip-Path Reveals */}
      {TREATMENTS_DATA.map((item, idx) => {
        const isIvory = idx % 2 === 1;
        return (
          <section
            key={item.id}
            id={item.id}
            className={`scroll-mt-36 px-5 sm:px-8 lg:px-10 py-16 md:py-24 border-b border-[#D4CFC5] ${
              isIvory ? 'bg-[#F5F1E9]' : 'bg-[#FFFFFF]'
            }`}
          >
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <EditorialReveal className={`lg:col-span-6 ${isIvory ? 'lg:order-2' : ''}`}>
                <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#243D35] tabular-nums">
                  {item.index} · {item.label}
                </span>
                <h2 className="font-display text-3xl md:text-4xl font-normal text-[#243D35] mt-2 leading-[1.12]">
                  {item.title}
                </h2>
                <p className="text-[15px] leading-[1.7] text-[#525752] mt-5">{item.details}</p>
                <p className="text-xs leading-relaxed text-[#525752] mt-6 pt-4 border-t border-[#D4CFC5]">
                  {item.note}
                </p>
              </EditorialReveal>

              <div className={`lg:col-span-6 ${isIvory ? 'lg:order-1' : ''}`}>
                <div className="js-treatment-mask gsap-clip-frame rounded-2xl overflow-hidden border border-[#D4CFC5]">
                  <ClinicImage
                    src={item.image}
                    alt={item.imageAlt}
                    aspectClassName="aspect-[16/10]"
                    className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Interactive Suitability Accordion + Care Journey */}
      <section className="bg-[#A8B5A0]/25 px-5 sm:px-8 lg:px-10 py-16 md:py-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl md:text-3xl font-normal text-[#243D35] mb-6">
              Individual assessment determines suitability.
            </h2>
            <div className="divide-y divide-[#A8B5A0]/60 border-t border-b border-[#A8B5A0]/60">
              {SUITABILITY_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left py-1 cursor-pointer"
                    >
                      <span className="text-sm md:text-[15px] font-medium text-[#243D35]">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-[#243D35] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                          animate={prefersReduced ? undefined : { opacity: 1, height: 'auto' }}
                          exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="text-sm leading-[1.65] text-[#292C29] pt-3 pb-1">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#D4CFC5] rounded-2xl p-7 md:p-8">
            <h3 className="font-display text-2xl font-normal text-[#243D35] mb-4">
              Typical Care Sequence
            </h3>
            <ol className="space-y-3 text-sm text-[#525752]">
              <li>
                <span className="font-semibold text-[#243D35]">1. Assessment:</span> Patch mapping
                and activity evaluation
              </li>
              <li>
                <span className="font-semibold text-[#243D35]">2. Stabilisation:</span> Medical
                management if patches are active
              </li>
              <li>
                <span className="font-semibold text-[#243D35]">3. Repigmentation Support:</span>{' '}
                NB-UVB or targeted phototherapy where suitable
              </li>
              <li>
                <span className="font-semibold text-[#243D35]">4. Maintenance:</span> Periodic
                dermatologist follow-up
              </li>
            </ol>
            <div className="mt-7">
              <MagneticButton strength={0.16} className="w-full">
                <Link
                  to="/book-consultation"
                  className="w-full inline-flex items-center justify-center px-5 py-3 rounded-full bg-[#243D35] text-[#F5F1E9] text-sm font-semibold hover:bg-[#1B2F28] transition-colors min-h-[46px]"
                >
                  Request Treatment Evaluation
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
