import fs from 'fs';
import { OnlineConsultation } from '../models/OnlineConsultation.js';
import { getDatabaseStatus, isUsingMongo } from '../config/db.js';
import { saveLocalRecord } from '../utils/localStore.js';
import {
  generateReferenceCode,
  validateOnlineConsultationInput,
} from '../utils/validation.js';

function removeUploadedFileSafely(file) {
  if (file?.path && fs.existsSync(file.path)) {
    try {
      fs.unlinkSync(file.path);
    } catch {
      // Ignore cleanup errors
    }
  }
}

async function insertOnlineConsultationInMongo(payload) {
  let lastErr = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const created = await OnlineConsultation.create({
        ...payload,
        referenceCode: generateReferenceCode('ONL'),
      });
      if (!created || !created._id) {
        throw new Error('MongoDB did not confirm insertion of the online consultation request.');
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

export async function createOnlineConsultation(req, res, next) {
  try {
    const { isValid, errors, data } = validateOnlineConsultationInput(req.body);
    if (!isValid) {
      removeUploadedFileSafely(req.file);
      return res.status(400).json({
        success: false,
        message: 'Please review the highlighted fields before submitting your online consultation request.',
        errors,
      });
    }

    const dbStatus = getDatabaseStatus();
    if (dbStatus === 'mongodb_unavailable') {
      removeUploadedFileSafely(req.file);
      return res.status(503).json({
        success: false,
        message: 'Our online consultation database is temporarily unreachable. Please try again shortly.',
      });
    }

    if (process.env.NODE_ENV === 'production' && !isUsingMongo()) {
      removeUploadedFileSafely(req.file);
      return res.status(503).json({
        success: false,
        message: 'Our online consultation database is not configured yet. Please try again shortly.',
      });
    }

    const payload = {
      ...data,
      photoStoredName: req.file ? req.file.filename : null,
      photoMimeType: req.file ? req.file.mimetype : null,
      photoSizeBytes: req.file ? req.file.size : null,
      status: 'received',
    };

    let savedRecord;
    let storageMode;

    if (isUsingMongo()) {
      savedRecord = await insertOnlineConsultationInMongo(payload);
      storageMode = 'mongodb';
    } else {
      savedRecord = saveLocalRecord('onlineConsultations', {
        referenceCode: generateReferenceCode('ONL'),
        ...payload,
      });
      storageMode = 'local_preview';
    }

    return res.status(201).json({
      success: true,
      message:
        'Your online consultation request has been submitted successfully. Our clinic team will review it privately and contact you; some conditions require an in-person examination.',
      storageMode,
      data: {
        id: savedRecord._id ? String(savedRecord._id) : undefined,
        referenceCode: savedRecord.referenceCode,
        fullName: savedRecord.fullName,
        photoReceived: Boolean(savedRecord.photoStoredName),
        status: savedRecord.status,
        createdAt: savedRecord.createdAt,
      },
    });
  } catch (err) {
    removeUploadedFileSafely(req.file);
    next(err);
  }
}
