import { useRef, useState } from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import ClinicImage from '../components/ClinicImage.jsx';
import ClinicLocationSection from '../components/ClinicLocationSection.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import { EditorialReveal } from '../components/MotionPrimitives.jsx';
import { clinicImages, CLINIC_INFO } from '../data/clinicContent.js';
import { submitContactEnquiry, extractApiError } from '../services/api.js';

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  city: '',
  email: '',
  subject: 'General Enquiry',
  message: '',
};

export default function ContactUsPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const submittingRef = useRef(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successData, setSuccessData] = useState(null);

  function updateField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  function validateForm() {
    const errors = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    const digits = form.phone
      .replace(/[\s\-+()]/g, '')
      .replace(/^91(\d{10})$/, '$1')
      .replace(/^0(\d{10})$/, '$1');
    if (!/^[6-9]\d{9}$/.test(digits)) {
      errors.phone = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (form.city.trim().length < 2) {
      errors.city = 'Please enter your city.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      errors.email = 'If provided, please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      errors.message = 'Please write at least 10 characters in your message.';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (submitting || submittingRef.current) return;
    setErrorMsg('');
    if (!validateForm()) {
      setErrorMsg('Please review the highlighted fields and try again.');
      return;
    }

    submittingRef.current = true;
    setSuccessData(null);
    setSubmitting(true);

    try {
      const response = await submitContactEnquiry(form);
      setSuccessData(response);
      setForm({ ...INITIAL_FORM });
    } catch (err) {
      const parsed = extractApiError(
        err,
        'Unable to send your enquiry right now. Please try again.'
      );
      setErrorMsg(parsed.message);
      if (parsed.errors) setFieldErrors(parsed.errors);
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }

  return (
    <div>
      <PageHeader
        breadcrumb="Contact Us"
        kicker="GET IN TOUCH"
        title="Contact Vitiligo Care"
        subtitle="Send a general enquiry using the form below or visit us at B-23, Rishi Nagar Main Shopping Complex, Ujjain, Madhya Pradesh 456010."
      />

      <section className="bg-[#FFFFFF] px-5 sm:px-8 lg:px-10 py-14 md:py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Information & Interactive Map */}
          <EditorialReveal className="lg:col-span-5 space-y-6">
            <ClinicImage
              src={clinicImages.exterior}
              alt="Exterior photograph of Dr. Prateek Tiwari's clinic in Rishi Nagar, Ujjain"
              aspectClassName="aspect-[16/10]"
              containerClassName="rounded-2xl border border-[#D4CFC5]"
            />

            <h2 className="font-display text-2xl font-normal text-[#243D35] pt-2">
              Clinic Information
            </h2>

            <div className="space-y-5 text-sm text-[#525752]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#243D35] shrink-0 mt-0.5" strokeWidth={1.6} />
                <div>
                  <p className="font-semibold text-[#243D35]">Ujjain Centre Address</p>
                  <p className="mt-0.5 leading-relaxed">
                    {CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressLine2},{' '}
                    {CLINIC_INFO.addressCityLine}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#243D35] shrink-0 mt-0.5" strokeWidth={1.6} />
                <div className="space-y-2">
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
                    label="Connect Directly on WhatsApp"
                    variant="primary"
                    className="px-4 py-2 min-h-[40px] text-xs"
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
                  <p className="font-semibold text-[#243D35]">Clinic Timings</p>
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
          </EditorialReveal>

          {/* Enquiry Form */}
          <EditorialReveal
            delay={0.1}
            className="lg:col-span-7 bg-[#F5F1E9] border border-[#D4CFC5] rounded-2xl p-6 md:p-9"
          >
            <h2 className="font-display text-2xl font-normal text-[#243D35] mb-2">
              Send an Enquiry
            </h2>
            <p className="text-sm text-[#525752] mb-6">
              For urgent medical concerns, please visit a qualified doctor in person rather than
              waiting for a clinic callback.
            </p>

            {successData && (
              <div
                role="status"
                className="mb-6 bg-[#A8B5A0]/30 border border-[#A8B5A0] rounded-xl p-5 text-sm text-[#243D35] flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Enquiry Submitted</p>
                  <p className="mt-1 text-[#292C29] leading-relaxed">{successData.message}</p>
                  <p className="text-xs mt-1.5 tabular-nums">
                    Reference Code:{' '}
                    <strong className="font-semibold select-all">
                      {successData.data.referenceCode}
                    </strong>
                  </p>
                </div>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="mb-6 bg-[#FFF4F2] border border-[#E5B8B2] rounded-xl p-4 text-sm text-[#7A2018] flex items-start gap-2.5"
              >
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="cnt-name"
                    className="block text-sm font-medium text-[#243D35] mb-1.5"
                  >
                    Name *
                  </label>
                  <input
                    id="cnt-name"
                    type="text"
                    required
                    aria-invalid={Boolean(fieldErrors.fullName)}
                    aria-describedby={fieldErrors.fullName ? 'cnt-name-err' : undefined}
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#C9C2B6] bg-[#FFFFFF] text-sm text-[#292C29] focus:border-[#243D35] focus:outline-none"
                  />
                  {fieldErrors.fullName && (
                    <p id="cnt-name-err" className="text-xs text-[#9B2219] mt-1">
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="cnt-phone"
                    className="block text-sm font-medium text-[#243D35] mb-1.5"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="cnt-phone"
                    type="tel"
                    inputMode="numeric"
                    required
                    aria-invalid={Boolean(fieldErrors.phone)}
                    aria-describedby={fieldErrors.phone ? 'cnt-phone-err' : undefined}
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="10-digit Indian mobile"
                    className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#C9C2B6] bg-[#FFFFFF] text-sm text-[#292C29] focus:border-[#243D35] focus:outline-none"
                  />
                  {fieldErrors.phone && (
                    <p id="cnt-phone-err" className="text-xs text-[#9B2219] mt-1">
                      {fieldErrors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="cnt-city"
                    className="block text-sm font-medium text-[#243D35] mb-1.5"
                  >
                    City *
                  </label>
                  <input
                    id="cnt-city"
                    type="text"
                    required
                    aria-invalid={Boolean(fieldErrors.city)}
                    aria-describedby={fieldErrors.city ? 'cnt-city-err' : undefined}
                    value={form.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    placeholder="e.g., Ujjain"
                    className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#C9C2B6] bg-[#FFFFFF] text-sm text-[#292C29] focus:border-[#243D35] focus:outline-none"
                  />
                  {fieldErrors.city && (
                    <p id="cnt-city-err" className="text-xs text-[#9B2219] mt-1">
                      {fieldErrors.city}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="cnt-email"
                    className="block text-sm font-medium text-[#243D35] mb-1.5"
                  >
                    Email (Optional)
                  </label>
                  <input
                    id="cnt-email"
                    type="email"
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? 'cnt-email-err' : undefined}
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="you@example.com"
                    className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#C9C2B6] bg-[#FFFFFF] text-sm text-[#292C29] focus:border-[#243D35] focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p id="cnt-email-err" className="text-xs text-[#9B2219] mt-1">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="cnt-subject"
                  className="block text-sm font-medium text-[#243D35] mb-1.5"
                >
                  Subject
                </label>
                <select
                  id="cnt-subject"
                  value={form.subject}
                  onChange={(e) => updateField('subject', e.target.value)}
                  className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#C9C2B6] bg-[#FFFFFF] text-sm text-[#292C29] focus:border-[#243D35] focus:outline-none"
                >
                  <option value="General Enquiry">General Enquiry</option>
                  <option value="Consultation Timing">Consultation Timing</option>
                  <option value="Treatment Information">Treatment Information</option>
                  <option value="Online Consultation Question">
                    Online Consultation Question
                  </option>
                  <option value="Feedback">Feedback</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="cnt-message"
                  className="block text-sm font-medium text-[#243D35] mb-1.5"
                >
                  Message *
                </label>
                <textarea
                  id="cnt-message"
                  rows={4}
                  required
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? 'cnt-message-err' : undefined}
                  value={form.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  placeholder="Write your question or enquiry here (minimum 10 characters)..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#C9C2B6] bg-[#FFFFFF] text-sm text-[#292C29] focus:border-[#243D35] focus:outline-none resize-y"
                />
                {fieldErrors.message && (
                  <p id="cnt-message-err" className="text-xs text-[#9B2219] mt-1">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#243D35] text-[#F5F1E9] text-sm font-semibold hover:bg-[#1B2F28] transition-colors disabled:opacity-60 min-h-[48px] cursor-pointer"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                {submitting ? 'Sending Enquiry...' : 'Submit Enquiry'}
              </button>
            </form>
          </EditorialReveal>
        </div>
      </section>

      {/* Full Interactive Google Maps Location Section */}
      <section className="bg-[#F5F1E9] border-t border-[#D4CFC5] px-5 sm:px-8 lg:px-10 py-14 md:py-20">
        <div className="max-w-7xl mx-auto">
          <ClinicLocationSection variant="contact" />
        </div>
      </section>
    </div>
  );
}
