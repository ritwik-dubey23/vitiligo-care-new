import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { AlertCircle, Search, ArrowRight, ArrowLeft, Loader2, Home, PhoneCall, RotateCcw } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import { EDITORIAL_EASE } from '../components/MotionPrimitives.jsx';
import { TIME_SLOTS, CLINIC_INFO } from '../data/clinicContent.js';
import {
  submitAppointmentRequest,
  lookupAppointmentRequest,
  extractApiError,
} from '../services/api.js';

function getTodayIso() {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offsetMs).toISOString().split('T')[0];
}

const STEPS = [
  { id: 1, title: 'Patient Details' },
  { id: 2, title: 'Date & Slot' },
  { id: 3, title: 'Review & Submit' },
];

const INITIAL_FORM = {
  fullName: '',
  mobile: '',
  age: '',
  city: 'Ujjain',
  preferredDate: '',
  preferredTimeSlot: TIME_SLOTS[0],
  patientType: 'new',
  concern: '',
};

export default function BookConsultationPage() {
  const prefersReduced = useReducedMotion();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const submittingRef = useRef(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successData, setSuccessData] = useState(null);
  const [submittedSnapshot, setSubmittedSnapshot] = useState(null);

  // Private Lookup state
  const [lookupCode, setLookupCode] = useState('');
  const [lookupMobile, setLookupMobile] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState('');
  const [lookupResult, setLookupResult] = useState(null);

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

  function validateStep(currentStep) {
    const errors = {};
    if (currentStep === 1) {
      if (form.fullName.trim().length < 2) {
        errors.fullName = 'Please enter your full name.';
      }
      const digits = form.mobile
        .replace(/[\s\-+()]/g, '')
        .replace(/^91(\d{10})$/, '$1')
        .replace(/^0(\d{10})$/, '$1');
      if (!/^[6-9]\d{9}$/.test(digits)) {
        errors.mobile = 'Please enter a valid 10-digit Indian mobile number.';
      }
      const ageNum = Number(form.age);
      if (!Number.isInteger(ageNum) || ageNum < 1 || ageNum > 120) {
        errors.age = 'Please enter a valid age between 1 and 120.';
      }
      if (form.city.trim().length < 2) {
        errors.city = 'Please enter your city.';
      }
    }
    if (currentStep === 2) {
      if (!form.preferredDate || form.preferredDate < getTodayIso()) {
        errors.preferredDate = 'Please select today or a future date.';
      }
      if (!TIME_SLOTS.includes(form.preferredTimeSlot)) {
        errors.preferredTimeSlot = 'Please pick a preferred slot.';
      }
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  function handleNext() {
    setErrorMsg('');
    if (validateStep(step)) {
      setStep((s) => Math.min(3, s + 1));
    }
  }

  function handleBack() {
    setErrorMsg('');
    setStep((s) => Math.max(1, s - 1));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (submitting || submittingRef.current) return;
    setErrorMsg('');
    if (!validateStep(1)) {
      setStep(1);
      return;
    }
    if (!validateStep(2)) {
      setStep(2);
      return;
    }

    submittingRef.current = true;
    setSuccessData(null);
    setSubmitting(true);

    try {
      const response = await submitAppointmentRequest({
        ...form,
        age: Number(form.age),
      });
      if (!response?.success || !response?.data?.referenceCode) {
        throw new Error(response?.message || 'Booking confirmation could not be verified.');
      }
      setSubmittedSnapshot({
        fullName: response.data.fullName || form.fullName,
        preferredDate: response.data.preferredDate || form.preferredDate,
        preferredTimeSlot: response.data.preferredTimeSlot || form.preferredTimeSlot,
        mobile: form.mobile,
        referenceCode: response.data.referenceCode,
      });
      setSuccessData(response);
      setForm({ ...INITIAL_FORM });
      setStep(1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      const parsed = extractApiError(
        err,
        'Could not submit your consultation request. Please check your details and try again.'
      );
      setErrorMsg(parsed.message);
      if (parsed.errors) {
        setFieldErrors(parsed.errors);
        if (parsed.errors.fullName || parsed.errors.mobile || parsed.errors.age || parsed.errors.city) {
          setStep(1);
        } else if (parsed.errors.preferredDate || parsed.errors.preferredTimeSlot) {
          setStep(2);
        }
      }
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }

  async function handleLookup(e) {
    e.preventDefault();
    setLookupError('');
    setLookupResult(null);
    setLookupLoading(true);
    try {
      const res = await lookupAppointmentRequest({
        referenceCode: lookupCode.trim(),
        mobile: lookupMobile.trim(),
      });
      setLookupResult(res.data);
    } catch (err) {
      const parsed = extractApiError(err, 'No matching appointment request found.');
      setLookupError(parsed.message);
    } finally {
      setLookupLoading(false);
    }
  }

  return (
    <div>
      <PageHeader
        breadcrumb="Book Consultation"
        kicker="IN-PERSON APPOINTMENT REQUEST"
        title="Book a Consultation"
        subtitle="Request a preferred date and time slot at our Ujjain centre in three calm steps. Submitting a request does not guarantee a confirmed appointment until our clinic team contacts you."
      />

      <section className="bg-[#FFFFFF] px-5 sm:px-8 lg:px-10 py-14 md:py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Multi-Step Request Experience */}
          <div className="lg:col-span-7">
            {successData && submittedSnapshot ? (
              <motion.div
                role="status"
                aria-live="polite"
                initial={prefersReduced ? false : { opacity: 0, scale: 0.97, y: 12 }}
                animate={prefersReduced ? undefined : { opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                className="bg-[#F5F1E9] border border-[#D4CFC5] rounded-2xl p-7 sm:p-10 md:p-12 text-center space-y-6 shadow-[0_18px_48px_rgba(36,61,53,0.08)]"
              >
                {/* Refined animated checkmark */}
                <div className="mx-auto w-20 h-20 rounded-full bg-[#243D35] flex items-center justify-center shadow-[0_12px_30px_rgba(36,61,53,0.2)]">
                  <svg
                    viewBox="0 0 52 52"
                    className="w-10 h-10 text-[#F5F1E9]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <motion.path
                      d="M14 27 L22.5 35.5 L38 18"
                      initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.55, delay: 0.12, ease: EDITORIAL_EASE }}
                    />
                  </svg>
                </div>

                <div className="space-y-2.5 max-w-xl mx-auto">
                  <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#243D35]">
                    Congratulations!
                  </h2>
                  <p className="text-base font-medium text-[#243D35]">
                    Your consultation request has been submitted successfully.
                  </p>
                  <p className="text-sm leading-relaxed text-[#525752]">
                    Thank you for choosing Vitiligo Care. Our clinic team will contact you shortly
                    to assist you with your consultation.
                  </p>
                </div>

                {/* Submitted Details Summary */}
                <dl className="bg-[#FFFFFF] border border-[#D4CFC5] rounded-xl p-5 sm:p-6 text-left grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm max-w-xl mx-auto">
                  <div>
                    <dt className="text-xs text-[#525752]">Patient Name</dt>
                    <dd className="font-semibold text-[#243D35] mt-0.5">
                      {submittedSnapshot.fullName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#525752]">Request Reference Number</dt>
                    <dd className="font-mono font-semibold text-[#243D35] mt-0.5 select-all">
                      {submittedSnapshot.referenceCode}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#525752]">Requested Consultation Date</dt>
                    <dd className="font-medium text-[#292C29] mt-0.5 tabular-nums">
                      {submittedSnapshot.preferredDate}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#525752]">Preferred Time</dt>
                    <dd className="font-medium text-[#292C29] mt-0.5">
                      {submittedSnapshot.preferredTimeSlot}
                    </dd>
                  </div>
                  <div className="sm:col-span-2 pt-2 border-t border-[#EAE7DF]">
                    <dt className="text-xs text-[#525752]">Contact Number</dt>
                    <dd className="font-medium text-[#292C29] mt-0.5 tabular-nums">
                      {submittedSnapshot.mobile}
                    </dd>
                  </div>
                </dl>

                {/* Required Unconfirmed Notice */}
                <p className="max-w-xl mx-auto bg-[#D8C8B4]/35 border border-[#D8C8B4] rounded-xl px-4 py-3 text-xs sm:text-sm font-medium text-[#292C29] leading-relaxed">
                  Your appointment is not confirmed yet. Our team will contact you to confirm
                  availability.
                </p>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <Link
                    to="/"
                    replace
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#243D35] text-[#F5F1E9] text-sm font-semibold hover:bg-[#1B2F28] transition-colors min-h-[46px]"
                  >
                    <Home className="w-4 h-4" aria-hidden="true" />
                    Back to Home
                  </Link>
                  <Link
                    to="/contact-us"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-[#243D35] text-[#243D35] text-sm font-medium hover:bg-[#FFFFFF] transition-colors min-h-[46px]"
                  >
                    <PhoneCall className="w-4 h-4" aria-hidden="true" />
                    Contact Us
                  </Link>
                  <WhatsAppButton
                    label="Connect on WhatsApp"
                    message={`Hello Vitiligo Care Team, I have submitted a consultation request (Ref: ${submittedSnapshot.referenceCode}) for ${submittedSnapshot.preferredDate} (${submittedSnapshot.preferredTimeSlot}). Please assist with confirmation.`}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSuccessData(null);
                    setSubmittedSnapshot(null);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#525752] hover:text-[#243D35] transition-colors cursor-pointer pt-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Submit another consultation request
                </button>
              </motion.div>
            ) : (
            <div className="bg-[#F5F1E9] border border-[#D4CFC5] rounded-2xl p-6 md:p-9">
              {/* Step Indicator */}
              <div className="flex items-center justify-between gap-2 pb-6 mb-7 border-b border-[#D4CFC5]">
                {STEPS.map((s) => {
                  const active = step === s.id;
                  const completed = step > s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        if (s.id < step) setStep(s.id);
                      }}
                      className={`flex-1 text-left transition-colors ${
                        s.id < step ? 'cursor-pointer' : 'cursor-default'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        <span
                          className={`text-[11px] font-semibold tabular-nums ${
                            active || completed ? 'text-[#243D35]' : 'text-[#6D716C]'
                          }`}
                        >
                          0{s.id}
                        </span>
                        <span
                          className={`h-[2px] flex-1 transition-colors duration-300 ${
                            active || completed ? 'bg-[#243D35]' : 'bg-[#D4CFC5]'
                          }`}
                        />
                      </div>
                      <p
                        className={`text-xs sm:text-[13px] font-medium truncate ${
                          active ? 'text-[#243D35]' : 'text-[#6D716C]'
                        }`}
                      >
                        {s.title}
                      </p>
                    </button>
                  );
                })}
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="mb-6 bg-[#FFF4F2] border border-[#E5B8B2] rounded-xl p-4 text-sm text-[#7A2018] flex items-start gap-2.5"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <AnimatePresence mode="wait" initial={false}>
                  {step === 1 && (
                    <motion.div
                      key="step-1"
                      initial={prefersReduced ? false : { opacity: 0, x: 14 }}
                      animate={prefersReduced ? undefined : { opacity: 1, x: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, x: -14 }}
                      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                      className="space-y-5"
                    >
                      <h2 className="font-display text-2xl font-normal text-[#243D35]">
                        Tell us about yourself
                      </h2>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="appt-fullName"
                            className="block text-sm font-medium text-[#243D35] mb-1.5"
                          >
                            Full Name *
                          </label>
                          <input
                            id="appt-fullName"
                            type="text"
                            required
                            value={form.fullName}
                            onChange={(e) => updateField('fullName', e.target.value)}
                            placeholder="Enter your full name"
                            className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#C9C2B6] bg-[#FFFFFF] text-sm text-[#292C29] focus:border-[#243D35] focus:outline-none"
                          />
                          {fieldErrors.fullName && (
                            <p className="text-xs text-[#9B2219] mt-1">{fieldErrors.fullName}</p>
                          )}
                        </div>
                        <div>
                          <label
                            htmlFor="appt-mobile"
                            className="block text-sm font-medium text-[#243D35] mb-1.5"
                          >
                            Mobile Number *
                          </label>
                          <input
                            id="appt-mobile"
                            type="tel"
                            inputMode="numeric"
                            required
                            value={form.mobile}
                            onChange={(e) => updateField('mobile', e.target.value)}
                            placeholder="10-digit Indian mobile"
                            className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#C9C2B6] bg-[#FFFFFF] text-sm text-[#292C29] focus:border-[#243D35] focus:outline-none"
                          />
                          {fieldErrors.mobile && (
                            <p className="text-xs text-[#9B2219] mt-1">{fieldErrors.mobile}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="appt-age"
                            className="block text-sm font-medium text-[#243D35] mb-1.5"
                          >
                            Age *
                          </label>
                          <input
                            id="appt-age"
                            type="number"
                            min="1"
                            max="120"
                            required
                            value={form.age}
                            onChange={(e) => updateField('age', e.target.value)}
                            placeholder="Years"
                            className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#C9C2B6] bg-[#FFFFFF] text-sm text-[#292C29] tabular-nums focus:border-[#243D35] focus:outline-none"
                          />
                          {fieldErrors.age && (
                            <p className="text-xs text-[#9B2219] mt-1">{fieldErrors.age}</p>
                          )}
                        </div>
                        <div>
                          <label
                            htmlFor="appt-city"
                            className="block text-sm font-medium text-[#243D35] mb-1.5"
                          >
                            City *
                          </label>
                          <input
                            id="appt-city"
                            type="text"
                            required
                            value={form.city}
                            onChange={(e) => updateField('city', e.target.value)}
                            placeholder="e.g., Ujjain"
                            className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#C9C2B6] bg-[#FFFFFF] text-sm text-[#292C29] focus:border-[#243D35] focus:outline-none"
                          />
                          {fieldErrors.city && (
                            <p className="text-xs text-[#9B2219] mt-1">{fieldErrors.city}</p>
                          )}
                        </div>
                      </div>

                      <div className="pt-3 flex justify-end">
                        <button
                          type="button"
                          onClick={handleNext}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#243D35] text-[#F5F1E9] text-sm font-semibold hover:bg-[#1B2F28] transition-colors min-h-[46px] cursor-pointer"
                        >
                          Continue to Date &amp; Slot
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step-2"
                      initial={prefersReduced ? false : { opacity: 0, x: 14 }}
                      animate={prefersReduced ? undefined : { opacity: 1, x: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, x: -14 }}
                      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                      className="space-y-6"
                    >
                      <h2 className="font-display text-2xl font-normal text-[#243D35]">
                        Choose preferred date &amp; time
                      </h2>

                      <div>
                        <label
                          htmlFor="appt-date"
                          className="block text-sm font-medium text-[#243D35] mb-1.5"
                        >
                          Preferred Consultation Date *
                        </label>
                        <input
                          id="appt-date"
                          type="date"
                          min={getTodayIso()}
                          required
                          value={form.preferredDate}
                          onChange={(e) => updateField('preferredDate', e.target.value)}
                          className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#C9C2B6] bg-[#FFFFFF] text-sm text-[#292C29] focus:border-[#243D35] focus:outline-none"
                        />
                        {fieldErrors.preferredDate && (
                          <p className="text-xs text-[#9B2219] mt-1">{fieldErrors.preferredDate}</p>
                        )}
                      </div>

                      <fieldset>
                        <legend className="block text-sm font-medium text-[#243D35] mb-2">
                          Preferred Time Slot *
                        </legend>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {TIME_SLOTS.map((slot) => {
                            const selected = form.preferredTimeSlot === slot;
                            return (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => updateField('preferredTimeSlot', slot)}
                                className={`px-4 py-3 rounded-lg border text-sm text-left transition-colors min-h-[46px] cursor-pointer ${
                                  selected
                                    ? 'bg-[#243D35] border-[#243D35] text-[#F5F1E9] font-medium'
                                    : 'bg-[#FFFFFF] border-[#C9C2B6] text-[#525752] hover:border-[#243D35]'
                                }`}
                              >
                                {slot}
                              </button>
                            );
                          })}
                        </div>
                      </fieldset>

                      <fieldset>
                        <legend className="block text-sm font-medium text-[#243D35] mb-2">
                          Patient Status *
                        </legend>
                        <div className="flex flex-wrap gap-3">
                          {[
                            { value: 'new', label: 'New Patient' },
                            { value: 'existing', label: 'Existing Patient' },
                          ].map((opt) => (
                            <label
                              key={opt.value}
                              className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg border text-sm cursor-pointer min-h-[44px] transition-colors ${
                                form.patientType === opt.value
                                  ? 'bg-[#A8B5A0]/30 border-[#243D35] text-[#243D35] font-medium'
                                  : 'bg-[#FFFFFF] border-[#C9C2B6] text-[#525752]'
                              }`}
                            >
                              <input
                                type="radio"
                                name="patientType"
                                value={opt.value}
                                checked={form.patientType === opt.value}
                                onChange={(e) => updateField('patientType', e.target.value)}
                                className="accent-[#243D35]"
                              />
                              {opt.label}
                            </label>
                          ))}
                        </div>
                      </fieldset>

                      <div className="pt-3 flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={handleBack}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#525752] hover:text-[#243D35] cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          Back
                        </button>
                        <button
                          type="button"
                          onClick={handleNext}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#243D35] text-[#F5F1E9] text-sm font-semibold hover:bg-[#1B2F28] transition-colors min-h-[46px] cursor-pointer"
                        >
                          Review Request
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step-3"
                      initial={prefersReduced ? false : { opacity: 0, x: 14 }}
                      animate={prefersReduced ? undefined : { opacity: 1, x: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, x: -14 }}
                      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                      className="space-y-5"
                    >
                      <h2 className="font-display text-2xl font-normal text-[#243D35]">
                        Add notes &amp; confirm request
                      </h2>

                      <dl className="bg-[#FFFFFF] border border-[#D4CFC5] rounded-xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div>
                          <dt className="text-xs text-[#525752]">Patient Name</dt>
                          <dd className="font-medium text-[#243D35] mt-0.5">{form.fullName}</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-[#525752]">Mobile / City</dt>
                          <dd className="font-medium text-[#243D35] mt-0.5">
                            {form.mobile} · {form.city}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-[#525752]">Age / Type</dt>
                          <dd className="font-medium text-[#243D35] mt-0.5 capitalize">
                            {form.age} yrs · {form.patientType} patient
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-[#525752]">Preferred Slot</dt>
                          <dd className="font-medium text-[#243D35] mt-0.5">
                            {form.preferredDate} · {form.preferredTimeSlot}
                          </dd>
                        </div>
                      </dl>

                      <div>
                        <label
                          htmlFor="appt-concern"
                          className="block text-sm font-medium text-[#243D35] mb-1.5"
                        >
                          Brief Description of Concern (Optional)
                        </label>
                        <textarea
                          id="appt-concern"
                          rows={3}
                          maxLength={1000}
                          value={form.concern}
                          onChange={(e) => updateField('concern', e.target.value)}
                          placeholder="For example: duration of patches or questions you would like to discuss."
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#C9C2B6] bg-[#FFFFFF] text-sm text-[#292C29] focus:border-[#243D35] focus:outline-none resize-y"
                        />
                      </div>

                      <p className="text-xs leading-relaxed text-[#525752]">
                        Important: Submitting this form records an appointment{' '}
                        <strong className="text-[#243D35]">request</strong> only and does not
                        guarantee a confirmed slot. Final scheduling depends on clinic availability
                        and confirmation from our team.
                      </p>

                      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={handleBack}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#525752] hover:text-[#243D35] cursor-pointer w-fit"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          Back
                        </button>
                        <button
                          type="submit"
                          disabled={submitting}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#243D35] text-[#F5F1E9] text-sm font-semibold hover:bg-[#1B2F28] transition-colors disabled:opacity-60 min-h-[48px] cursor-pointer"
                        >
                          {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                          {submitting ? 'Submitting Request...' : 'Submit Appointment Request'}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
            )}
          </div>

          {/* Right Sidebar */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="border border-[#D4CFC5] rounded-2xl p-6 bg-[#FFFFFF] space-y-4">
              <div>
                <h3 className="font-display text-xl font-normal text-[#243D35]">
                  Before Your Consultation
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-[#525752] leading-relaxed">
                  <li>• Bring any previous dermatology prescriptions or lab reports if available.</li>
                  <li>• Note approximately when you first noticed any skin changes.</li>
                  <li>• Feel free to list questions so your visit remains calm and unhurried.</li>
                </ul>
              </div>
              <div className="pt-4 border-t border-[#EAE7DF] space-y-2.5">
                <p className="text-xs text-[#525752]">
                  Prefer speaking directly with the clinic team?
                </p>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="block text-sm font-semibold text-[#243D35] hover:underline"
                >
                  Call: {CLINIC_INFO.phoneDisplay}
                </a>
                <WhatsAppButton label="Connect on WhatsApp" className="w-full" />
              </div>
            </div>

            <div className="border border-[#D4CFC5] rounded-2xl p-6 bg-[#F5F1E9]">
              <div className="flex items-center gap-2 mb-2">
                <Search className="w-4 h-4 text-[#243D35]" aria-hidden="true" />
                <h3 className="text-base font-semibold text-[#243D35]">Check Existing Request</h3>
              </div>
              <p className="text-xs text-[#525752] leading-relaxed mb-4">
                Enter your reference code and mobile number to check the status of your submitted
                appointment request privately.
              </p>

              <form onSubmit={handleLookup} className="space-y-3">
                <div>
                  <label
                    htmlFor="lookup-code"
                    className="block text-xs font-medium text-[#243D35] mb-1"
                  >
                    Reference Code
                  </label>
                  <input
                    id="lookup-code"
                    type="text"
                    required
                    value={lookupCode}
                    onChange={(e) => setLookupCode(e.target.value)}
                    placeholder="e.g., VC-261226-ABC123"
                    className="w-full min-h-[42px] px-3 rounded-lg border border-[#C9C2B6] bg-[#FFFFFF] text-sm font-mono focus:border-[#243D35] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lookup-mobile"
                    className="block text-xs font-medium text-[#243D35] mb-1"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="lookup-mobile"
                    type="tel"
                    inputMode="numeric"
                    required
                    value={lookupMobile}
                    onChange={(e) => setLookupMobile(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full min-h-[42px] px-3 rounded-lg border border-[#C9C2B6] bg-[#FFFFFF] text-sm focus:border-[#243D35] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={lookupLoading}
                  className="w-full min-h-[44px] rounded-full border border-[#243D35] text-[#243D35] text-sm font-semibold hover:bg-[#243D35] hover:text-[#F5F1E9] transition-colors disabled:opacity-60 cursor-pointer"
                >
                  {lookupLoading ? 'Checking...' : 'Check Request Status'}
                </button>
              </form>

              {lookupError && (
                <p role="alert" className="text-xs text-[#9B2219] mt-3">
                  {lookupError}
                </p>
              )}

              {lookupResult && (
                <div className="mt-4 pt-4 border-t border-[#D4CFC5] text-xs space-y-1 text-[#292C29]">
                  <p>
                    <span className="text-[#525752]">Reference:</span>{' '}
                    <span className="font-mono font-medium">{lookupResult.referenceCode}</span>
                  </p>
                  <p>
                    <span className="text-[#525752]">Preferred Date:</span>{' '}
                    {lookupResult.preferredDate}
                  </p>
                  <p>
                    <span className="text-[#525752]">Time Slot:</span>{' '}
                    {lookupResult.preferredTimeSlot}
                  </p>
                  <p>
                    <span className="text-[#525752]">Status:</span>{' '}
                    <span className="font-semibold text-[#243D35] capitalize">
                      {lookupResult.status.replace(/_/g, ' ')}
                    </span>
                  </p>
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
