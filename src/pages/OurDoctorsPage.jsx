import { Link } from 'react-router-dom';
import { UserRound } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import MagneticButton from '../components/MagneticButton.jsx';
import { BrandEmblem } from '../components/BrandLogo.jsx';
import { EditorialReveal } from '../components/MotionPrimitives.jsx';
import { DOCTOR_PLACEHOLDERS } from '../data/clinicContent.js';

export default function OurDoctorsPage() {
  return (
    <div>
      <PageHeader
        breadcrumb="Our Doctors"
        kicker="CLINICAL TEAM"
        title="Qualified specialists dedicated to vitiligo care."
        subtitle="Profile layouts below are structured editable placeholders awaiting verified doctor details, qualifications, and state medical council registration numbers."
      />

      <section className="bg-[#FFFFFF] px-5 sm:px-8 lg:px-10 py-14 md:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#D8C8B4]/30 border border-[#D8C8B4] rounded-2xl px-5 py-4 mb-12 text-sm text-[#292C29]">
            <strong className="text-[#243D35]">Transparency note:</strong> No fabricated names,
            qualifications, awards, or registration numbers are published here. Replace the
            editable placeholder fields in{' '}
            <code className="text-xs font-medium bg-[#FFFFFF]/70 px-1.5 py-0.5 rounded">
              src/data/clinicContent.js
            </code>{' '}
            with verified practitioner credentials before going live.
          </div>

          <div className="space-y-12">
            {DOCTOR_PLACEHOLDERS.map((doc, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <EditorialReveal
                  key={doc.id}
                  className="border border-[#D4CFC5] rounded-2xl overflow-hidden bg-[#FFFFFF] grid grid-cols-1 lg:grid-cols-12"
                >
                  {/* Editorial portrait frame */}
                  <div
                    className={`lg:col-span-5 bg-[#A8B5A0]/25 flex flex-col items-center justify-center p-10 min-h-[300px] border-b lg:border-b-0 ${
                      reversed
                        ? 'lg:order-2 lg:border-l border-[#D4CFC5]'
                        : 'lg:border-r border-[#D4CFC5]'
                    }`}
                  >
                    <div className="relative flex flex-col items-center text-center">
                      <BrandEmblem size={48} variant="dark" className="opacity-35 mb-4" />
                      <div className="w-20 h-20 rounded-full border border-[#243D35]/40 bg-[#FFFFFF] flex items-center justify-center text-[#243D35]">
                        <UserRound className="w-9 h-9" strokeWidth={1.3} aria-hidden="true" />
                      </div>
                      <p className="text-xs font-medium text-[#292C29] mt-4">
                        Verified Doctor Portrait Placeholder
                      </p>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#243D35] mt-1 tabular-nums">
                        Slot {String(idx + 1).padStart(2, '0')}
                      </p>
                    </div>
                  </div>

                  {/* Credential Ledger */}
                  <div
                    className={`lg:col-span-7 p-7 md:p-10 flex flex-col justify-between ${
                      reversed ? 'lg:order-1' : ''
                    }`}
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#525752]">
                        {doc.rolePlaceholder}
                      </p>
                      <h2 className="font-display text-2xl md:text-3xl font-normal text-[#243D35] mt-1.5">
                        {doc.namePlaceholder}
                      </h2>

                      <dl className="mt-6 divide-y divide-[#D4CFC5] border-t border-b border-[#D4CFC5] text-sm">
                        <div className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                          <dt className="text-[#525752]">Qualifications</dt>
                          <dd className="font-medium text-[#292C29] sm:text-right">
                            {doc.qualificationsPlaceholder}
                          </dd>
                        </div>
                        <div className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                          <dt className="text-[#525752]">Registration</dt>
                          <dd className="font-medium text-[#292C29] sm:text-right">
                            {doc.registrationPlaceholder}
                          </dd>
                        </div>
                        <div className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                          <dt className="text-[#525752]">Experience</dt>
                          <dd className="font-medium text-[#292C29] sm:text-right">
                            {doc.experiencePlaceholder}
                          </dd>
                        </div>
                        <div className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                          <dt className="text-[#525752]">Languages</dt>
                          <dd className="font-medium text-[#292C29] sm:text-right">
                            {doc.languagesPlaceholder}
                          </dd>
                        </div>
                      </dl>

                      <p className="text-sm leading-[1.65] text-[#525752] mt-5">
                        <span className="font-semibold text-[#243D35]">Clinical Focus: </span>
                        {doc.specialisation}
                      </p>
                      <p className="text-xs leading-relaxed text-[#525752] mt-2.5">
                        {doc.bioPlaceholder}
                      </p>
                    </div>

                    <div className="mt-7">
                      <MagneticButton strength={0.18}>
                        <Link
                          to="/book-consultation"
                          className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#243D35] text-[#F5F1E9] text-sm font-semibold hover:bg-[#1B2F28] transition-colors min-h-[44px]"
                        >
                          Request Consultation
                        </Link>
                      </MagneticButton>
                    </div>
                  </div>
                </EditorialReveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
