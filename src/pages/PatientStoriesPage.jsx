import { Link } from 'react-router-dom';
import { Video, MessageSquareQuote, Route } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import MagneticButton from '../components/MagneticButton.jsx';
import { StaggerGroup, StaggerItem, EditorialReveal } from '../components/MotionPrimitives.jsx';
import { DEMO_STORIES } from '../data/clinicContent.js';

export default function PatientStoriesPage() {
  const videoSlots = DEMO_STORIES.filter((s) => s.type.includes('Video'));
  const otherSlots = DEMO_STORIES.filter((s) => !s.type.includes('Video'));

  return (
    <div>
      <PageHeader
        breadcrumb="Patient Stories & Experiences"
        kicker="COMMUNITY & AWARENESS"
        title="Patient Stories & Experiences"
        subtitle="We strictly publish only genuine, consented patient stories. The layouts below are clearly labelled demo placeholders reserved for verified submissions."
      />

      <section className="bg-[#FFFFFF] px-5 sm:px-8 lg:px-10 py-14 md:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#D8C8B4]/30 border border-[#D8C8B4] rounded-2xl px-5 py-4 mb-12 text-sm text-[#292C29]">
            <strong className="text-[#243D35]">Integrity commitment:</strong> Vitiligo Care never
            fabricates patient reviews, before-and-after photos, or treatment outcomes. Real video
            and written experiences will appear here only with explicit written patient consent.
          </div>

          <h2 className="font-display text-2xl md:text-3xl font-normal text-[#243D35] mb-6">
            Patient Video Stories
          </h2>
          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {videoSlots.map((slot) => (
              <StaggerItem key={slot.id}>
                <article className="border border-[#D4CFC5] rounded-2xl overflow-hidden bg-[#F5F1E9] h-full transition-transform duration-300 hover:-translate-y-1">
                  <div className="aspect-video bg-[#A8B5A0]/25 border-b border-[#D4CFC5] flex flex-col items-center justify-center px-6 text-center">
                    <Video className="w-8 h-8 text-[#243D35]" strokeWidth={1.4} aria-hidden="true" />
                    <p className="text-xs font-medium text-[#243D35] mt-2">
                      Video Placeholder — Pending Consented Story
                    </p>
                  </div>
                  <div className="p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#525752]">
                      {slot.tag}
                    </p>
                    <h3 className="font-display text-xl font-normal text-[#243D35] mt-1.5">
                      {slot.title}
                    </h3>
                    <p className="text-sm leading-[1.65] text-[#525752] mt-2">{slot.summary}</p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <h2 className="font-display text-2xl md:text-3xl font-normal text-[#243D35] mb-6">
            Written Reviews &amp; Treatment Journeys
          </h2>
          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {otherSlots.map((slot, idx) => {
              const Icon = idx === 0 ? MessageSquareQuote : Route;
              return (
                <StaggerItem key={slot.id}>
                  <article className="border border-[#D4CFC5] rounded-2xl p-7 bg-[#F5F1E9] h-full transition-transform duration-300 hover:-translate-y-1">
                    <Icon className="w-6 h-6 text-[#243D35] mb-3" strokeWidth={1.4} aria-hidden="true" />
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#525752]">
                      {slot.tag}
                    </p>
                    <h3 className="font-display text-xl font-normal text-[#243D35] mt-1.5">
                      {slot.title}
                    </h3>
                    <p className="text-sm leading-[1.65] text-[#525752] mt-2">{slot.summary}</p>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGroup>

          <EditorialReveal className="mt-14 pt-8 border-t border-[#D4CFC5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#525752] max-w-xl">
              Have questions about starting your own care conversation with a dermatologist?
            </p>
            <MagneticButton strength={0.18}>
              <Link
                to="/book-consultation"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#243D35] text-[#F5F1E9] text-sm font-semibold hover:bg-[#1B2F28] transition-colors min-h-[46px] whitespace-nowrap"
              >
                Book Consultation
              </Link>
            </MagneticButton>
          </EditorialReveal>
        </div>
      </section>
    </div>
  );
}
