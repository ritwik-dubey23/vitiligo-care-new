import mongoose from 'mongoose';

const onlineConsultationSchema = new mongoose.Schema(
  {
    referenceCode: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
    },
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: 2,
      maxlength: 120,
    },
    mobile: {
      type: String,
      required: [true, 'Mobile number is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      trim: true,
      lowercase: true,
      maxlength: 160,
    },
    age: {
      type: Number,
      required: [true, 'Age is required'],
      min: 1,
      max: 120,
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
      maxlength: 100,
    },
    patchDuration: {
      type: String,
      trim: true,
      maxlength: 120,
      default: '',
    },
    affectedAreas: {
      type: String,
      trim: true,
      maxlength: 300,
      default: '',
    },
    currentTreatments: {
      type: String,
      trim: true,
      maxlength: 500,
      default: '',
    },
    description: {
      type: String,
      required: [true, 'Brief description is required'],
      trim: true,
      minlength: 10,
      maxlength: 2000,
    },
    // Stored strictly in private server storage outside public/dist
    photoStoredName: {
      type: String,
      default: null,
    },
    photoMimeType: {
      type: String,
      default: null,
    },
    photoSizeBytes: {
      type: Number,
      default: null,
    },
    consentAccepted: {
      type: Boolean,
      required: true,
    },
    status: {
      type: String,
      enum: ['received', 'under_review', 'follow_up_scheduled'],
      default: 'received',
    },
  },
  {
    timestamps: true,
    collection: 'onlineconsultations',
  }
);

export const OnlineConsultation =
  mongoose.models.OnlineConsultation ||
  mongoose.model('OnlineConsultation', onlineConsultationSchema);
