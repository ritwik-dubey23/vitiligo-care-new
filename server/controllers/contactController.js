import { ContactEnquiry } from '../models/ContactEnquiry.js';
import { getDatabaseStatus, isUsingMongo } from '../config/db.js';
import { saveLocalRecord } from '../utils/localStore.js';
import { generateReferenceCode, validateContactInput } from '../utils/validation.js';

async function insertContactInMongo(data) {
  let lastErr = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const created = await ContactEnquiry.create({
        referenceCode: generateReferenceCode('ENQ'),
        ...data,
        status: 'received',
      });
      if (!created || !created._id) {
        throw new Error('MongoDB did not confirm insertion of the contact enquiry.');
      }
      return created.toObject();
    } catch (err) {
      lastErr = err;
      if (err?.code === 11000 && attempt === 0) {
        continue;
      }
      throw err;
    }
  }
  throw lastErr;
}

export async function createContactEnquiry(req, res, next) {
  try {
    const { isValid, errors, data } = validateContactInput(req.body);
    if (!isValid) {
      return res.status(400).json({
        success: false,
        message: 'Please review the highlighted fields and try again.',
        errors,
      });
    }

    const dbStatus = getDatabaseStatus();
    if (dbStatus === 'mongodb_unavailable') {
      return res.status(503).json({
        success: false,
        message: 'Our enquiry database is temporarily unreachable. Please try again shortly.',
      });
    }

    if (process.env.NODE_ENV === 'production' && !isUsingMongo()) {
      return res.status(503).json({
        success: false,
        message: 'Our enquiry service is not configured yet. Please try again shortly.',
      });
    }

    let savedRecord;
    let storageMode;

    if (isUsingMongo()) {
      savedRecord = await insertContactInMongo(data);
      storageMode = 'mongodb';
    } else {
      savedRecord = saveLocalRecord('contacts', {
        referenceCode: generateReferenceCode('ENQ'),
        ...data,
        status: 'received',
      });
      storageMode = 'local_preview';
    }

    return res.status(201).json({
      success: true,
      message:
        'Thank you for reaching out to Vitiligo Care. Your enquiry has been saved successfully and our clinic team will respond shortly.',
      storageMode,
      data: {
        id: savedRecord._id ? String(savedRecord._id) : undefined,
        referenceCode: savedRecord.referenceCode,
        subject: savedRecord.subject,
        city: savedRecord.city,
        createdAt: savedRecord.createdAt,
      },
    });
  } catch (err) {
    next(err);
  }
}
