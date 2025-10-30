import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    phone: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      trim: true
    },
    date: {
      type: Date,
      required: true,
      validate: {
        validator: value => value >= new Date().setHours(0, 0, 0, 0),
        message: 'appointment date must be today or in the future'
      }
    },
    type: {
      type: String,
      required: true,
      enum: ['ivf', 'iui', 'consultation', 'followup']
    },
    message: {
      type: String,
      trim: true
    }
  },
  { timestamps: true }
);

export default mongoose.model('appointment', appointmentSchema);