const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');
const Patient = require('../models/Patient');
const { verifyToken, verifyAdmin } = require('../middleware/auth');

// @route   POST /api/appointments
// @desc    Create a new appointment & link to patient record
// @access  Public
router.post('/', async (req, res) => {
  try {
    const { name, email, date, department, phone, message } = req.body;

    if (!name || !email || !date || !department || !phone) {
      return res.status(400).json({ message: 'Please enter all required fields' });
    }

    // Create the appointment
    const newAppointment = new Appointment({
      name,
      email,
      date,
      department,
      phone,
      message
    });

    const appointment = await newAppointment.save();

    // Referential Integrity check/link: Find or create patient by email
    let patient = await Patient.findOne({ email: email.toLowerCase() });
    if (!patient) {
      patient = new Patient({
        name,
        email: email.toLowerCase(),
        phone,
        therapiesEnrolled: [department]
      });
    } else {
      // Add department to therapies if not already present
      if (!patient.therapiesEnrolled.includes(department)) {
        patient.therapiesEnrolled.push(department);
      }
      // Ensure name and phone are updated
      patient.name = name;
      patient.phone = phone;
    }

    // Link appointment ID in patient history
    patient.appointmentHistory.push(appointment._id);
    await patient.save();

    res.status(201).json({ appointment, patient });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error booking appointment' });
  }
});

// @route   GET /api/appointments
// @desc    Get all appointments (Admin)
// @access  Private/Admin
router.get('/', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ date: 1 });
    res.json(appointments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching appointments' });
  }
});

// @route   PUT /api/appointments/:id
// @desc    Update appointment status/details (Admin)
// @access  Private/Admin
router.put('/:id', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { status, date, department, message } = req.body;

    let appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    if (status) appointment.status = status;
    if (date) appointment.date = date;
    if (department) appointment.department = department;
    if (message) appointment.message = message;

    await appointment.save();
    res.json(appointment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error updating appointment' });
  }
});

// @route   DELETE /api/appointments/:id
// @desc    Delete appointment (Admin)
// @access  Private/Admin
router.delete('/:id', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Remove appointment reference from associated Patient
    await Patient.updateOne(
      { email: appointment.email.toLowerCase() },
      { $pull: { appointmentHistory: appointment._id } }
    );

    await appointment.deleteOne();
    res.json({ message: 'Appointment removed' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error deleting appointment' });
  }
});

module.exports = router;
