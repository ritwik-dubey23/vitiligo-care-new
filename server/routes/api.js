import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { getDatabaseStatus, getConnectedDatabaseName } from '../config/db.js';
import { getAssistantStatus } from '../services/geminiService.js';
import {
  createAppointment,
  lookupAppointment,
} from '../controllers/appointmentController.js';
import { createContactEnquiry } from '../controllers/contactController.js';
import { createOnlineConsultation } from '../controllers/onlineConsultationController.js';
import {
  handleVitaChat,
  handleVitaChatStream,
  handleVitaFeedback,
} from '../controllers/chatController.js';
import { privatePhotoUpload } from '../middleware/upload.js';

const router = Router();

const formLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many submissions from this device. Please wait a few minutes and try again.',
  },
});

const chatLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'You have sent several messages in a short time. Please pause briefly and try again.',
  },
});

router.get('/health', (_req, res) => {
  const aiStatus = getAssistantStatus();
  res.json({
    success: true,
    status: 'ok',
    database: getDatabaseStatus(),
    databaseName: getConnectedDatabaseName(),
    assistantConfigured: aiStatus.anyConfigured,
    assistantProviders: aiStatus,
  });
});

// Appointments
router.post('/appointments', formLimiter, createAppointment);
router.get('/appointments/lookup', formLimiter, lookupAppointment);

// Contact enquiries
router.post('/contacts', formLimiter, createContactEnquiry);

// Online consultation requests (optional private photo upload)
router.post(
  '/online-consultations',
  formLimiter,
  privatePhotoUpload.single('photo'),
  createOnlineConsultation
);

// Vita AI Skin Care Assistant (Gemini backend proxy — streaming & non-streaming)
router.post('/chat', chatLimiter, handleVitaChat);
router.post('/chat/stream', chatLimiter, handleVitaChatStream);
router.post('/chat/feedback', chatLimiter, handleVitaFeedback);

export default router;
