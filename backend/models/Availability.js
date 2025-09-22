import mongoose from 'mongoose';

const timeSlotSchema = new mongoose.Schema({
  start: {
    type: String,
    required: true,
    match: [/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Please provide a valid time format']
  },
  end: {
    type: String,
    required: true,
    match: [/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Please provide a valid time format']
  }
});

const availabilitySchema = new mongoose.Schema({
  providerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  Monday: {
    available: { type: Boolean, default: true },
    slots: [timeSlotSchema]
  },
  Tuesday: {
    available: { type: Boolean, default: true },
    slots: [timeSlotSchema]
  },
  Wednesday: {
    available: { type: Boolean, default: true },
    slots: [timeSlotSchema]
  },
  Thursday: {
    available: { type: Boolean, default: true },
    slots: [timeSlotSchema]
  },
  Friday: {
    available: { type: Boolean, default: true },
    slots: [timeSlotSchema]
  },
  Saturday: {
    available: { type: Boolean, default: false },
    slots: [timeSlotSchema]
  },
  Sunday: {
    available: { type: Boolean, default: false },
    slots: [timeSlotSchema]
  },
  exceptions: [{
    date: Date,
    available: Boolean,
    slots: [timeSlotSchema]
  }]
});

export default mongoose.model('Availability', availabilitySchema);