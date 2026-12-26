import { Link } from 'react-router-dom';
import { ArrowRight, UserRound, MapPin, ShieldCheck, Clock, HeartHandshake, Stethoscope } from 'lucide-react';
import ClinicImage from '../components/ClinicImage.jsx';
import { EditorialReveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives.jsx';
import {
  CLINIC_IMAGES,
  CLINIC_INFO,
  CARE_APPROACH,
  WHY_CHOOSE_POINTS,
  TREATMENTS_DATA,
  DOCTOR_PLACEHOLDERS,
} from '../data/clinicContent.js';

const WHY_ICONS = [Stethoscope, ShieldCheck, HeartHandshake, Clock];

export default function HomePage() {
  const leadDoctor = DOCTOR_PLACEHOLDERS[0];

  return (
    <div className="bg-[#FFFFFF]">
      {/* Hero Section */}
      <section className="bg-[#F5F1E9] border-b border-[#D4CFC5] px-5 sm:px-8 lg:px-10 py-14 md:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <EditorialReveal className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#243D35]">
              Dedicated Vitiligo Care · Ujjain, Madhya Pradesh
            </p>
            <h1 className="font-display text-[clamp(2.4rem,4.6vw,3.9rem)] leading-[1.08] tracking-[-0.015em] text-[#243D35]">
              A More Informed Journey Towards Vitiligo Care
            </h1>
            <p className="text-base md:text-[17px] leading-[1.7] text-[#525752] max-w-xl">
              Expert Guidance. Personalised Care. Continued Support. A calm, dermatologist-led
              clinic focused on honest education, individual skin evaluation, and long-term patient
              support.
            </p>
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/book-consultation"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#243D35] text-[#F5F1E9] text-sm font-medium hover:bg-[#1B2F28] transition-colors min-h-[46px]"
              >
                Book Consultation
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/understanding-vitiligo"
                className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-[#243D35] text-[#243D35] text-sm font-medium hover:bg-[#FFFFFF] transition-colors min-h-[46px]"
              >
                Understanding Vitiligo
              </Link>
            </div>
            <p className="text-xs text-[#525752] flex items-center gap-1.5 pt-1">
              <MapPin className="w-3.5 h-3.5 text-[#243D35] shrink-0" aria-hidden="true" />
              <span>
                First Centre: {CLINIC_INFO.city}, {CLINIC_INFO.state} · In-person &amp; online
                consultation requests
              </span>
            </p>
          </EditorialReveal>

          <EditorialReveal delay={0.1} className="lg:col-span-6">
            <ClinicImage
              src={CLINIC_IMAGES.heroConsultation}
              alt="Calm, sunlit Vitiligo Care dermatology consultation room in Ujjain"
              aspectClassName="aspect-[16/11]"
              containerClassName="rounded-xl border border-[#D4CFC5] shadow-[0_14px_40px_rgba(36,61,53,0.08)]"
              loading="eager"
            />
          </EditorialReveal>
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

      {/* Our Approach to Care */}
      <section className="bg-[#F5F1E9] border-b border-[#D4CFC5] px-5 sm:px-8 lg:px-10 py-16 md:py-24">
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
      <section className="bg-[#FFFFFF] border-b border-[#D4CFC5] px-5 sm:px-8 lg:px-10 py-16 md:py-24">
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

      {/* Doctor Introduction Placeholder */}
      <section className="bg-[#F5F1E9] border-b border-[#D4CFC5] px-5 sm:px-8 lg:px-10 py-16 md:py-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <EditorialReveal className="lg:col-span-5">
            <div className="bg-[#FFFFFF] border border-[#D4CFC5] rounded-xl p-10 flex flex-col items-center justify-center text-center min-h-[280px]">
              <div className="w-20 h-20 rounded-full bg-[#A8B5A0]/25 border border-[#243D35]/25 flex items-center justify-center text-[#243D35]">
                <UserRound className="w-9 h-9" strokeWidth={1.3} aria-hidden="true" />
              </div>
              <p className="text-sm font-medium text-[#243D35] mt-4">
                Verified Doctor Portrait Placeholder
              </p>
              <p className="text-xs text-[#525752] mt-1 max-w-xs">
                No fabricated profiles or credentials are displayed. Verified details will be added
                here prior to launch.
              </p>
            </div>
          </EditorialReveal>

          <EditorialReveal delay={0.08} className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#525752]">
              Clinical Team
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-normal text-[#243D35]">
              {leadDoctor.namePlaceholder}
            </h2>
            <p className="text-sm font-medium text-[#243D35]">{leadDoctor.rolePlaceholder}</p>
            <p className="text-[15px] leading-[1.7] text-[#525752] max-w-2xl">
              {leadDoctor.bioPlaceholder}
            </p>
            <p className="text-xs text-[#525752]">
              Qualifications: {leadDoctor.qualificationsPlaceholder} ·{' '}
              {leadDoctor.registrationPlaceholder}
            </p>
            <div className="pt-2">
              <Link
                to="/our-doctors"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#243D35] editorial-underline"
              >
                View Our Doctors Page
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="bg-[#243D35] text-[#F5F1E9] px-5 sm:px-8 lg:px-10 py-16 md:py-20">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D8C8B4]">
              Start a Calm Conversation
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-normal leading-[1.14]">
              Ready to request a consultation in Ujjain or online?
            </h2>
            <p className="text-sm md:text-[15px] leading-relaxed text-[#E6EAE2]">
              Submit a preferred appointment slot in person or share an initial online consultation
              request. Our clinic team will contact you to confirm availability.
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
      </section>
    </div>
  );
}
