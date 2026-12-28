import { useState, useRef, useEffect } from 'react';
import { CheckCircle2, AlertCircle, UploadCloud, X, Loader2 } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import { StaggerGroup, StaggerItem } from '../components/MotionPrimitives.jsx';
import { submitOnlineConsultation, extractApiError } from '../services/api.js';

const PROCESS_STEPS = [
  {
    index: '01',
    title: 'Submit Your Request',
    body: 'Share basic contact information, duration of skin changes, and optional photographs taken in natural daylight.',
  },
  {
    index: '02',
    title: 'Private Clinical Review',
    body: 'Your details and any optional photo are stored privately (never in public folders) for clinician review.',
  },
  {
    index: '03',
    title: 'Follow-Up Guidance',
    body: 'The clinic team coordinates a follow-up call or advises if an in-person clinical examination is necessary.',
  },
];

const INITIAL_STATE = {
  fullName: '',
  mobile: '',
  email: '',
  age: '',
  city: '',
  patchDuration: '',
  affectedAreas: '',
  currentTreatments: '',
  description: '',
  consentAccepted: false,
};

export default function OnlineConsultationPage() {
  const [form, setForm] = useState(INITIAL_STATE);
  const [photoFile, setPhotoFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successData, setSuccessData] = useState(null);
  const fileInputRef = useRef(null);
  const submittingRef = useRef(false);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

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

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) {
      clearPhoto();
      return;
    }
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) {
      setErrorMsg('Please select a JPG, PNG, or WebP image.');
      e.target.value = '';
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg('Optional photo must be 5 MB or smaller.');
      e.target.value = '';
      return;
    }
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setErrorMsg('');
    setPhotoFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  }

  function clearPhoto() {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl('');
    setPhotoFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  function validateForm() {
    const errors = {};
    if (form.fullName.trim().length < 2) errors.fullName = 'Please enter your full name.';
    const digits = form.mobile
      .replace(/[\s\-+()]/g, '')
      .replace(/^91(\d{10})$/, '$1')
      .replace(/^0(\d{10})$/, '$1');
    if (!/^[6-9]\d{9}$/.test(digits)) {
      errors.mobile = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    const ageNum = form.age.trim() !== '' ? Number(form.age) : NaN;
    if (!Number.isInteger(ageNum) || ageNum < 1 || ageNum > 120) {
      errors.age = 'Please enter a valid age between 1 and 120.';
    }
    if (form.city.trim().length < 2) errors.city = 'Please enter your city.';
    if (form.description.trim().length < 10) {
      errors.description = 'Please share a brief description of your concern (at least 10 characters).';
    }
    if (!form.consentAccepted) {
      errors.consentAccepted = 'Please confirm consent for private medical review before submitting.';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (submitting || submittingRef.current) return;
    setErrorMsg('');
    if (!validateForm()) {
      setErrorMsg('Please review the highlighted fields before submitting your online consultation request.');
      return;
    }

    submittingRef.current = true;
    setSuccessData(null);
    setSubmitting(true);

    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, String(value));
      });
      if (photoFile) {
        formData.append('photo', photoFile);
      }

      const result = await submitOnlineConsultation(formData);
      setSuccessData(result);
      setForm({ ...INITIAL_STATE });
      clearPhoto();
    } catch (err) {
      const parsed = extractApiError(
        err,
        'Unable to submit your online consultation request. Please check your entries and try again.'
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
        breadcrumb="Online Consultation"
        kicker="REMOTE CARE REQUEST"
        title="Online Consultation"
        subtitle="Designed for patients outside Ujjain or those seeking initial guidance before visiting in person. Some conditions cannot be fully assessed remotely and require an in-person examination."
      />

      {/* Visual Journey Strip */}
      <section className="bg-[#243D35] text-[#F5F1E9] px-5 sm:px-8 lg:px-10 py-14">
        <StaggerGroup className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROCESS_STEPS.map((step) => (
            <StaggerItem key={step.index} className="pt-5 border-t border-white/20">
              <span className="text-xs font-semibold uppercase tracking-[0.09em] text-[#D8C8B4] tabular-nums">
                Step {step.index}
              </span>
              <h2 className="font-display text-2xl font-normal text-[#F5F1E9] mt-1.5">
                {step.title}
              </h2>
              <p className="text-sm leading-[1.65] text-[#E6EAE2] mt-2.5">{step.body}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Form */}
      <section className="bg-[#F5F1E9] px-5 sm:px-8 lg:px-10 py-14 md:py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#D4CFC5] rounded-2xl p-6 md:p-9">
            <h2 className="font-display text-2xl font-normal text-[#243D35] mb-2">
              Request Remote Review
            </h2>
            <p className="text-sm text-[#525752] mb-6">
              Optional photo upload is completely voluntary and stored strictly in private server
              storage outside public directories.
            </p>

            {successData && (
              <div
                role="status"
                className="mb-6 bg-[#A8B5A0]/30 border border-[#A8B5A0] rounded-xl p-5 text-sm text-[#243D35] flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-semibold">Online Consultation Request Received</p>
                  <p className="text-[#292C29] leading-relaxed">{successData.message}</p>
                  <p className="text-xs pt-1 tabular-nums">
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
                    htmlFor="onl-name"
                    className="block text-sm font-medium text-[#243D35] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="onl-name"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#C9C2B6] text-sm text-[#292C29] focus:border-[#243D35] focus:outline-none"
                  />
                  {fieldErrors.fullName && (
                    <p className="text-xs text-[#9B2219] mt-1">{fieldErrors.fullName}</p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="onl-mobile"
                    className="block text-sm font-medium text-[#243D35] mb-1.5"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="onl-mobile"
                    type="tel"
                    inputMode="numeric"
                    required
                    value={form.mobile}
                    onChange={(e) => updateField('mobile', e.target.value)}
                    placeholder="10-digit Indian mobile"
                    className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#C9C2B6] text-sm text-[#292C29] focus:border-[#243D35] focus:outline-none"
                  />
                  {fieldErrors.mobile && (
                    <p className="text-xs text-[#9B2219] mt-1">{fieldErrors.mobile}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="onl-email"
                    className="block text-sm font-medium text-[#243D35] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="onl-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#C9C2B6] text-sm text-[#292C29] focus:border-[#243D35] focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p className="text-xs text-[#9B2219] mt-1">{fieldErrors.email}</p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="onl-age"
                    className="block text-sm font-medium text-[#243D35] mb-1.5"
                  >
                    Age *
                  </label>
                  <input
                    id="onl-age"
                    type="number"
                    min="1"
                    max="120"
                    required
                    value={form.age}
                    onChange={(e) => updateField('age', e.target.value)}
                    className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#C9C2B6] text-sm text-[#292C29] tabular-nums focus:border-[#243D35] focus:outline-none"
                  />
                  {fieldErrors.age && (
                    <p className="text-xs text-[#9B2219] mt-1">{fieldErrors.age}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="onl-city"
                    className="block text-sm font-medium text-[#243D35] mb-1.5"
                  >
                    City *
                  </label>
                  <input
                    id="onl-city"
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#C9C2B6] text-sm text-[#292C29] focus:border-[#243D35] focus:outline-none"
                  />
                  {fieldErrors.city && (
                    <p className="text-xs text-[#9B2219] mt-1">{fieldErrors.city}</p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="onl-duration"
                    className="block text-sm font-medium text-[#243D35] mb-1.5"
                  >
                    Approximate Duration (Optional)
                  </label>
                  <input
                    id="onl-duration"
                    type="text"
                    value={form.patchDuration}
                    onChange={(e) => updateField('patchDuration', e.target.value)}
                    placeholder="e.g., 6 months, 2 years"
                    className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#C9C2B6] text-sm text-[#292C29] focus:border-[#243D35] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="onl-areas"
                  className="block text-sm font-medium text-[#243D35] mb-1.5"
                >
                  Affected Areas (Optional)
                </label>
                <input
                  id="onl-areas"
                  type="text"
                  value={form.affectedAreas}
                  onChange={(e) => updateField('affectedAreas', e.target.value)}
                  placeholder="e.g., hands, around lips, forearm"
                  className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#C9C2B6] text-sm text-[#292C29] focus:border-[#243D35] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="onl-treatments"
                  className="block text-sm font-medium text-[#243D35] mb-1.5"
                >
                  Current or Past Treatments (Optional)
                </label>
                <textarea
                  id="onl-treatments"
                  rows={2}
                  value={form.currentTreatments}
                  onChange={(e) => updateField('currentTreatments', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#C9C2B6] text-sm text-[#292C29] focus:border-[#243D35] focus:outline-none resize-y"
                />
              </div>

              <div>
                <label
                  htmlFor="onl-desc"
                  className="block text-sm font-medium text-[#243D35] mb-1.5"
                >
                  Brief Description of Concern *
                </label>
                <textarea
                  id="onl-desc"
                  rows={3}
                  required
                  value={form.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  placeholder="Share when changes started or any questions for the dermatologist."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#C9C2B6] text-sm text-[#292C29] focus:border-[#243D35] focus:outline-none resize-y"
                />
                {fieldErrors.description && (
                  <p className="text-xs text-[#9B2219] mt-1">{fieldErrors.description}</p>
                )}
              </div>

              {/* Optional Private Photo Upload with Local Preview */}
              <div>
                <label
                  htmlFor="onl-photo"
                  className="block text-sm font-medium text-[#243D35] mb-1.5"
                >
                  Optional Clear Photo (JPG, PNG, WebP · Max 5 MB)
                </label>
                <div className="border border-dashed border-[#A8B5A0] rounded-xl p-4 bg-[#F5F1E9]">
                  <input
                    ref={fileInputRef}
                    id="onl-photo"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                  {!photoFile ? (
                    <label
                      htmlFor="onl-photo"
                      className="flex flex-col sm:flex-row items-center gap-3 cursor-pointer text-sm text-[#525752]"
                    >
                      <UploadCloud className="w-6 h-6 text-[#243D35] shrink-0" strokeWidth={1.6} />
                      <span>
                        <span className="font-semibold text-[#243D35] underline">
                          Choose a photo
                        </span>{' '}
                        if helpful for initial context (never stored publicly).
                      </span>
                    </label>
                  ) : (
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <div className="flex items-center gap-3 min-w-0">
                        {previewUrl && (
                          <img
                            src={previewUrl}
                            alt="Selected private upload preview"
                            className="w-12 h-12 rounded-lg object-cover border border-[#C9C2B6] shrink-0"
                          />
                        )}
                        <span className="text-[#243D35] truncate font-medium">
                          {photoFile.name}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={clearPhoto}
                        aria-label="Remove selected photo"
                        className="p-1.5 rounded-full hover:bg-[#D8C8B4]/50 text-[#292C29] cursor-pointer shrink-0"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <label className="flex items-start gap-3 text-xs leading-relaxed text-[#525752] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.consentAccepted}
                  onChange={(e) => updateField('consentAccepted', e.target.checked)}
                  className="mt-0.5 accent-[#243D35] w-4 h-4 shrink-0"
                />
                <span>
                  I consent to Vitiligo Care privately storing and reviewing this consultation
                  request and optional image. I understand this request does not guarantee a
                  confirmed appointment and that an in-person examination may be recommended.
                </span>
              </label>
              {fieldErrors.consentAccepted && (
                <p className="text-xs text-[#9B2219]">{fieldErrors.consentAccepted}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#243D35] text-[#F5F1E9] text-sm font-semibold hover:bg-[#1B2F28] transition-colors disabled:opacity-60 min-h-[48px] cursor-pointer"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                {submitting ? 'Submitting Request...' : 'Submit Online Request'}
              </button>
            </form>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-[#FFFFFF] border border-[#D4CFC5] rounded-2xl p-6">
              <h3 className="font-display text-xl font-normal text-[#243D35]">
                When an In-Person Examination Is Needed
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#525752]">
                <li>
                  • Confirming diagnosis using clinical illumination (e.g. Wood’s lamp or
                  dermatoscopy).
                </li>
                <li>• Assessing whether patches are actively progressing or clinically stable.</li>
                <li>• Supervising narrowband UVB or targeted phototherapy treatments.</li>
                <li>• Discussing eligibility for any specialised surgical options.</li>
              </ul>
            </div>

            <div className="bg-[#A8B5A0]/25 border border-[#A8B5A0]/60 rounded-2xl p-6">
              <h3 className="text-base font-semibold text-[#243D35]">Patient Privacy</h3>
              <p className="text-sm leading-relaxed text-[#292C29] mt-2">
                Please avoid uploading images containing unnecessary identifying background details.
                Uploaded photographs are saved strictly inside a private server folder and are never
                accessible through public website URLs.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
