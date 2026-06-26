const mongoose = require('mongoose');

const PatientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    index: true // Indexed for fast lookups
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    index: true // Indexed for fast lookups
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  dateOfBirth: {
    type: Date
  },
  medicalNotes: {
    type: String,
    default: ''
  },
  therapiesEnrolled: [{
    type: String
  }],
  appointmentHistory: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Appointment'
  }],
  status: {
    type: String,
    enum: ['Active', 'Discharged', 'Suspended'],
    default: 'Active'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Patient', PatientSchema);
