import mongoose from 'mongoose';

const contactEnquirySchema = new mongoose.Schema(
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
    email: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: 160,
      default: '',
    },
    phone: {
      type: String,
      required: [true, 'Mobile number is required'],
      trim: true,
      maxlength: 20,
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
      maxlength: 100,
    },
    subject: {
      type: String,
      trim: true,
      maxlength: 140,
      default: 'General Enquiry',
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      trim: true,
      minlength: 10,
      maxlength: 2000,
    },
    status: {
      type: String,
      enum: ['received', 'responded'],
      default: 'received',
    },
  },
  {
    timestamps: true,
    collection: 'contacts',
  }
);

export const ContactEnquiry =
  mongoose.models.ContactEnquiry ||
  mongoose.model('ContactEnquiry', contactEnquirySchema);
