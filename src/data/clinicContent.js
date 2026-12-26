import heroConsultationImg from '../assets/images/hero_clinic_consultation_1798301189170.jpg';
import medicalDeskImg from '../assets/images/medical_management_desk_1798301191450.jpg';
import phototherapySuiteImg from '../assets/images/phototherapy_suite_1798301191229.jpg';
import ujjainReceptionImg from '../assets/images/ujjain_clinic_reception_1798301191862.jpg';
import skinCareStillLifeImg from '../assets/images/compassionate_skin_care_1798301191078.jpg';

export const CLINIC_IMAGES = {
  heroConsultation: heroConsultationImg,
  medicalDesk: medicalDeskImg,
  phototherapySuite: phototherapySuiteImg,
  ujjainReception: ujjainReceptionImg,
  skinCareStillLife: skinCareStillLifeImg,
};

export const CLINIC_INFO = {
  brandName: 'Vitiligo Care',
  tagline: 'Dedicated Vitiligo Care | Expert Guidance. Personalised Care. Continued Support.',
  city: 'Ujjain',
  state: 'Madhya Pradesh',
  country: 'India',
  addressPlaceholder: '[Clinic Street Address Placeholder], Near [Landmark], Ujjain, Madhya Pradesh – [PIN Code]',
  phonePlaceholder: '+91 [Phone Number Placeholder]',
  whatsappPlaceholder: '+91 [WhatsApp Number Placeholder]',
  emailPlaceholder: '[clinic-email@example.com]',
  timings: [
    { days: 'Monday – Saturday', hours: '10:00 AM – 01:00 PM · 04:00 PM – 07:00 PM (Placeholder)' },
    { days: 'Sunday', hours: 'Closed (By prior intimation only)' },
  ],
};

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
    image: CLINIC_IMAGES.medicalDesk,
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
    image: CLINIC_IMAGES.phototherapySuite,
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
    image: CLINIC_IMAGES.skinCareStillLife,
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
    image: CLINIC_IMAGES.heroConsultation,
    imageAlt: 'Sunlit calm dermatology consultation room for thorough treatment evaluation',
  },
];

export const DOCTOR_PLACEHOLDERS = [
  {
    id: 'lead-dermatologist',
    namePlaceholder: '[Doctor Name Placeholder], Lead Consultant',
    rolePlaceholder: 'Consultant Dermatologist (Vitiligo Focus)',
    qualificationsPlaceholder: '[MBBS, MD / DNB Dermatology — Placeholder]',
    registrationPlaceholder: 'State Medical Council Reg. No.: [Placeholder]',
    experiencePlaceholder: '[X]+ Years Clinical Experience (Placeholder)',
    specialisation: 'Vitiligo assessment, medical stabilisation, phototherapy guidance, and long-term follow-up.',
    bioPlaceholder:
      'Detailed profile, verified qualifications, medical council registration number, and clinical training will be published here once confirmed by the clinic.',
    languagesPlaceholder: '[English, Hindi — Placeholder]',
  },
  {
    id: 'associate-clinician',
    namePlaceholder: '[Associate Specialist Placeholder]',
    rolePlaceholder: 'Dermatology Associate / Phototherapy Coordinator',
    qualificationsPlaceholder: '[Verified Qualification Placeholder]',
    registrationPlaceholder: 'Registration No.: [Placeholder]',
    experiencePlaceholder: '[Experience Placeholder]',
    specialisation: 'Patient education, phototherapy session coordination, and ongoing care support.',
    bioPlaceholder:
      'This profile slot is reserved for an additional qualified clinician or specialist joining Vitiligo Care Ujjain. No placeholder credentials represent a real individual.',
    languagesPlaceholder: '[Languages Placeholder]',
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
