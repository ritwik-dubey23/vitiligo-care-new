import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MapPin, Award, Stethoscope, Phone } from 'lucide-react';
import DoctorGallerySlideshow from '../components/DoctorGallerySlideshow.jsx';
import MagneticButton from '../components/MagneticButton.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import { EditorialReveal } from '../components/MotionPrimitives.jsx';
import { DOCTOR_PROFILE, CLINIC_INFO } from '../data/clinicContent.js';

gsap.registerPlugin(ScrollTrigger);

export default function OurDoctorsPage() {
  const pageRef = useRef(null);

  useLayoutEffect(() => {
    const rootEl = pageRef.current;
    if (!rootEl) return undefined;

    const mm = gsap.matchMedia(rootEl);

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.1 });
      tl.fromTo('.js-doc-kicker', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 })
        .fromTo('.js-doc-title', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.72 }, '-=0.25')
        .fromTo('.js-doc-copy', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.4')
        .fromTo(
          '.js-doc-hero-img',
          { clipPath: 'inset(7% 0% 0% 0% round 16px)', opacity: 0.85 },
          { clipPath: 'inset(0% 0% 0% 0% round 16px)', opacity: 1, duration: 0.95, ease: 'power4.out' },
          0.12
        );

      gsap.utils.toArray('.js-doc-clip').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(7% 0% 0% 0% round 16px)', opacity: 0.8 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 16px)',
            opacity: 1,
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={pageRef} className="bg-[#FFFFFF]">
      {/* Section A — Single-Doctor Introduction Hero */}
      <section className="bg-[#F5F1E9] border-b border-[#D4CFC5] px-5 sm:px-8 lg:px-10 py-14 md:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 space-y-5 order-2 lg:order-1">
            <nav aria-label="Breadcrumb" className="text-xs text-[#525752] flex items-center gap-2">
              <Link to="/" className="hover:text-[#243D35] transition-colors">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#243D35] font-medium">Our Doctor</span>
            </nav>

            <p className="js-doc-kicker text-xs font-semibold uppercase tracking-[0.14em] text-[#243D35] pt-2">
              Lead Specialist · Vitiligo Care Ujjain
            </p>
            <h1 className="js-doc-title font-display text-[clamp(2.5rem,5vw,4.1rem)] font-normal text-[#243D35] leading-[1.06] tracking-[-0.015em]">
              {DOCTOR_PROFILE.name}
            </h1>
            <p className="js-doc-copy text-sm md:text-[15px] font-medium text-[#243D35]">
              {DOCTOR_PROFILE.qualifications} · {DOCTOR_PROFILE.designation}
            </p>
            <p className="js-doc-copy text-[15.5px] leading-[1.78] text-[#525752] max-w-2xl">
              {DOCTOR_PROFILE.intro}
            </p>

            <div className="js-doc-copy pt-3 flex flex-wrap items-center gap-4">
              <MagneticButton strength={0.16}>
                <Link
                  to="/book-consultation"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#243D35] text-[#F5F1E9] text-sm font-semibold hover:bg-[#1B2F28] transition-colors min-h-[46px]"
                >
                  Book Consultation
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </MagneticButton>
              <WhatsAppButton
                label="Connect on WhatsApp"
                variant="outline"
                className="rounded-full"
              />
              <Link
                to="/online-consultation"
                className="editorial-underline text-sm font-semibold text-[#243D35]"
              >
                Online Consultation
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="js-doc-hero-img vc-img-zoom w-full max-w-[400px] rounded-2xl overflow-hidden border border-[#D4CFC5] bg-[#FFFFFF] shadow-[0_18px_50px_rgba(36,61,53,0.1)]">
              <div className="aspect-[4/5] w-full">
                <img
                  src={DOCTOR_PROFILE.heroImage.src}
                  alt={DOCTOR_PROFILE.heroImage.alt}
                  loading="eager"
                  style={{ objectPosition: DOCTOR_PROFILE.heroImage.objectPosition }}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section B — Professional Profile Ledger (Verified Details Only) */}
      <section className="bg-[#FFFFFF] border-b border-[#D4CFC5] px-5 sm:px-8 lg:px-10 py-16 md:py-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <EditorialReveal className="lg:col-span-5 space-y-6">
            <div className="vc-img-zoom rounded-2xl overflow-hidden border border-[#D4CFC5] bg-[#FFFFFF] p-4 pb-0">
              <div className="aspect-[1/1] w-full flex items-end justify-center">
                <img
                  src={DOCTOR_PROFILE.profileImage.src}
                  alt={DOCTOR_PROFILE.profileImage.alt}
                  loading="lazy"
                  className="w-full h-full object-contain object-bottom"
                />
              </div>
            </div>
            <div className="flex items-start gap-3 text-xs text-[#525752] bg-[#F5F1E9] border border-[#D4CFC5] rounded-xl p-4">
              <MapPin className="w-4 h-4 text-[#243D35] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">
                <span className="font-semibold text-[#243D35]">Primary Clinic: </span>
                {CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressLine2}, {CLINIC_INFO.addressCityLine}
              </p>
            </div>
          </EditorialReveal>

          <EditorialReveal delay={0.08} className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#525752] mb-2">
                Professional Profile
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-normal text-[#243D35]">
                Verified Clinical Credentials
              </h2>
            </div>

            <p className="text-[15px] leading-[1.78] text-[#525752]">{DOCTOR_PROFILE.bio}</p>

            <dl className="divide-y divide-[#D4CFC5] border-t border-b border-[#D4CFC5] text-sm">
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-[#525752] flex items-center gap-2">
                  <Stethoscope className="w-4 h-4 text-[#243D35]" aria-hidden="true" />
                  Doctor
                </dt>
                <dd className="font-semibold text-[#243D35] sm:text-right">
                  {DOCTOR_PROFILE.name}
                </dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-[#525752] flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#243D35]" aria-hidden="true" />
                  Qualifications
                </dt>
                <dd className="font-medium text-[#292C29] sm:text-right">
                  {DOCTOR_PROFILE.qualifications}
                </dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-[#525752]">Registration</dt>
                <dd className="font-medium text-[#292C29] sm:text-right">
                  {DOCTOR_PROFILE.registration}
                </dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-[#525752]">Designation</dt>
                <dd className="font-medium text-[#292C29] sm:text-right">
                  {DOCTOR_PROFILE.designation}
                </dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-[#525752]">Location</dt>
                <dd className="font-medium text-[#292C29] sm:text-right">
                  {DOCTOR_PROFILE.location}
                </dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-[#525752]">Practice Note</dt>
                <dd className="text-[#525752] sm:text-right max-w-sm">
                  {DOCTOR_PROFILE.practiceNote}
                </dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-[#525752]">Consultation Languages</dt>
                <dd className="text-[#525752] sm:text-right">
                  {DOCTOR_PROFILE.languagesPlaceholder}
                </dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                <dt className="text-[#525752] flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#243D35]" aria-hidden="true" />
                  Direct Phone &amp; WhatsApp
                </dt>
                <dd className="flex flex-wrap items-center gap-3 sm:justify-end">
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="font-semibold text-[#243D35] hover:underline tabular-nums"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                  <WhatsAppButton
                    label="WhatsApp"
                    variant="outline"
                    className="rounded-full px-3.5 py-1.5 min-h-[34px] text-xs"
                  />
                </dd>
              </div>
            </dl>

            <p className="text-xs leading-relaxed text-[#525752] bg-[#D8C8B4]/25 border border-[#D8C8B4] rounded-xl px-4 py-3">
              <strong className="text-[#243D35]">Accuracy Note:</strong> Only verified credentials
              from the supplied clinic signboard and location details are shown here. No fabricated
              awards, extra doctors, or unverified claims are published.
            </p>
          </EditorialReveal>
        </div>
      </section>

      {/* Section C — Full-Width Doctor Photography Slideshow */}
      <section className="bg-[#F5F1E9] border-b border-[#D4CFC5] px-5 sm:px-8 lg:px-10 py-16 md:py-24">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#525752] mb-2">
              In Practice · Visual Portfolio
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-normal text-[#243D35]">
              Photographs from the clinic &amp; practice
            </h2>
          </div>

          <DoctorGallerySlideshow />
        </div>
      </section>

      {/* Section D — Doctor's Approach (Editorial Image-Text Layout) */}
      <section className="bg-[#FFFFFF] border-b border-[#D4CFC5] px-5 sm:px-8 lg:px-10 py-16 md:py-24">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#525752] mb-2">
              Clinical Approach
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-normal text-[#243D35]">
              Calm assessment before every recommendation
            </h2>
          </div>

          <div className="space-y-16 md:space-y-20">
            {DOCTOR_PROFILE.approachPoints.map((item, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <div
                  key={item.index}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
                >
                  <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
                    <div
                      className="js-doc-clip vc-img-zoom rounded-2xl overflow-hidden border border-[#D4CFC5] shadow-[0_14px_38px_rgba(36,61,53,0.07)] flex items-end justify-center"
                      style={{ backgroundColor: item.tone }}
                    >
                      <div className="aspect-[4/5] w-full flex items-end justify-center">
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          loading="lazy"
                          style={{ objectPosition: item.objectPosition }}
                          className={
                            idx === 0
                              ? 'w-full h-full object-contain object-bottom pt-6 px-4'
                              : 'w-full h-full object-cover'
                          }
                        />
                      </div>
                    </div>
                  </div>

                  <EditorialReveal
                    delay={0.08}
                    className={`lg:col-span-7 space-y-4 ${reversed ? 'lg:order-1' : ''}`}
                  >
                    <span className="text-xs font-semibold tracking-[0.12em] text-[#A8B5A0] tabular-nums">
                      {item.index}
                    </span>
                    <h3 className="font-display text-2xl md:text-4xl font-normal text-[#243D35] leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-[15.5px] leading-[1.78] text-[#525752] max-w-xl">
                      {item.body}
                    </p>
                  </EditorialReveal>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section E — Consultation CTA */}
      <section className="bg-[#243D35] text-[#F5F1E9] px-5 sm:px-8 lg:px-10 py-16 md:py-20">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D8C8B4]">
              Personalised Consultation
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-normal leading-[1.14]">
              Schedule an evaluation with {DOCTOR_PROFILE.name}
            </h2>
            <p className="text-sm md:text-[15px] leading-relaxed text-[#E6EAE2]">
              Request an in-person consultation at Rishi Nagar, Ujjain or submit an online
              consultation request for initial guidance.
            </p>
          </div>

          <div className="flex flex-wrap gap-3.5 shrink-0">
            <Link
              to="/book-consultation"
              className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-[#F5F1E9] text-[#243D35] text-sm font-semibold hover:bg-[#FFFFFF] transition-colors min-h-[46px]"
            >
              Book Consultation
            </Link>
            <WhatsAppButton
              label="Connect Directly on WhatsApp"
              variant="hero"
            />
            <Link
              to="/our-centres"
              className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-[#F5F1E9]/60 text-[#F5F1E9] text-sm font-medium hover:bg-white/10 transition-colors min-h-[46px]"
            >
              View Clinic Location
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
