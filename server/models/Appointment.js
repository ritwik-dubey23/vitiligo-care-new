import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema(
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
    preferredDate: {
      type: String,
      required: [true, 'Preferred date is required'],
      trim: true,
    },
    preferredTimeSlot: {
      type: String,
      required: [true, 'Preferred time slot is required'],
      enum: [
        '10:00 AM – 11:30 AM',
        '11:30 AM – 01:00 PM',
        '04:00 PM – 05:30 PM',
        '05:30 PM – 07:00 PM',
      ],
    },
    patientType: {
      type: String,
      required: true,
      enum: ['new', 'existing'],
      default: 'new',
    },
    concern: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: '',
    },
    status: {
      type: String,
      enum: ['requested', 'pending_confirmation', 'confirmed', 'cancelled'],
      default: 'requested',
    },
  },
  {
    timestamps: true,
    collection: 'appointments',
  }
);

export const Appointment =
  mongoose.models.Appointment || mongoose.model('Appointment', appointmentSchema);
