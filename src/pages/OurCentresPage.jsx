import { Link } from 'react-router-dom';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import ClinicImage from '../components/ClinicImage.jsx';
import MagneticButton from '../components/MagneticButton.jsx';
import { EditorialReveal } from '../components/MotionPrimitives.jsx';
import { CLINIC_IMAGES, CLINIC_INFO } from '../data/clinicContent.js';

export default function OurCentresPage() {
  return (
    <div>
      <PageHeader
        breadcrumb="Our Centres"
        kicker="CLINIC LOCATIONS"
        title="Our first centre begins in Ujjain, Madhya Pradesh."
        subtitle="Address, telephone numbers, and exact clinic timings below are editable placeholders ready to be updated once facility details are finalised."
      />

      {/* Full-width Location Showcase */}
      <section className="bg-[#FFFFFF] border-b border-[#D4CFC5] px-5 sm:px-8 lg:px-10 py-14 md:py-20">
        <div className="max-w-7xl mx-auto space-y-12">
          <EditorialReveal>
            <ClinicImage
              src={CLINIC_IMAGES.ujjainReception}
              alt="Calm minimalist reception space for Vitiligo Care Ujjain"
              aspectClassName="aspect-[16/8]"
              containerClassName="rounded-2xl border border-[#D4CFC5]"
            />
          </EditorialReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <EditorialReveal className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#243D35]">
                  01 · Flagship Centre
                </p>
                <h2 className="font-display text-3xl md:text-4xl font-normal text-[#243D35] mt-1">
                  Vitiligo Care — Ujjain
                </h2>
              </div>

              <div className="space-y-4 border-t border-[#D4CFC5] pt-5 text-sm text-[#525752]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#243D35] shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div>
                    <p className="font-semibold text-[#243D35]">Address (Editable Placeholder)</p>
                    <p className="mt-0.5">{CLINIC_INFO.addressPlaceholder}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#243D35] shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div>
                    <p className="font-semibold text-[#243D35]">Contact Numbers (Placeholder)</p>
                    <p className="mt-0.5">Phone: {CLINIC_INFO.phonePlaceholder}</p>
                    <p className="mt-0.5">WhatsApp: {CLINIC_INFO.whatsappPlaceholder}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#243D35] shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div>
                    <p className="font-semibold text-[#243D35]">Email (Placeholder)</p>
                    <p className="mt-0.5">{CLINIC_INFO.emailPlaceholder}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#243D35] shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div>
                    <p className="font-semibold text-[#243D35]">
                      Working Hours (Editable Placeholder)
                    </p>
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

              <div className="pt-2 flex flex-wrap gap-4 items-center">
                <MagneticButton strength={0.18}>
                  <Link
                    to="/book-consultation"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#243D35] text-[#F5F1E9] text-sm font-semibold hover:bg-[#1B2F28] transition-colors min-h-[46px]"
                  >
                    Request In-Person Visit
                  </Link>
                </MagneticButton>
                <Link
                  to="/online-consultation"
                  className="editorial-underline text-sm font-semibold text-[#243D35]"
                >
                  Online Consultation
                </Link>
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.12} className="lg:col-span-6">
              <div className="border border-dashed border-[#A8B5A0] rounded-2xl bg-[#F5F1E9] p-10 min-h-[280px] flex flex-col items-center justify-center text-center">
                <MapPin className="w-8 h-8 text-[#243D35] mb-3" strokeWidth={1.4} />
                <h3 className="font-display text-xl font-normal text-[#243D35]">
                  Google Maps Integration Placeholder
                </h3>
                <p className="text-xs leading-relaxed text-[#525752] mt-2 max-w-md">
                  Embed the verified clinic coordinates or Google Maps iframe here once the street
                  address in Ujjain, Madhya Pradesh is finalised.
                </p>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* Future Expansion */}
      <section className="bg-[#F5F1E9] px-5 sm:px-8 lg:px-10 py-16 md:py-20">
        <EditorialReveal className="max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#243D35] mb-2">
              02 · Looking Ahead
            </p>
            <h2 className="font-display text-3xl font-normal text-[#243D35]">
              Future Centre Expansion
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#525752] mt-4">
              Beginning with our dedicated centre in Ujjain allows us to maintain calm, unhurried
              clinical standards. Additional centres across Madhya Pradesh and neighbouring regions
              may be introduced in the future — any new location will be announced here only once
              formally established.
            </p>
          </div>
        </EditorialReveal>
      </section>
    </div>
  );
}
