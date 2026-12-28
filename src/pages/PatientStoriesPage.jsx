import { Link } from 'react-router-dom';
import { Video, MessageSquareQuote, Route } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import PatientGallerySection from '../components/PatientGallerySection.jsx';
import MagneticButton from '../components/MagneticButton.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import { StaggerGroup, StaggerItem, EditorialReveal } from '../components/MotionPrimitives.jsx';
import { DEMO_STORIES } from '../data/clinicContent.js';

export default function PatientStoriesPage() {
  const videoSlots = DEMO_STORIES.filter((s) => s.type.includes('Video'));
  const otherSlots = DEMO_STORIES.filter((s) => !s.type.includes('Video'));

  return (
    <div>
      <PageHeader
        breadcrumb="Patient Stories & Gallery"
        kicker="COMMUNITY, AWARENESS & CLINICAL GALLERY"
        title="Patient Stories & Photo Gallery"
        subtitle="Explore anonymised dermatology progress records, vitiligo awareness press coverage, and educational imagery. Consented vitiligo patient stories are added strictly with written permission."
      />

      {/* Category-Based Automatic Patient & Clinical Photo Gallery */}
      <section className="bg-[#FFFFFF] border-b border-[#D4CFC5] px-5 sm:px-8 lg:px-10 py-14 md:py-20">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#525752]">
                Curated Photo Gallery
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-normal text-[#243D35]">
                Clinical progress, awareness &amp; education
              </h2>
            </div>
            <p className="text-xs text-[#525752] max-w-sm">
              Slides advance automatically every 1.5 seconds. Hover to pause, swipe on mobile, or
              tap any image to view full screen.
            </p>
          </div>

          <div className="bg-[#D8C8B4]/28 border border-[#D8C8B4] rounded-2xl px-5 py-4 text-sm text-[#292C29]">
            <strong className="text-[#243D35]">Clinical integrity &amp; privacy:</strong> Anonymised
            images shown below are labelled accurately by source context — general dermatology cases
            are never mislabelled as vitiligo outcomes. No patient names or identifying details are
            displayed.
          </div>

          <PatientGallerySection />
        </div>
      </section>

      {/* Consented Patient Story Slots */}
      <section className="bg-[#F5F1E9] px-5 sm:px-8 lg:px-10 py-14 md:py-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-2xl md:text-3xl font-normal text-[#243D35] mb-6">
            Patient Video Stories
          </h2>
          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
            {videoSlots.map((slot) => (
              <StaggerItem key={slot.id}>
                <article className="border border-[#D4CFC5] rounded-2xl overflow-hidden bg-[#FFFFFF] h-full transition-transform duration-300 hover:-translate-y-1">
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
                  <article className="border border-[#D4CFC5] rounded-2xl p-7 bg-[#FFFFFF] h-full transition-transform duration-300 hover:-translate-y-1">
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
              Have questions about starting your own care conversation with Dr. Prateek Tiwari?
            </p>
            <div className="flex flex-wrap gap-3 items-center">
              <MagneticButton strength={0.16}>
                <Link
                  to="/book-consultation"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#243D35] text-[#F5F1E9] text-sm font-semibold hover:bg-[#1B2F28] transition-colors min-h-[46px] whitespace-nowrap"
                >
                  Book Consultation
                </Link>
              </MagneticButton>
              <WhatsAppButton label="Connect on WhatsApp" variant="outline" className="rounded-full" />
            </div>
          </EditorialReveal>
        </div>
      </section>
    </div>
  );
}
