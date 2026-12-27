import { Appointment } from '../models/Appointment.js';
import { getDatabaseStatus, isUsingMongo } from '../config/db.js';
import { findLocalAppointment, saveLocalRecord } from '../utils/localStore.js';
import {
  generateReferenceCode,
  isValidMobile,
  normalizeIndianMobile,
  validateAppointmentInput,
  asCleanString,
} from '../utils/validation.js';

async function insertAppointmentInMongo(data) {
  let lastErr = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const created = await Appointment.create({
        referenceCode: generateReferenceCode('VC'),
        ...data,
        status: 'requested',
      });
      if (!created || !created._id) {
        throw new Error('MongoDB did not confirm insertion of the appointment document.');
      }
      return created.toObject();
    } catch (err) {
      lastErr = err;
      if (err?.code === 11000 && attempt === 0) {
        continue; // Retry once on rare reference code collision
      }
      throw err;
    }
  }
  throw lastErr;
}

export async function createAppointment(req, res, next) {
  try {
    const { isValid, errors, data } = validateAppointmentInput(req.body);
    if (!isValid) {
      return res.status(400).json({
        success: false,
        message: 'Please correct the highlighted fields and submit again.',
        errors,
      });
    }

    const dbStatus = getDatabaseStatus();
    if (dbStatus === 'mongodb_unavailable') {
      return res.status(503).json({
        success: false,
        message:
          'Our appointment database is temporarily unreachable. Please try again in a few moments.',
      });
    }

    if (process.env.NODE_ENV === 'production' && !isUsingMongo()) {
      return res.status(503).json({
        success: false,
        message:
          'Our appointment database is not configured yet. Please contact the clinic directly or try again shortly.',
      });
    }

    let savedRecord;
    let storageMode;

    if (isUsingMongo()) {
      savedRecord = await insertAppointmentInMongo(data);
      storageMode = 'mongodb';
    } else {
      savedRecord = saveLocalRecord('appointments', {
        referenceCode: generateReferenceCode('VC'),
        ...data,
        status: 'requested',
      });
      storageMode = 'local_preview';
    }

    return res.status(201).json({
      success: true,
      message:
        'Your consultation request has been received. Please note that submitting this request does not guarantee a confirmed appointment until our clinic team contacts you.',
      storageMode,
      data: {
        id: savedRecord._id ? String(savedRecord._id) : undefined,
        referenceCode: savedRecord.referenceCode,
        fullName: savedRecord.fullName,
        preferredDate: savedRecord.preferredDate,
        preferredTimeSlot: savedRecord.preferredTimeSlot,
        patientType: savedRecord.patientType,
        status: savedRecord.status,
        createdAt: savedRecord.createdAt,
      },
    });
  } catch (err) {
    next(err);
  }
}

export async function lookupAppointment(req, res, next) {
  try {
    const referenceCode = asCleanString(req.query?.referenceCode, 30).toUpperCase();
    const mobile = normalizeIndianMobile(req.query?.mobile);

    if (!referenceCode || !/^VC-[A-Z0-9-]+$/.test(referenceCode)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid appointment reference code (for example, VC-261226-ABC123).',
      });
    }
    if (!isValidMobile(mobile)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide the 10-digit mobile number used when submitting your request.',
      });
    }

    const dbStatus = getDatabaseStatus();
    if (dbStatus === 'mongodb_unavailable') {
      return res.status(503).json({
        success: false,
        message: 'The database is currently unavailable. Please try again later.',
      });
    }

    let found = null;
    if (isUsingMongo()) {
      found = await Appointment.findOne({ referenceCode, mobile })
        .select('referenceCode fullName preferredDate preferredTimeSlot patientType city status createdAt')
        .lean();
    } else {
      found = findLocalAppointment(referenceCode, mobile);
    }

    if (!found) {
      return res.status(404).json({
        success: false,
        message: 'No appointment request matched that reference code and mobile number.',
      });
    }

    return res.json({
      success: true,
      data: {
        referenceCode: found.referenceCode,
        fullName: found.fullName,
        preferredDate: found.preferredDate,
        preferredTimeSlot: found.preferredTimeSlot,
        patientType: found.patientType,
        city: found.city,
        status: found.status,
        createdAt: found.createdAt,
      },
    });
  } catch (err) {
    next(err);
  }
}
