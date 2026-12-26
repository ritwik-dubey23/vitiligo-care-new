import { ContactEnquiry } from '../models/ContactEnquiry.js';
import { getDatabaseStatus, isUsingMongo } from '../config/db.js';
import { saveLocalRecord } from '../utils/localStore.js';
import { generateReferenceCode, validateContactInput } from '../utils/validation.js';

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
        message: 'Our enquiry service is temporarily unavailable. Please try again later.',
      });
    }

    const referenceCode = generateReferenceCode('ENQ');
    const payload = {
      referenceCode,
      ...data,
      status: 'received',
    };

    let savedRecord;
    let storageMode;

    if (isUsingMongo()) {
      const created = await ContactEnquiry.create(payload);
      savedRecord = created.toObject();
      storageMode = 'mongodb';
    } else {
      savedRecord = saveLocalRecord('contacts', payload);
      storageMode = 'local_preview';
    }

    return res.status(201).json({
      success: true,
      message:
        'Thank you for reaching out to Vitiligo Care. Your enquiry has been recorded and our clinic team will respond once contact details are active.',
      storageMode,
      data: {
        referenceCode: savedRecord.referenceCode,
        subject: savedRecord.subject,
        createdAt: savedRecord.createdAt,
      },
    });
  } catch (err) {
    next(err);
  }
}
