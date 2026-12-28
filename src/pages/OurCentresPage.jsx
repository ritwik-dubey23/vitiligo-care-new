import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Clock, Phone, Mail, Navigation, ExternalLink } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import ClinicImage from '../components/ClinicImage.jsx';
import ClinicLocationSection from '../components/ClinicLocationSection.jsx';
import MagneticButton from '../components/MagneticButton.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import { EditorialReveal } from '../components/MotionPrimitives.jsx';
import { clinicImages, CLINIC_INFO, DOCTOR_PROFILE } from '../data/clinicContent.js';

gsap.registerPlugin(ScrollTrigger);

export default function OurCentresPage() {
  const pageRef = useRef(null);

  useLayoutEffect(() => {
    const rootEl = pageRef.current;
    if (!rootEl) return undefined;
    const mm = gsap.matchMedia(rootEl);
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.js-centre-clip').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(6% 0% 0% 0% round 16px)', opacity: 0.85 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 16px)',
            opacity: 1,
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 86%', once: true },
          }
        );
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={pageRef}>
      <PageHeader
        breadcrumb="Our Centres"
        kicker="CLINIC LOCATION · UJJAIN"
        title="Visit Dr. Prateek Tiwari in Rishi Nagar, Ujjain."
        subtitle="Located at B-23, Rishi Nagar Main Shopping Complex, in front of the Auto Stand, Ujjain, Madhya Pradesh 456010, India."
      />

      {/* Aesthetic Real Clinic Storefront Feature */}
      <section className="bg-[#FFFFFF] border-b border-[#D4CFC5] px-5 sm:px-8 lg:px-10 py-14 md:py-20">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="js-centre-clip rounded-2xl overflow-hidden border border-[#D4CFC5] shadow-[0_18px_48px_rgba(36,61,53,0.1)] bg-[#EAE7DF]">
                <ClinicImage
                  src={clinicImages.exterior}
                  alt="Exterior photograph of Dr. Prateek Tiwari's clinic at B-23, Rishi Nagar Main Shopping Complex, Ujjain"
                  aspectClassName="aspect-[16/10]"
                  loading="eager"
                />
                <div className="px-5 py-3.5 bg-[#F5F1E9] border-t border-[#D4CFC5] flex flex-wrap items-center justify-between gap-2 text-xs text-[#525752]">
                  <span className="font-medium text-[#243D35]">
                    Clinic Exterior · B-23, Rishi Nagar, Ujjain
                  </span>
                  <span className="tabular-nums">Reg. No. 13280</span>
                </div>
              </div>
            </div>

            <EditorialReveal delay={0.08} className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#243D35]">
                  01 · Flagship Centre
                </p>
                <h2 className="font-display text-3xl md:text-4xl font-normal text-[#243D35] mt-1.5 leading-tight">
                  {CLINIC_INFO.clinicName}
                </h2>
                <p className="text-sm text-[#525752] mt-2">
                  {DOCTOR_PROFILE.qualifications} · {DOCTOR_PROFILE.designation}
                </p>
              </div>

              <div className="space-y-4 border-t border-[#D4CFC5] pt-5 text-sm text-[#525752]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#243D35] shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div>
                    <p className="font-semibold text-[#243D35]">Verified Address</p>
                    <p className="mt-0.5 leading-relaxed">
                      {CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressLine2},{' '}
                      {CLINIC_INFO.addressCityLine}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#243D35] shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div className="space-y-1.5">
                    <p className="font-semibold text-[#243D35]">Phone &amp; WhatsApp</p>
                    <p>
                      Phone:{' '}
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="font-semibold text-[#243D35] hover:underline tabular-nums"
                      >
                        {CLINIC_INFO.phoneDisplay}
                      </a>
                    </p>
                    <p>
                      WhatsApp:{' '}
                      <span className="font-medium text-[#292C29] tabular-nums">
                        {CLINIC_INFO.whatsappDisplay}
                      </span>
                    </p>
                    <WhatsAppButton
                      label="Connect on WhatsApp"
                      variant="outline"
                      className="rounded-full px-4 py-1.5 min-h-[38px] text-xs"
                    />
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#243D35] shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div>
                    <p className="font-semibold text-[#243D35]">Email</p>
                    <p className="mt-0.5">{CLINIC_INFO.emailPlaceholder}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#243D35] shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div>
                    <p className="font-semibold text-[#243D35]">Working Hours</p>
                    <ul className="mt-1 space-y-1">
                      {CLINIC_INFO.timings.map((t) => (
                        <li key={t.days}>
                          <span className="font-medium text-[#292C29]">{t.days}:</span> {t.hours}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3 items-center">
                <MagneticButton strength={0.16}>
                  <Link
                    to="/book-consultation"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#243D35] text-[#F5F1E9] text-sm font-semibold hover:bg-[#1B2F28] transition-colors min-h-[46px]"
                  >
                    Request In-Person Visit
                  </Link>
                </MagneticButton>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full border border-[#243D35] text-[#243D35] text-sm font-medium hover:bg-[#F5F1E9] transition-colors min-h-[46px]"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  Directions
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </EditorialReveal>
          </div>

          {/* Full Interactive Google Maps Location Section */}
          <div className="pt-4">
            <ClinicLocationSection variant="full" />
          </div>
        </div>
      </section>

      {/* Clinic Interior Calm Reception & Future Expansion */}
      <section className="bg-[#F5F1E9] px-5 sm:px-8 lg:px-10 py-16 md:py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <EditorialReveal className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#243D35]">
              02 · Looking Ahead
            </p>
            <h2 className="font-display text-3xl font-normal text-[#243D35]">
              Dedicated Ujjain Care, Future Expansion
            </h2>
            <p className="text-[15px] leading-[1.72] text-[#525752]">
              Beginning with our dedicated centre in Rishi Nagar, Ujjain allows us to maintain calm,
              unhurried clinical standards. Additional centres across Madhya Pradesh and neighbouring
              regions may be introduced in the future — any new location will be announced here only
              once formally established.
            </p>
            <div className="pt-2">
              <Link
                to="/online-consultation"
                className="editorial-underline text-sm font-semibold text-[#243D35]"
              >
                Can’t travel to Ujjain? Request an Online Consultation
              </Link>
            </div>
          </EditorialReveal>

          <div className="lg:col-span-6">
            <div className="js-centre-clip rounded-2xl overflow-hidden border border-[#D4CFC5]">
              <ClinicImage
                src={clinicImages.reception}
                alt="Minimalist calm reception space aesthetic for Vitiligo Care"
                aspectClassName="aspect-[16/10]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
