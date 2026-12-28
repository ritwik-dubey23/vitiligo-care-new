import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  MapPin,
  ShieldCheck,
  Clock,
  HeartHandshake,
  Stethoscope,
} from 'lucide-react';
import ClinicImage from '../components/ClinicImage.jsx';
import ClinicLocationSection from '../components/ClinicLocationSection.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import { EditorialReveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives.jsx';
import {
  heroDoctorImage,
  doctorProfileImage,
  clinicImages,
  CLINIC_INFO,
  CARE_APPROACH,
  WHY_CHOOSE_POINTS,
  TREATMENTS_DATA,
  DOCTOR_PROFILE,
} from '../data/clinicContent.js';

gsap.registerPlugin(ScrollTrigger);

const WHY_ICONS = [Stethoscope, ShieldCheck, HeartHandshake, Clock];

const HERO_HEADLINE_LINES = [
  'A More Informed Journey',
  'Towards Vitiligo Care',
];

export default function HomePage() {
  const pageRef = useRef(null);

  useLayoutEffect(() => {
    const rootEl = pageRef.current;
    if (!rootEl) return undefined;

    const mm = gsap.matchMedia(rootEl);

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Coordinated editorial hero entrance timeline (GSAP exclusively — no Framer Motion conflict)
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        delay: 0.14,
      });

      tl.fromTo(
        '.js-hero-kicker',
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.58 }
      )
        .fromTo(
          '.js-hero-line',
          { opacity: 0, yPercent: 108 },
          { opacity: 1, yPercent: 0, duration: 0.85, stagger: 0.1 },
          '-=0.35'
        )
        .fromTo(
          '.js-hero-copy',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.65 },
          '-=0.45'
        )
        .fromTo(
          '.js-hero-cta',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.55, stagger: 0.08 },
          '-=0.4'
        )
        .fromTo(
          '.js-hero-meta',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.52 },
          '-=0.32'
        )
        .fromTo(
          '.js-hero-portrait',
          { clipPath: 'inset(8% 0% 0% 0% round 16px)', opacity: 0.85 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 16px)',
            opacity: 1,
            duration: 1.05,
            ease: 'power4.out',
          },
          0.1
        )
        .fromTo(
          '.js-hero-portrait-img',
          { scale: 1.08 },
          { scale: 1, duration: 1.3, ease: 'power3.out' },
          0.1
        );

      // Clip-path scroll reveals for editorial portraits below the fold
      gsap.utils.toArray('.js-gsap-clip-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(6% 0% 0% 0% round 16px)', opacity: 0.78 },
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

    // Subtle desktop-only scroll parallax on hero portrait
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.to('.js-hero-parallax', {
        yPercent: 5,
        ease: 'none',
        scrollTrigger: {
          trigger: '.js-hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.55,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={pageRef} className="bg-[#FFFFFF]">
      {/* Hero Section — Doctor-Focused Editorial Composition (GSAP + ScrollTrigger exclusively) */}
      <section className="js-hero-section relative overflow-hidden bg-[#243D35] text-[#F5F1E9] border-b border-[#1B2F28] px-5 sm:px-8 lg:px-10 py-12 md:py-16 lg:py-20">
        {/* Subtle tonal gradient backdrop keeping typography rich and calm */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(168,181,160,0.18),transparent_58%)]"
        />

        <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Copy Column — Never covers doctor's face */}
          <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
            <p className="js-hero-kicker text-xs font-semibold uppercase tracking-[0.14em] text-[#D8C8B4]">
              {DOCTOR_PROFILE.name} · {DOCTOR_PROFILE.qualifications}
            </p>
            <h1 className="font-display text-[clamp(2.45rem,4.9vw,4.15rem)] leading-[1.07] tracking-[-0.015em] text-[#F5F1E9]">
              {HERO_HEADLINE_LINES.map((line) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <span className="js-hero-line block will-change-transform">{line}</span>
                </span>
              ))}
            </h1>
            <p className="js-hero-copy text-base md:text-[17px] leading-[1.72] text-[#E6EAE2] max-w-xl">
              Dedicated specialist dermatology in Ujjain, focused on honest vitiligo education,
              individual clinical evaluation, and calm long-term patient support — without rushed
              visits or exaggerated promises.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/book-consultation"
                className="js-hero-cta inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#F5F1E9] text-[#243D35] text-sm font-semibold hover:bg-[#FFFFFF] transition-colors min-h-[46px]"
              >
                Book Consultation
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <WhatsAppButton
                label="Connect Directly on WhatsApp"
                variant="hero"
                className="js-hero-cta"
              />
            </div>
            <p className="js-hero-meta text-xs text-[#E6EAE2]/90">
              Have a question? Connect with our clinic team directly on{' '}
              <a
                href={CLINIC_INFO.phoneHref}
                className="underline decoration-[#D8C8B4]/60 underline-offset-2 text-[#F5F1E9] hover:text-[#FFFFFF]"
              >
                {CLINIC_INFO.phoneDisplay}
              </a>
              .
            </p>
            <p className="js-hero-meta text-xs text-[#D8C8B4] flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#D8C8B4] shrink-0" aria-hidden="true" />
              <span>
                {CLINIC_INFO.addressLine1}, {CLINIC_INFO.city}, {CLINIC_INFO.state} 456010
              </span>
            </p>
          </div>

          {/* Real Doctor Hero Portrait — Sharp, Uncropped, Completely Unobstructed */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="js-hero-portrait vc-img-zoom relative w-full max-w-[400px] lg:max-w-[430px] rounded-2xl overflow-hidden border border-[#F5F1E9]/20 shadow-[0_24px_60px_rgba(10,20,16,0.42)] bg-[#1B2F28]">
              <div className="js-hero-parallax will-change-transform">
                <div className="js-hero-portrait-img will-change-transform aspect-[4/5] w-full">
                  <img
                    src={heroDoctorImage.src}
                    alt={heroDoctorImage.alt}
                    loading="eager"
                    style={{ objectPosition: heroDoctorImage.objectPosition }}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              {/* Subtle lower-edge scrim strictly below shoulders for crisp caption legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#162721]/90 via-[#162721]/45 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
                <div>
                  <p className="font-display text-xl text-[#F5F1E9] leading-tight">
                    {DOCTOR_PROFILE.name}
                  </p>
                  <p className="text-[11.5px] text-[#D8C8B4] mt-0.5">
                    Dermatologist · {DOCTOR_PROFILE.qualifications}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinic Introduction & Why Choose Us */}
      <section className="bg-[#FFFFFF] border-b border-[#D4CFC5] px-5 sm:px-8 lg:px-10 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-14">
            <EditorialReveal className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#525752] mb-2">
                Why Choose Vitiligo Care
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-normal text-[#243D35] leading-[1.14]">
                Respectful, evidence-informed dermatology without rushed visits.
              </h2>
            </EditorialReveal>
            <EditorialReveal delay={0.08} className="lg:col-span-7 text-[15px] leading-[1.75] text-[#525752] space-y-4">
              <p>
                Living with vitiligo often means sorting through myths, social pressure, and
                conflicting online remedies. Vitiligo Care provides a dedicated clinical space in
                Ujjain where every patient is listened to carefully, evaluated thoroughly, and given
                straightforward explanations.
              </p>
              <p>
                We never make guaranteed cure claims, publish invented reviews, or recommend
                treatments without an individual dermatologist assessment.
              </p>
            </EditorialReveal>
          </div>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_POINTS.map((point, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <StaggerItem
                  key={point.title}
                  className="bg-[#F5F1E9] border border-[#D4CFC5] rounded-xl p-6 flex flex-col gap-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#FFFFFF] border border-[#D4CFC5] flex items-center justify-center text-[#243D35]">
                    <Icon className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-semibold text-[#243D35]">{point.title}</h3>
                  <p className="text-sm leading-relaxed text-[#525752]">{point.body}</p>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Meet Dr. Prateek Tiwari — Editorial Introduction (Suit Portrait) */}
      <section className="bg-[#F5F1E9] border-b border-[#D4CFC5] px-5 sm:px-8 lg:px-10 py-16 md:py-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <div className="js-gsap-clip-reveal vc-img-zoom rounded-2xl overflow-hidden border border-[#D4CFC5] bg-[#FFFFFF] shadow-[0_14px_40px_rgba(36,61,53,0.06)]">
              <div className="aspect-[4/4] sm:aspect-[5/4] lg:aspect-[1/1] w-full flex items-end justify-center bg-[#FFFFFF] pt-6 px-4">
                <img
                  src={doctorProfileImage.src}
                  alt={doctorProfileImage.alt}
                  loading="lazy"
                  className="w-full h-full object-contain object-bottom"
                />
              </div>
              <div className="border-t border-[#EAE7DF] bg-[#F5F1E9] px-5 py-3 flex items-center justify-between text-xs text-[#525752]">
                <span className="font-medium text-[#243D35]">{DOCTOR_PROFILE.name}</span>
                <span className="tabular-nums">Reg. No. 13280</span>
              </div>
            </div>
          </div>

          <EditorialReveal delay={0.08} className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#525752]">
              Lead Dermatologist
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-[42px] font-normal text-[#243D35] leading-[1.12]">
              {DOCTOR_PROFILE.name}
            </h2>
            <p className="text-sm font-medium text-[#243D35]">
              {DOCTOR_PROFILE.qualifications} · {DOCTOR_PROFILE.designation}
            </p>
            <p className="text-[15.5px] leading-[1.78] text-[#525752] max-w-2xl">
              {DOCTOR_PROFILE.bio}
            </p>
            <p className="text-xs text-[#525752] border-t border-[#D4CFC5] pt-4 max-w-xl">
              {DOCTOR_PROFILE.registration}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-5">
              <Link
                to="/our-doctors"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#243D35] text-[#F5F1E9] text-sm font-medium hover:bg-[#1B2F28] transition-colors min-h-[46px]"
              >
                Explore Doctor Portfolio
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/about-us"
                className="editorial-underline text-sm font-semibold text-[#243D35]"
              >
                Our Care Philosophy
              </Link>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* Our Approach to Care */}
      <section className="bg-[#FFFFFF] border-b border-[#D4CFC5] px-5 sm:px-8 lg:px-10 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#525752] mb-2">
              Our Approach to Care
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-normal text-[#243D35]">
              Understand, Assess, Personalise, Monitor
            </h2>
          </div>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {CARE_APPROACH.map((stage) => (
              <StaggerItem key={stage.index} className="pt-5 border-t-2 border-[#A8B5A0]">
                <span className="text-xs font-semibold tracking-[0.08em] text-[#243D35] tabular-nums">
                  {stage.index}
                </span>
                <h3 className="font-display text-2xl font-normal text-[#243D35] mt-1.5">
                  {stage.title}
                </h3>
                <p className="text-sm leading-[1.65] text-[#525752] mt-2.5">{stage.description}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Treatment Overview */}
      <section className="bg-[#F5F1E9] border-b border-[#D4CFC5] px-5 sm:px-8 lg:px-10 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#525752] mb-2">
                Treatment Overview
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-normal text-[#243D35]">
                Clinical options tailored after personal evaluation
              </h2>
            </div>
            <Link
              to="/treatments"
              className="editorial-underline text-sm font-semibold text-[#243D35] shrink-0"
            >
              View All Treatments
            </Link>
          </div>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TREATMENTS_DATA.map((item) => (
              <StaggerItem key={item.id}>
                <Link
                  to={`/treatments#${item.id}`}
                  className="group block h-full border border-[#D4CFC5] rounded-xl overflow-hidden bg-[#FFFFFF] hover:border-[#243D35]/40 transition-colors"
                >
                  <ClinicImage
                    src={item.image}
                    alt={item.imageAlt}
                    aspectClassName="aspect-[16/9]"
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="p-6 md:p-7">
                    <span className="text-xs font-semibold tracking-[0.06em] text-[#525752] tabular-nums">
                      {item.index}
                    </span>
                    <h3 className="font-display text-2xl font-normal text-[#243D35] mt-1">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#525752] mt-2.5">{item.summary}</p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#243D35] mt-4">
                      Learn more
                      <ArrowRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Visit Our Ujjain Centre — Compact Interactive Google Maps Preview */}
      <section className="bg-[#FFFFFF] border-b border-[#D4CFC5] px-5 sm:px-8 lg:px-10 py-16 md:py-24">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#525752] mb-2">
                Visit the Clinic
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-normal text-[#243D35]">
                Find us in Rishi Nagar, Ujjain
              </h2>
            </div>
            <Link
              to="/our-centres"
              className="editorial-underline text-sm font-semibold text-[#243D35] shrink-0"
            >
              View Storefront &amp; Directions
            </Link>
          </div>

          <ClinicLocationSection variant="compact" />
        </div>
      </section>

      {/* Consultation CTA with Distinct Scrubs Portrait */}
      <section className="bg-[#243D35] text-[#F5F1E9] px-5 sm:px-8 lg:px-10 py-16 md:py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-3 flex justify-center lg:justify-start">
            <div className="js-gsap-clip-reveal vc-img-zoom w-44 sm:w-52 lg:w-full max-w-[240px] aspect-[4/5] rounded-2xl overflow-hidden border border-white/20 shadow-[0_18px_40px_rgba(0,0,0,0.28)]">
              <img
                src={clinicImages.doctorScrubs}
                alt="Dr. Prateek Tiwari in clinical scrubs ready for consultation"
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-9 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D8C8B4]">
                Start a Calm Conversation
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-normal leading-[1.14]">
                Ready to request a consultation in Ujjain or online?
              </h2>
              <p className="text-sm md:text-[15px] leading-relaxed text-[#E6EAE2]">
                Submit a preferred appointment slot in person or share an initial online
                consultation request. Our clinic team will contact you to confirm availability.
              </p>
            </div>

            <div className="flex flex-wrap gap-3.5 shrink-0">
              <Link
                to="/book-consultation"
                className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-[#F5F1E9] text-[#243D35] text-sm font-semibold hover:bg-[#FFFFFF] transition-colors min-h-[46px]"
              >
                Book Consultation
              </Link>
              <Link
                to="/online-consultation"
                className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-[#F5F1E9]/60 text-[#F5F1E9] text-sm font-medium hover:bg-white/10 transition-colors min-h-[46px]"
              >
                Online Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
