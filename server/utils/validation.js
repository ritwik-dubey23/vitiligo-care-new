import crypto from 'crypto';

export const ALLOWED_TIME_SLOTS = [
  '10:00 AM – 11:30 AM',
  '11:30 AM – 01:00 PM',
  '04:00 PM – 05:30 PM',
  '05:30 PM – 07:00 PM',
];

export function asCleanString(value, maxLength = 500) {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

export function asCleanMultiline(value, maxLength = 2000) {
  if (typeof value !== 'string') return '';
  return value.replace(/\r\n/g, '\n').trim().slice(0, maxLength);
}

export function normalizeIndianMobile(value) {
  if (typeof value === 'number' && Number.isFinite(value)) {
    value = String(Math.trunc(value));
  }
  if (typeof value !== 'string') return '';
  const digits = value.replace(/[\s\-+()]/g, '');
  if (digits.startsWith('91') && digits.length === 12) {
    return digits.slice(2);
  }
  if (digits.startsWith('0') && digits.length === 11) {
    return digits.slice(1);
  }
  return digits;
}

export function normalizeTimeSlot(value) {
  const cleaned = asCleanString(value, 40);
  if (!cleaned) return '';
  // Match slots regardless of whether a regular hyphen, en-dash, or em-dash was sent
  const canonical = cleaned.replace(/\s*[–—-]\s*/g, ' – ');
  return ALLOWED_TIME_SLOTS.includes(canonical) ? canonical : cleaned;
}

export function isValidMobile(digits) {
  return /^[6-9]\d{9}$/.test(digits);
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

export function isValidFutureOrTodayDate(dateStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  const parsed = new Date(y, m - 1, d);
  if (
    Number.isNaN(parsed.getTime()) ||
    parsed.getFullYear() !== y ||
    parsed.getMonth() !== m - 1 ||
    parsed.getDate() !== d
  ) {
    return false;
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return parsed >= today;
}

export function generateReferenceCode(prefix = 'VC') {
  const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  const randPart = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `${prefix}-${datePart}-${randPart}`;
}

export function validateAppointmentInput(body) {
  const errors = {};
  const fullName = asCleanString(body?.fullName, 120);
  const mobile = normalizeIndianMobile(body?.mobile);
  const ageNum =
    typeof body?.age === 'number' || (typeof body?.age === 'string' && body.age.trim() !== '')
      ? Number(body.age)
      : NaN;
  const city = asCleanString(body?.city, 100);
  const preferredDate = asCleanString(body?.preferredDate, 20);
  const preferredTimeSlot = normalizeTimeSlot(body?.preferredTimeSlot);
  const rawType = typeof body?.patientType === 'string' ? body.patientType.trim().toLowerCase() : '';
  const patientType = rawType === 'existing' ? 'existing' : rawType === 'new' ? 'new' : '';
  const concern = asCleanMultiline(body?.concern || '', 1000);

  if (fullName.length < 2) errors.fullName = 'Please enter your full name (at least 2 characters).';
  if (!isValidMobile(mobile)) errors.mobile = 'Please enter a valid 10-digit Indian mobile number.';
  if (!Number.isInteger(ageNum) || ageNum < 1 || ageNum > 120) {
    errors.age = 'Please enter a valid age between 1 and 120.';
  }
  if (city.length < 2) errors.city = 'Please enter your city.';
  if (!isValidFutureOrTodayDate(preferredDate)) {
    errors.preferredDate = 'Please select today or a future date.';
  }
  if (!ALLOWED_TIME_SLOTS.includes(preferredTimeSlot)) {
    errors.preferredTimeSlot = 'Please select one of the available clinic time slots.';
  }
  if (!patientType) errors.patientType = 'Please choose new or existing patient.';

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    data: { fullName, mobile, age: ageNum, city, preferredDate, preferredTimeSlot, patientType, concern },
  };
}

export function validateContactInput(body) {
  const errors = {};
  const fullName = asCleanString(body?.fullName ?? body?.name, 120);
  const phoneRaw = body?.phone ?? body?.mobile ?? '';
  const phone = normalizeIndianMobile(phoneRaw);
  const city = asCleanString(body?.city, 100);
  const email = asCleanString(body?.email || '', 160).toLowerCase();
  const subject = asCleanString(body?.subject || 'General Enquiry', 140) || 'General Enquiry';
  const message = asCleanMultiline(body?.message, 2000);

  if (fullName.length < 2) errors.fullName = 'Please enter your full name.';
  if (!isValidMobile(phone)) {
    errors.phone = 'Please enter a valid 10-digit Indian mobile number.';
  }
  if (city.length < 2) {
    errors.city = 'Please enter your city.';
  }
  if (email && !isValidEmail(email)) {
    errors.email = 'If provided, please enter a valid email address.';
  }
  if (message.length < 10) errors.message = 'Please write at least 10 characters in your message.';

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    data: { fullName, phone, city, email, subject, message },
  };
}

export function validateOnlineConsultationInput(body) {
  const errors = {};
  const fullName = asCleanString(body?.fullName, 120);
  const mobile = normalizeIndianMobile(body?.mobile);
  const email = asCleanString(body?.email, 160).toLowerCase();
  const ageNum =
    typeof body?.age === 'number' || (typeof body?.age === 'string' && body.age.trim() !== '')
      ? Number(body.age)
      : NaN;
  const city = asCleanString(body?.city, 100);
  const patchDuration = asCleanString(body?.patchDuration || '', 120);
  const affectedAreas = asCleanString(body?.affectedAreas || '', 300);
  const currentTreatments = asCleanMultiline(body?.currentTreatments || '', 500);
  const description = asCleanMultiline(body?.description, 2000);
  const consentAccepted =
    body?.consentAccepted === true ||
    body?.consentAccepted === 'true' ||
    body?.consentAccepted === 'on';

  if (fullName.length < 2) errors.fullName = 'Please enter your full name.';
  if (!isValidMobile(mobile)) errors.mobile = 'Please enter a valid 10-digit Indian mobile number.';
  if (!isValidEmail(email)) errors.email = 'Please enter a valid email address.';
  if (!Number.isInteger(ageNum) || ageNum < 1 || ageNum > 120) {
    errors.age = 'Please enter a valid age between 1 and 120.';
  }
  if (city.length < 2) errors.city = 'Please enter your city.';
  if (description.length < 10) {
    errors.description = 'Please share a brief description of your concern (at least 10 characters).';
  }
  if (!consentAccepted) {
    errors.consentAccepted = 'Please confirm consent for private medical review before submitting.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    data: {
      fullName,
      mobile,
      email,
      age: ageNum,
      city,
      patchDuration,
      affectedAreas,
      currentTreatments,
      description,
      consentAccepted,
    },
  };
}
