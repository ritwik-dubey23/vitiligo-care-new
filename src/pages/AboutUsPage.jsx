import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import ClinicImage from '../components/ClinicImage.jsx';
import MagneticButton from '../components/MagneticButton.jsx';
import { BrandEmblem } from '../components/BrandLogo.jsx';
import { EditorialReveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives.jsx';
import { CLINIC_IMAGES, CARE_APPROACH, clinicImages, DOCTOR_PROFILE } from '../data/clinicContent.js';

export default function AboutUsPage() {
  return (
    <div>
      <PageHeader
        breadcrumb="About Us"
        kicker="ABOUT VITILIGO CARE"
        title="Compassionate, patient-first vitiligo awareness and care."
        subtitle="Dedicated Vitiligo Care | Expert Guidance. Personalised Care. Continued Support. Founded with a commitment to respectful dermatology in Ujjain, Madhya Pradesh."
      />

      {/* Editorial Narrative & Overlapping Image Composition */}
      <section className="bg-[#FFFFFF] border-b border-[#D4CFC5] px-5 sm:px-8 lg:px-10 py-16 md:py-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <EditorialReveal className="lg:col-span-6 space-y-5 text-[15px] leading-[1.7] text-[#525752]">
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#243D35]">
              01 · Origin &amp; Purpose
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-normal text-[#243D35] leading-[1.12]">
              Why Vitiligo Care Exists
            </h2>
            <p>
              Vitiligo affects far more than skin pigment. Patients and families frequently
              encounter social myths, conflicting online advice, and rushed consultations that leave
              essential questions unanswered.
            </p>
            <p>
              Vitiligo Care was built to offer a quieter, more dependable alternative: a dedicated
              clinic environment where patients are educated clearly about the condition, assessed
              individually by a qualified dermatologist, and supported consistently over time.
            </p>
            <p>
              We deliberately avoid unverified remedies, guaranteed cure promises, and fabricated
              testimonials. Every clinical discussion is grounded in personal assessment and honest
              expectations.
            </p>
          </EditorialReveal>

          <div className="lg:col-span-6 relative">
            <EditorialReveal delay={0.12}>
              <ClinicImage
                src={CLINIC_IMAGES.skinCareStillLife}
                alt="Minimalist soothing clinical skincare preparation on warm sandstone"
                aspectClassName="aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]"
                containerClassName="rounded-xl border border-[#D4CFC5]"
              />
            </EditorialReveal>
            <EditorialReveal
              delay={0.22}
              className="hidden sm:flex items-center gap-3.5 bg-[#F5F1E9] border border-[#D4CFC5] rounded-xl p-4 shadow-[0_12px_32px_rgba(36,61,53,0.08)] absolute -bottom-6 -left-6 max-w-[260px]"
            >
              <BrandEmblem size={36} variant="dark" />
              <p className="text-xs leading-snug text-[#243D35] font-medium">
                Patient awareness first. Unhurried specialist care.
              </p>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* Editorial Pull Quote */}
      <section className="bg-[#F5F1E9] border-b border-[#D4CFC5] px-5 sm:px-8 lg:px-10 py-16 md:py-24">
        <EditorialReveal className="max-w-4xl mx-auto text-center">
          <div className="w-12 h-[1px] bg-[#D8C8B4] mx-auto mb-8" aria-hidden="true" />
          <blockquote className="font-display text-[clamp(1.65rem,3.2vw,2.5rem)] leading-[1.3] text-[#243D35] font-normal">
            “An informed patient is a more confident patient. Clarity, patience, and honest clinical
            dialogue form the foundation of everything we do.”
          </blockquote>
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#525752] mt-6">
            Vitiligo Care Philosophy · Ujjain
          </p>
          <div className="w-12 h-[1px] bg-[#D8C8B4] mx-auto mt-8" aria-hidden="true" />
        </EditorialReveal>
      </section>

      {/* Meet the Lead Specialist */}
      <section className="bg-[#FFFFFF] border-b border-[#D4CFC5] px-5 sm:px-8 lg:px-10 py-16 md:py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <EditorialReveal className="lg:col-span-4">
            <div className="vc-img-zoom rounded-2xl overflow-hidden border border-[#D4CFC5] bg-[#F2F2F2] aspect-[4/5] max-w-[340px] mx-auto lg:mx-0 flex items-end justify-center pt-5 px-4 shadow-[0_12px_32px_rgba(36,61,53,0.06)]">
              <img
                src={clinicImages.doctorWhiteCoat}
                alt="Dr. Prateek Tiwari wearing white medical coat"
                loading="lazy"
                className="w-full h-full object-contain object-bottom"
              />
            </div>
          </EditorialReveal>
          <EditorialReveal delay={0.08} className="lg:col-span-8 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#525752]">
              Led by a Dedicated Specialist
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-normal text-[#243D35]">
              {DOCTOR_PROFILE.name}
            </h2>
            <p className="text-sm font-medium text-[#243D35]">
              {DOCTOR_PROFILE.qualifications} · {DOCTOR_PROFILE.designation}
            </p>
            <p className="text-[15px] leading-[1.75] text-[#525752] max-w-2xl">
              {DOCTOR_PROFILE.intro}
            </p>
            <div className="pt-2">
              <Link
                to="/our-doctors"
                className="editorial-underline text-sm font-semibold text-[#243D35]"
              >
                Explore Full Doctor Portfolio &amp; Gallery
              </Link>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* Asymmetric Vision & Mission Spread */}
      <section className="bg-[#FFFFFF] border-b border-[#D4CFC5] px-5 sm:px-8 lg:px-10 py-16 md:py-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          <EditorialReveal className="md:col-span-7 bg-[#243D35] text-[#F5F1E9] rounded-2xl p-8 md:p-12 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#D8C8B4] mb-3">
                02 · Vision
              </p>
              <h3 className="font-display text-3xl md:text-4xl font-normal leading-[1.12]">
                Informed, stigma-free dermatology care.
              </h3>
            </div>
            <p className="text-[15px] leading-[1.7] text-[#E6EAE2] mt-8 max-w-xl">
              To make clear, respectful, and evidence-informed vitiligo education and specialist
              access steadily available — starting in Ujjain and growing thoughtfully to serve more
              communities in Madhya Pradesh and beyond.
            </p>
          </EditorialReveal>

          <EditorialReveal
            delay={0.1}
            className="md:col-span-5 bg-[#D8C8B4]/45 border border-[#D8C8B4] rounded-2xl p-8 md:p-10 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#243D35] mb-3">
                03 · Mission
              </p>
              <h3 className="font-display text-2xl md:text-3xl font-normal text-[#243D35] leading-[1.18]">
                Personalised assessment &amp; continued support.
              </h3>
            </div>
            <p className="text-[14.5px] leading-[1.7] text-[#292C29] mt-6">
              To listen attentively, evaluate each individual without rushing, explain medical and
              phototherapy options honestly, and stand beside patients and families throughout their
              care journey.
            </p>
          </EditorialReveal>
        </div>
      </section>

      {/* Philosophy Index */}
      <section className="bg-[#F5F1E9] px-5 sm:px-8 lg:px-10 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#243D35] mb-2">
              04 · Our Care Sequence
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-normal text-[#243D35]">
              Guided by four core principles
            </h2>
          </div>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {CARE_APPROACH.map((item) => (
              <StaggerItem key={item.index} className="pt-5 border-t border-[#A8B5A0]">
                <span className="text-xs font-semibold tracking-[0.06em] text-[#243D35] tabular-nums">
                  {item.index}
                </span>
                <h3 className="font-display text-2xl font-normal text-[#243D35] mt-1.5">
                  {item.title}
                </h3>
                <p className="text-sm leading-[1.65] text-[#525752] mt-2.5">{item.description}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <div className="mt-14 pt-8 border-t border-[#D4CFC5] flex flex-wrap gap-5 items-center justify-between">
            <p className="text-sm text-[#525752] max-w-xl">
              Have questions about how Vitiligo Care works or want to request a consultation?
            </p>
            <MagneticButton strength={0.18}>
              <Link
                to="/book-consultation"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#243D35] text-[#F5F1E9] text-sm font-semibold hover:bg-[#1B2F28] transition-colors min-h-[46px]"
              >
                Book Consultation
              </Link>
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
