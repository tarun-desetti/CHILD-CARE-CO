const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Initialize express app
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Connect to Database
connectDB().then(() => {
  // Auto-seed admin user and mock data if database is empty
  seedDatabase();
});

// Import Routes
const authRoutes = require('./routes/auth');
const appointmentRoutes = require('./routes/appointments');
const patientRoutes = require('./routes/patients');

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/patients', patientRoutes);

// Base route
app.get('/', (req, res) => {
  res.json({ message: 'Child Care Co. API is running...' });
});

// Seed Database function
async function seedDatabase() {
  try {
    const User = require('./models/User');
    const Appointment = require('./models/Appointment');
    const Patient = require('./models/Patient');

    const userCount = await User.countDocuments();
    if (userCount === 0) {
      console.log('Seeding Database...');

      // 1. Create Default Admin
      const admin = new User({
        username: 'Admin Tarun',
        email: 'admin@childcare.co',
        password: 'AdminPassword123!', // Hashed via pre-save hook
        role: 'admin'
      });
      await admin.save();

      // 2. Create Default Standard User
      const standardUser = new User({
        username: 'Jane Doe',
        email: 'user@childcare.co',
        password: 'UserPassword123!',
        role: 'user'
      });
      await standardUser.save();

      console.log('Default accounts created successfully:');
      console.log(' - Admin: admin@childcare.co / AdminPassword123!');
      console.log(' - User:  user@childcare.co / UserPassword123!');

      // 3. Create Sample Appointments
      const appointments = [
        {
          name: 'Aarav Sharma',
          email: 'aarav.sharma@example.com',
          date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days later
          department: 'Speech Therapy',
          phone: '9876543210',
          message: 'Needs guidance on speech articulation.',
          status: 'Approved'
        },
        {
          name: 'Ishaan Verma',
          email: 'ishaan@example.com',
          date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
          department: 'Behavioural Therapy',
          phone: '8765432109',
          message: 'Experiencing social anxiety in school.',
          status: 'Completed'
        },
        {
          name: 'Ananya Rao',
          email: 'ananya@example.com',
          date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days later
          department: 'Play Therapy',
          phone: '7654321098',
          message: 'Interactive session request.',
          status: 'Pending'
        },
        {
          name: 'Kabir Mehta',
          email: 'kabir@example.com',
          date: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // 1 day later
          department: 'Family Therapy',
          phone: '9988776655',
          message: 'Consultation session.',
          status: 'Cancelled'
        }
      ];

      for (const appData of appointments) {
        const appObj = new Appointment(appData);
        await appObj.save();

        // Find or create patient
        let patient = await Patient.findOne({ email: appObj.email.toLowerCase() });
        if (!patient) {
          patient = new Patient({
            name: appObj.name,
            email: appObj.email.toLowerCase(),
            phone: appObj.phone,
            therapiesEnrolled: [appObj.department],
            medicalNotes: `Patient joined for ${appObj.department}. Initial inquiry: "${appObj.message}"`
          });
        }
        patient.appointmentHistory.push(appObj._id);
        await patient.save();
      }

      console.log('Database seeded with sample appointments and patient records!');
    }
  } catch (error) {
    console.error('Error seeding database:', error);
  }
}

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
