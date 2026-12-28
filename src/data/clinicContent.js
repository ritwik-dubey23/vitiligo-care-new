import heroConsultationImg from '../assets/images/hero_clinic_consultation_1798301189170.jpg';
import medicalDeskImg from '../assets/images/medical_management_desk_1798301191450.jpg';
import phototherapySuiteImg from '../assets/images/phototherapy_suite_1798301191229.jpg';
import ujjainReceptionImg from '../assets/images/ujjain_clinic_reception_1798301191862.jpg';
import skinCareStillLifeImg from '../assets/images/compassionate_skin_care_1798301191078.jpg';

// Real doctor & clinic photographs (cropped derivatives; originals preserved in public/assets/aistudio/)
import drPrateekClinicCandidImg from '../assets/images/dr_prateek_clinic_candid.jpg';
import drPrateekSuitPortraitImg from '../assets/images/dr_prateek_suit_portrait.jpg';
import drPrateekWhiteCoatImg from '../assets/images/dr_prateek_whitecoat.jpg';
import drPrateekScrubsImg from '../assets/images/dr_prateek_scrubs.jpg';
import ujjainClinicExteriorImg from '../assets/images/ujjain_clinic_exterior.jpg';

// Supplied anonymised clinical progress, vitiligo awareness & public education images
import clinicalProgressCase01Img from '../assets/images/clinical_progress_case_01.jpg';
import clinicalProgressCase02Img from '../assets/images/clinical_progress_case_02.jpg';
import awarenessVitiligoPressImg from '../assets/images/awareness_vitiligo_press.jpg';
import awarenessIadvlSkin01Img from '../assets/images/awareness_iadvl_skin_01.jpg';
import educationIadvlAcneImg from '../assets/images/education_iadvl_acne.jpg';
import educationIadvlPcodImg from '../assets/images/education_iadvl_pcod.jpg';

/* ==========================================================================
   Centralized Image Management & Clinic Configuration
   Static ES imports keep Vite/Vercel production bundles reliable.
   ========================================================================== */

export const heroDoctorImage = {
  src: drPrateekClinicCandidImg,
  alt: 'Dr. Prateek Tiwari, Dermatologist, smiling warmly inside his consultation room in Ujjain',
  caption: 'Dr. Prateek Tiwari — In Consultation, Ujjain',
  objectPosition: 'center 22%',
};

export const doctorProfileImage = {
  src: drPrateekSuitPortraitImg,
  alt: 'Formal studio portrait of Dr. Prateek Tiwari, MBBS, DDVL (Kolkata), Dermatologist',
  caption: 'Dr. Prateek Tiwari · MBBS, DDVL (Kolkata)',
  objectPosition: 'center top',
};

export const doctorGalleryImages = [
  {
    id: 'clinic-candid',
    src: drPrateekClinicCandidImg,
    alt: 'Dr. Prateek Tiwari seated inside his clinic in Ujjain wearing a maroon shirt',
    title: 'In-Clinic Consultation',
    caption: 'Calm, unhurried patient conversations inside Dr. Prateek Tiwari’s clinic in Rishi Nagar, Ujjain.',
    objectPosition: 'center 20%',
    aspectMode: 'portrait',
    tone: '#EAE4DA',
  },
  {
    id: 'suit-portrait',
    src: drPrateekSuitPortraitImg,
    alt: 'Formal portrait of Dr. Prateek Tiwari wearing a dark blazer and white shirt',
    title: 'Specialist Profile',
    caption: 'Dr. Prateek Tiwari — MBBS, DDVL (Kolkata), Dermatologist in Ujjain, Madhya Pradesh.',
    objectPosition: 'center 15%',
    aspectMode: 'studio',
    tone: '#FFFFFF',
  },
  {
    id: 'white-coat',
    src: drPrateekWhiteCoatImg,
    alt: 'Dr. Prateek Tiwari wearing a white medical coat',
    title: 'Clinical Practice',
    caption: 'Evidence-informed dermatology care rooted in individual evaluation and honest guidance.',
    objectPosition: 'center 16%',
    aspectMode: 'studio',
    tone: '#F2F2F2',
  },
  {
    id: 'scrubs-portrait',
    src: drPrateekScrubsImg,
    alt: 'Dr. Prateek Tiwari wearing blue dermatology scrubs in the clinic',
    title: 'Procedural & Skin Care',
    caption: 'Dedicated specialist attention for skin stabilization, phototherapy guidance, and follow-up.',
    objectPosition: 'center 18%',
    aspectMode: 'portrait',
    tone: '#E7E9EC',
  },
  {
    id: 'clinic-exterior',
    src: ujjainClinicExteriorImg,
    alt: 'Exterior view of Dr. Prateek Tiwari’s clinic at B-23, Rishi Nagar, Ujjain',
    title: 'Ujjain Centre Exterior',
    caption: 'B-23, Rishi Nagar Main Shopping Complex, In Front of Auto Stand, Ujjain, MP 456010.',
    objectPosition: 'center center',
    aspectMode: 'landscape',
    tone: '#EAE7DF',
  },
];

export const vitiligoEducationImages = {
  consultationOverview: {
    src: heroConsultationImg,
    alt: 'Sunlit calm dermatology consultation room for structured vitiligo evaluation',
  },
  gentleCare: {
    src: skinCareStillLifeImg,
    alt: 'Minimalist skin care vessels resting on warm natural sandstone',
  },
};

export const patientEducationImages = {
  skinCareCalm: {
    src: skinCareStillLifeImg,
    alt: 'Calm botanical skin barrier care still life',
  },
  consultationSpace: {
    src: heroConsultationImg,
    alt: 'Warm private consultation room designed for unhurried patient dialogue',
  },
};

export const treatmentImages = {
  medicalManagement: medicalDeskImg,
  nbuvbPhototherapy: phototherapySuiteImg,
  targetedPhototherapy: skinCareStillLifeImg,
  surgicalOptions: heroConsultationImg,
};

export const clinicImages = {
  exterior: ujjainClinicExteriorImg,
  reception: ujjainReceptionImg,
  consultationRoom: heroConsultationImg,
  medicalDesk: medicalDeskImg,
  phototherapySuite: phototherapySuiteImg,
  skinCareStillLife: skinCareStillLifeImg,
  doctorCandid: drPrateekClinicCandidImg,
  doctorSuit: drPrateekSuitPortraitImg,
  doctorWhiteCoat: drPrateekWhiteCoatImg,
  doctorScrubs: drPrateekScrubsImg,
};

// Backward-compatible alias used across existing pages
export const CLINIC_IMAGES = {
  heroConsultation: heroConsultationImg,
  medicalDesk: medicalDeskImg,
  phototherapySuite: phototherapySuiteImg,
  ujjainReception: ujjainReceptionImg,
  skinCareStillLife: skinCareStillLifeImg,
  clinicExterior: ujjainClinicExteriorImg,
  doctorCandid: drPrateekClinicCandidImg,
  doctorSuit: drPrateekSuitPortraitImg,
  doctorWhiteCoat: drPrateekWhiteCoatImg,
  doctorScrubs: drPrateekScrubsImg,
};

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello Vitiligo Care Team, I would like to know more about consultation and treatment options. Please guide me.';

export const CLINIC_INFO = {
  brandName: 'Vitiligo Care',
  tagline: 'Dedicated Vitiligo Care | Expert Guidance. Personalised Care. Continued Support.',
  city: 'Ujjain',
  state: 'Madhya Pradesh',
  country: 'India',
  clinicName: 'Dr. Prateek Tiwari — Vitiligo Care',
  addressLine1: 'B-23, Rishi Nagar Main Shopping Complex',
  addressLine2: 'In Front of Auto Stand, Rishi Nagar',
  addressCityLine: 'Ujjain, Madhya Pradesh 456010, India',
  fullAddress:
    'Dr. Prateek Tiwari, B-23, Rishi Nagar Main Shopping Complex, In Front of Auto Stand, Rishi Nagar, Ujjain, Madhya Pradesh 456010, India.',
  googleMapsUrl:
    'https://www.google.com/maps/place/Dr+Prateek+Tiwari/data=!4m2!3m1!1s0x396375475c840c09:0x9f20ce2aebf7b6da?sa=X&ved=1t:242&ictx=111',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Dr+Prateek+Tiwari,+B-23,+Rishi+Nagar+Main+Shopping+Complex,+Rishi+Nagar,+Ujjain,+Madhya+Pradesh+456010,+India&t=&z=16&ie=UTF8&iwloc=&output=embed',
  // Exact supplied contact number: 09009936310 (India +91)
  phoneRaw: '09009936310',
  phoneDisplay: '+91 90099 36310',
  phoneHref: 'tel:+919009936310',
  whatsappRaw: '919009936310',
  whatsappDisplay: '+91 90099 36310',
  // Backward-compatible aliases now reflecting verified supplied contact number
  addressPlaceholder:
    'B-23, Rishi Nagar Main Shopping Complex, In Front of Auto Stand, Rishi Nagar, Ujjain, Madhya Pradesh 456010, India',
  phonePlaceholder: '+91 90099 36310',
  whatsappPlaceholder: '+91 90099 36310',
  emailPlaceholder: '[clinic-email@example.com — Pending Confirmation]',
  timings: [
    { days: 'Monday – Saturday', hours: '[Clinic Timings — Confirm Before Launch]' },
    { days: 'Sunday', hours: 'Closed (By prior intimation only)' },
  ],
};

/**
 * Generates an official WhatsApp deep-link using the centrally configured number.
 * Returns null if no valid international number is configured.
 */
export function buildWhatsAppUrl(customMessage = DEFAULT_WHATSAPP_MESSAGE) {
  const digits = String(CLINIC_INFO.whatsappRaw || '').replace(/\D/g, '');
  if (!digits || digits.length < 10) return null;
  const intlNumber = digits.startsWith('91') && digits.length === 12 ? digits : `91${digits.slice(-10)}`;
  const text = encodeURIComponent(customMessage || DEFAULT_WHATSAPP_MESSAGE);
  return `https://wa.me/${intlNumber}?text=${text}`;
}

export const TIME_SLOTS = [
  '10:00 AM – 11:30 AM',
  '11:30 AM – 01:00 PM',
  '04:00 PM – 05:30 PM',
  '05:30 PM – 07:00 PM',
];

export const CARE_APPROACH = [
  {
    index: '01',
    title: 'Understand',
    description:
      'We begin by listening to your history, onset timeline, family background, and everyday concerns so you feel informed rather than rushed.',
  },
  {
    index: '02',
    title: 'Assess',
    description:
      'A qualified dermatologist examines patch distribution, clinical stability, skin type, and whether patches are active or unchanging.',
  },
  {
    index: '03',
    title: 'Personalise',
    description:
      'Treatment options are chosen thoughtfully based on individual assessment, affected areas, lifestyle, and realistic comfort goals.',
  },
  {
    index: '04',
    title: 'Monitor',
    description:
      'Structured follow-ups help track skin response, adjust plans gently over time, and offer ongoing patient education and reassurance.',
  },
];

export const WHY_CHOOSE_POINTS = [
  {
    title: 'Focused Exclusively on Vitiligo',
    body: 'Every educational resource, consultation workflow, and treatment overview is designed specifically around the needs of patients and families navigating vitiligo.',
  },
  {
    title: 'Clear, Unhurried Guidance',
    body: 'We explain what vitiligo is, what treatments aim to achieve, and what takes patience — avoiding fear-based messaging or exaggerated promises.',
  },
  {
    title: 'Individualised Assessment First',
    body: 'No single regimen suits everyone. Suitability for medical care, phototherapy, or selected procedures is decided strictly after clinical evaluation.',
  },
  {
    title: 'Accessible Follow-Up Pathways',
    body: 'Patients can request in-person evaluations in Ujjain or initiate an online consultation request when travelling to the centre is difficult.',
  },
];

export const TREATMENTS_DATA = [
  {
    id: 'medical-management',
    index: '01',
    label: 'Medical Management',
    title: 'Medical Management',
    summary:
      'Topical and systemic medical therapies aimed at calming immune activity around active patches and supporting skin stabilisation.',
    details:
      'When vitiligo patches are newly appearing or slowly expanding, the initial clinical priority is helping settle local immune activity. After examining the affected areas, age, and medical history, a qualified dermatologist may discuss topical treatments, gentle barrier-supportive skin care, or short-course stabilisation therapies. Regular review ensures comfort and safe monitoring.',
    note: 'Specific medicines and durations are prescribed only by a qualified dermatologist after personal evaluation.',
    image: treatmentImages.medicalManagement,
    imageAlt: 'Minimalist dermatology desk with dermatoscope and examination tray in warm daylight',
  },
  {
    id: 'nbuvb-phototherapy',
    index: '02',
    label: 'Narrowband UVB',
    title: 'Narrowband UVB (NB-UVB) Phototherapy',
    summary:
      'Controlled, narrow-wavelength medical light therapy commonly discussed for broader or multiple vitiligo patches.',
    details:
      'Narrowband UVB delivers a specific therapeutic wavelength of ultraviolet light under supervised clinical settings. Sessions are brief and typically scheduled at intervals guided by the dermatologist, with exposure carefully adjusted to individual skin sensitivity. It is generally painless and does not require oral photosensitising medication.',
    note: 'Phototherapy suitability, session frequency, and expected timelines vary widely between individuals.',
    image: treatmentImages.nbuvbPhototherapy,
    imageAlt: 'Modern narrowband UVB phototherapy treatment suite inside a serene dermatology clinic',
  },
  {
    id: 'targeted-phototherapy',
    index: '03',
    label: 'Targeted Phototherapy',
    title: 'Targeted Phototherapy',
    summary:
      'Focused light delivery intended for smaller, localised, or difficult-to-reach vitiligo patches.',
    details:
      'For localised patches — such as those on the face, neck, or hands — targeted phototherapy directs therapeutic light specifically onto the depigmented area while minimising exposure to surrounding skin. Your dermatologist determines whether targeted light or broader NB-UVB aligns better with the pattern of your vitiligo.',
    note: 'Patch location and skin type strongly influence response and comfort.',
    image: treatmentImages.targetedPhototherapy,
    imageAlt: 'Soothing unlabelled clinical skincare preparation vessels on warm sandstone',
  },
  {
    id: 'surgical-options',
    index: '04',
    label: 'Selected Surgical Options',
    title: 'Selected Surgical Options',
    summary:
      'Specialised melanocyte grafting procedures considered only when vitiligo has remained clinically stable.',
    details:
      'When vitiligo has shown no new patches or spread for an extended, clinically confirmed period, selected surgical approaches — such as cellular grafting or tissue grafting techniques — may be discussed for persistent localised patches. Because surgery is unsuitable for active disease, thorough in-person assessment and counselling are mandatory before considering any procedure.',
    note: 'Surgical interventions are reserved strictly for stable vitiligo evaluated in person by a specialist.',
    image: treatmentImages.surgicalOptions,
    imageAlt: 'Sunlit calm dermatology consultation room for thorough treatment evaluation',
  },
];

/* Single-Doctor Profile — Only verified details from supplied clinic photos & brief */
export const DOCTOR_PROFILE = {
  id: 'dr-prateek-tiwari',
  name: 'Dr. Prateek Tiwari',
  role: 'Dermatologist · Lead Specialist',
  designation: 'Skin, Laser, Aesthetics & Allergy Specialist',
  qualifications: 'MBBS, DDVL (Kolkata)',
  registration: 'Reg. No. 13280 (as displayed at clinic — confirm council prefix)',
  location: 'Rishi Nagar, Ujjain, Madhya Pradesh',
  practiceNote: 'Serving patients at Ujjain (8+ years referenced in clinic profile — confirm exact date)',
  languagesPlaceholder: '[English, Hindi — Confirm Before Launch]',
  intro:
    'At Vitiligo Care in Ujjain, Dr. Prateek Tiwari provides calm, individualized dermatological consultations centered on honest education, clinical stability evaluation, and steady long-term follow-up.',
  bio:
    'Qualified with MBBS and DDVL (Kolkata), Dr. Prateek Tiwari practices clinical dermatology at B-23, Rishi Nagar Main Shopping Complex, Ujjain. His consultations focus on listening carefully to each patient’s history, explaining skin conditions in plain language, and outlining realistic, evidence-informed management pathways without rushed promises.',
  approachPoints: [
    {
      index: '01',
      title: 'Unhurried Clinical Listening',
      body: 'Every consultation begins by understanding onset timeline, prior treatments, lifestyle, and personal questions so care decisions feel calm and transparent.',
      image: drPrateekWhiteCoatImg,
      imageAlt: 'Dr. Prateek Tiwari in white medical coat',
      objectPosition: 'center 16%',
      tone: '#F2F2F2',
    },
    {
      index: '02',
      title: 'Honest, Evidence-Informed Guidance',
      body: 'Treatment suitability — whether medical stabilization, phototherapy guidance, or follow-up monitoring — is discussed strictly after examining the skin.',
      image: drPrateekScrubsImg,
      imageAlt: 'Dr. Prateek Tiwari wearing blue medical scrubs',
      objectPosition: 'center 16%',
      tone: '#E7E9EC',
    },
  ],
  heroImage: heroDoctorImage,
  profileImage: doctorProfileImage,
};

// Kept as single-item array for compatibility with any existing imports
export const DOCTOR_PLACEHOLDERS = [
  {
    id: DOCTOR_PROFILE.id,
    namePlaceholder: DOCTOR_PROFILE.name,
    rolePlaceholder: DOCTOR_PROFILE.role,
    qualificationsPlaceholder: DOCTOR_PROFILE.qualifications,
    registrationPlaceholder: DOCTOR_PROFILE.registration,
    experiencePlaceholder: DOCTOR_PROFILE.practiceNote,
    specialisation:
      'Vitiligo assessment, medical stabilisation, phototherapy guidance, and long-term follow-up.',
    bioPlaceholder: DOCTOR_PROFILE.bio,
    languagesPlaceholder: DOCTOR_PROFILE.languagesPlaceholder,
  },
];

export const POLICY_PAGES = {
  'privacy-policy': {
    title: 'Privacy Policy',
    updated: 'Editable Draft · Review with legal counsel before public launch',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'When you submit an appointment request, contact enquiry, or online consultation request, we collect only the details you choose to provide (such as your name, mobile number, email address, age, city, and brief description of your concern). Optional photographs uploaded via the Online Consultation page are stored privately on the server and are never published in public folders.',
      },
      {
        heading: 'How Information Is Used',
        body: 'Submitted details are used solely to review your consultation request, respond to enquiries, and coordinate follow-up communication. We do not sell or share patient request information with third-party advertisers.',
      },
      {
        heading: 'Assistant Conversations (Vita)',
        body: 'Messages sent to Vita – Your Skin Care Assistant are processed server-side to provide general educational responses. Please avoid sharing Aadhaar numbers, financial credentials, full home addresses, or highly sensitive medical records in chat.',
      },
      {
        heading: 'Data Retention & Requests',
        body: 'To request correction or removal of a submitted enquiry or consultation request, please contact the clinic through the Contact Us page once official clinic contact details are activated.',
      },
    ],
  },
  'terms-and-conditions': {
    title: 'Terms and Conditions',
    updated: 'Editable Draft · Review with legal counsel before public launch',
    sections: [
      {
        heading: 'Use of Website Content',
        body: 'This website provides general information about vitiligo care and Vitiligo Care clinic services in Ujjain. Content is provided for educational awareness and does not replace professional medical advice, diagnosis, or treatment.',
      },
      {
        heading: 'Appointment Requests',
        body: 'Submitting an appointment request or online consultation form does not create a confirmed doctor-patient appointment until confirmed directly by the clinic staff.',
      },
      {
        heading: 'Acceptable Use',
        body: 'Users agree to submit accurate contact information when requesting appointments and not to misuse forms, upload unrelated or harmful files, or attempt to disrupt clinic services.',
      },
    ],
  },
  'consent-policy': {
    title: 'Consent Policy',
    updated: 'Editable Draft · Review with legal counsel before public launch',
    sections: [
      {
        heading: 'Voluntary Submission & Review',
        body: 'By submitting an online consultation or appointment request, you consent to Vitiligo Care storing and reviewing the provided details solely to evaluate your request and contact you regarding consultation scheduling.',
      },
      {
        heading: 'Optional Clinical Photographs',
        body: 'Uploading photographs during an online consultation request is completely optional. If you choose to share a photo, you confirm it is intended strictly for private clinical review and acknowledge that online image review may still require an in-person examination.',
      },
      {
        heading: 'Patient Stories & Testimonials',
        body: 'Any future patient videos, images, or written stories published on Vitiligo Care will be shared only with explicit, documented, revocable written consent from the patient or guardian.',
      },
    ],
  },
  'cancellation-and-refund-policy': {
    title: 'Cancellation and Refund Policy',
    updated: 'Editable Draft · Update fee and refund rules once payment workflows are enabled',
    sections: [
      {
        heading: 'Consultation Requests',
        body: 'No online payment is collected when submitting an appointment request through this website. Requests may be rescheduled or cancelled prior to confirmation at no charge.',
      },
      {
        heading: 'Confirmed In-Person & Online Appointments',
        body: '[Insert clinic-specific cancellation window, rescheduling policy, and refund timeline here before enabling paid bookings.]',
      },
      {
        heading: 'Procedure & Phototherapy Packages',
        body: '[Insert clinic policy regarding unused sessions, clinical deferral, and refunds here once finalised by clinic management.]',
      },
    ],
  },
  'medical-disclaimer': {
    title: 'Medical Disclaimer',
    updated: 'Important Clinical Notice',
    sections: [
      {
        heading: 'Educational Information Only',
        body: 'All articles, FAQs, treatment summaries, and chat replies from Vita – Your Skin Care Assistant are strictly for general educational purposes. Nothing on this website constitutes a medical diagnosis, prescription, or personalised treatment plan.',
      },
      {
        heading: 'No Guaranteed Outcomes',
        body: 'Vitiligo behaves differently for every person. Repigmentation speed, stability, and response to therapy depend on multiple individual factors. Vitiligo Care does not guarantee cures or specific outcomes.',
      },
      {
        heading: 'When to Seek Immediate Care',
        body: 'Always consult a qualified dermatologist for an accurate evaluation of skin changes. If you experience severe skin irritation, allergic reactions, or an urgent medical emergency, seek prompt in-person medical care.',
      },
    ],
  },
};

export const DEMO_STORIES = [
  {
    id: 'video-placeholder-1',
    type: 'Video Story Placeholder',
    title: 'Patient Video Story Slot — Pending Verified Consent',
    summary:
      'Reserved for a consented patient sharing their personal experience navigating vitiligo awareness and clinic follow-ups.',
    tag: 'Demo Placeholder · Not a real patient record',
  },
  {
    id: 'video-placeholder-2',
    type: 'Video Story Placeholder',
    title: 'Family Perspective Slot — Pending Verified Consent',
    summary:
      'Reserved for a family member or guardian reflecting on supportive care and open conversations around vitiligo.',
    tag: 'Demo Placeholder · Not a real patient record',
  },
  {
    id: 'written-placeholder-1',
    type: 'Written Review Placeholder',
    title: 'Genuine Written Experience — To Be Added',
    summary:
      'We do not publish fabricated reviews or invented outcomes. Verified written reflections will appear here only after explicit patient permission.',
    tag: 'Demo Placeholder',
  },
  {
    id: 'journey-placeholder-1',
    type: 'Treatment Journey Placeholder',
    title: 'Documented Care Timeline — To Be Added',
    summary:
      'Reserved for an educational journey timeline outlining assessment, stabilisation discussions, and realistic follow-up milestones with full consent.',
    tag: 'Demo Placeholder',
  },
];

/* ==========================================================================
   Patient & Clinical Gallery — Ethically Categorised
   - No invented patient names, ages, diagnoses, or vitiligo claims.
   - Anonymised dermatology progress photos are clearly labelled honestly.
   - Patient Journey intentionally stays empty until consented vitiligo photos
     are approved, demonstrating graceful empty-category handling.
   ========================================================================== */

export const PATIENT_GALLERY_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'patient-journey', label: 'Patient Journey' },
  { id: 'treatment-progress', label: 'Treatment Progress' },
  { id: 'awareness', label: 'Awareness' },
  { id: 'educational', label: 'Educational Images' },
];

export const PATIENT_GALLERY_ITEMS = [
  {
    id: 'clinical-progress-01',
    category: 'treatment-progress',
    categoryLabel: 'Treatment Progress',
    title: 'Clinical Dermatology Progress 01',
    caption:
      'Anonymised dermatology clinic record shared by Dr. Prateek Tiwari’s practice (general facial skin care — not a vitiligo case). Individual results vary.',
    alt: 'Anonymised clinical dermatology before and after progress record with eyes masked',
    src: clinicalProgressCase01Img,
    aspectMode: 'portrait',
    tone: '#EAE7DF',
    isLowRes: false,
  },
  {
    id: 'clinical-progress-02',
    category: 'treatment-progress',
    categoryLabel: 'Treatment Progress',
    title: 'Clinical Dermatology Progress 02',
    caption:
      'Anonymised multi-angle dermatology progress record (general skin care — not labelled as vitiligo). Always consult a qualified dermatologist for individual evaluation.',
    alt: 'Anonymised four-panel dermatology clinic progress collage with eyes covered',
    src: clinicalProgressCase02Img,
    aspectMode: 'square',
    tone: '#E6EAE2',
    isLowRes: false,
  },
  {
    id: 'awareness-vitiligo-press',
    category: 'awareness',
    categoryLabel: 'Awareness',
    title: 'World Vitiligo Day — Press Feature',
    caption:
      'Hindi newspaper feature covering Dr. Prateek Tiwari’s World Vitiligo Day awareness seminar: vitiligo is non-contagious and awareness supports early care. (Low-resolution scan — higher-res copy recommended.)',
    alt: 'Hindi press article about World Vitiligo Day awareness seminar by Dr. Prateek Tiwari',
    src: awarenessVitiligoPressImg,
    aspectMode: 'portrait',
    tone: '#ECE3D7',
    isLowRes: true,
  },
  {
    id: 'awareness-iadvl-01',
    category: 'awareness',
    categoryLabel: 'Awareness',
    title: 'Dermatology Public Awareness 01',
    caption:
      'IADVL public awareness visual encouraging timely consultation with a qualified dermatologist for persistent skin irritation. (Thumbnail resolution — higher-res artwork recommended.)',
    alt: 'IADVL public skin awareness graphic advising consultation with a qualified dermatologist',
    src: awarenessIadvlSkin01Img,
    aspectMode: 'portrait',
    tone: '#F5F1E9',
    isLowRes: true,
  },
  {
    id: 'educational-consultation-room',
    category: 'educational',
    categoryLabel: 'Educational Images',
    title: 'Evaluation & Consultation Space',
    caption:
      'Calm consultation setting dedicated to unhurried clinical history taking, examination, and patient education.',
    alt: 'Sunlit dermatology consultation room representing patient-centred clinical evaluation',
    src: heroConsultationImg,
    aspectMode: 'landscape',
    tone: '#F5F1E9',
    isLowRes: false,
  },
  {
    id: 'educational-gentle-skincare',
    category: 'educational',
    categoryLabel: 'Educational Images',
    title: 'Supportive Skin Barrier Care',
    caption:
      'Illustrative clinic aesthetic highlighting gentle skin-care habits alongside medical dermatology guidance.',
    alt: 'Minimalist skincare vessels on natural sandstone representing calm barrier care',
    src: skinCareStillLifeImg,
    aspectMode: 'landscape',
    tone: '#ECE3D7',
    isLowRes: false,
  },
  {
    id: 'educational-iadvl-acne',
    category: 'educational',
    categoryLabel: 'Educational Images',
    title: 'IADVL Awareness — Acne Care',
    caption:
      'Public dermatology education poster advising professional evaluation rather than unverified remedies. (Thumbnail resolution — higher-res copy recommended.)',
    alt: 'IADVL public dermatology education graphic about consulting a dermatologist',
    src: educationIadvlAcneImg,
    aspectMode: 'landscape',
    tone: '#EAE7DF',
    isLowRes: true,
  },
  {
    id: 'educational-iadvl-pcod',
    category: 'educational',
    categoryLabel: 'Educational Images',
    title: 'IADVL Awareness — Skin & Health',
    caption:
      'Public dermatology education poster promoting qualified specialist care for hormonal skin concerns. (Thumbnail resolution — higher-res copy recommended.)',
    alt: 'IADVL public awareness graphic about consulting a dermatologist for skin concerns',
    src: educationIadvlPcodImg,
    aspectMode: 'square',
    tone: '#FFFFFF',
    isLowRes: true,
  },
];
