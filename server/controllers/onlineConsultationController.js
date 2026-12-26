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
        message: 'Our online consultation database is temporarily unreachable. Please try again later.',
      });
    }

    const referenceCode = generateReferenceCode('ONL');
    const payload = {
      referenceCode,
      ...data,
      photoStoredName: req.file ? req.file.filename : null,
      photoMimeType: req.file ? req.file.mimetype : null,
      photoSizeBytes: req.file ? req.file.size : null,
      status: 'received',
    };

    let savedRecord;
    let storageMode;

    if (isUsingMongo()) {
      const created = await OnlineConsultation.create(payload);
      savedRecord = created.toObject();
      storageMode = 'mongodb';
    } else {
      savedRecord = saveLocalRecord('onlineConsultations', payload);
      storageMode = 'local_preview';
    }

    return res.status(201).json({
      success: true,
      message:
        'Your online consultation request has been submitted privately. Please remember that online requests are subject to doctor review and some conditions require an in-person clinical examination.',
      storageMode,
      data: {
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
