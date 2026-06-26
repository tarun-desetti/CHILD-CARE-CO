const express = require('express');
const router = express.Router();
const Patient = require('../models/Patient');
const Appointment = require('../models/Appointment');
const User = require('../models/User');
const { verifyToken, verifyAdmin } = require('../middleware/auth');

// @route   GET /api/patients/stats/summary
// @desc    Get dashboard statistics summary (Admin)
// @access  Private/Admin
router.get('/stats/summary', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const totalAppointments = await Appointment.countDocuments();
    const totalPatients = await Patient.countDocuments();
    const totalUsers = await User.countDocuments({ role: 'user' });

    // Status counts
    const pendingCount = await Appointment.countDocuments({ status: 'Pending' });
    const approvedCount = await Appointment.countDocuments({ status: 'Approved' });
    const completedCount = await Appointment.countDocuments({ status: 'Completed' });
    const cancelledCount = await Appointment.countDocuments({ status: 'Cancelled' });

    // Aggregation for department breakdown
    const departmentStats = await Appointment.aggregate([
      { $group: { _id: '$department', count: { $sum: 1 } } }
    ]);

    // Monthly appointment trend (last 6 months)
    const monthlyStats = await Appointment.aggregate([
      {
        $group: {
          _id: {
            year: { $year: '$date' },
            month: { $month: '$date' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': -1, '_id.month': -1 } },
      { $limit: 6 }
    ]);

    res.json({
      totals: {
        appointments: totalAppointments,
        patients: totalPatients,
        users: totalUsers
      },
      status: {
        Pending: pendingCount,
        Approved: approvedCount,
        Completed: completedCount,
        Cancelled: cancelledCount
      },
      departments: departmentStats.map(item => ({
        name: item._id || 'General',
        value: item.count
      })),
      monthlyTrends: monthlyStats.map(item => ({
        month: `${item._id.year}-${item._id.month.toString().padStart(2, '0')}`,
        appointments: item.count
      })).reverse()
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error generating stats' });
  }
});

// @route   GET /api/patients
// @desc    Get all patient records (Admin, supports search indexing)
// @access  Private/Admin
router.get('/', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};

    if (search) {
      // Search matches name or email using index for fast lookups
      query = {
        $or: [
          { name: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } }
        ]
      };
    }

    const patients = await Patient.find(query)
      .populate('appointmentHistory')
      .sort({ name: 1 });

    res.json(patients);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching patient records' });
  }
});

// @route   GET /api/patients/:id
// @desc    Get a single patient record by ID (Admin)
// @access  Private/Admin
router.get('/:id', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id).populate('appointmentHistory');
    if (!patient) {
      return res.status(404).json({ message: 'Patient record not found' });
    }
    res.json(patient);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching patient' });
  }
});

// @route   PUT /api/patients/:id
// @desc    Update a patient record (Admin)
// @access  Private/Admin
router.put('/:id', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { medicalNotes, status, dateOfBirth } = req.body;

    let patient = await Patient.findById(req.params.id);
    if (!patient) {
      return res.status(404).json({ message: 'Patient record not found' });
    }

    if (medicalNotes !== undefined) patient.medicalNotes = medicalNotes;
    if (status) patient.status = status;
    if (dateOfBirth) patient.dateOfBirth = dateOfBirth;

    await patient.save();
    res.json(patient);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error updating patient record' });
  }
});

module.exports = router;
