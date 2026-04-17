const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');
const User = require('../models/User');
const DoctorProfile = require('../models/DoctorProfile');
const PatientProfile = require('../models/PatientProfile');
const Appointment = require('../models/Appointment');
const Prescription = require('../models/Prescription');
const MedicalHistory = require('../models/MedicalHistory');
const connectDB = require('../config/db');

dotenv.config({ path: '.env' });

// Use connection from db.js but since this is standalone script, we connect here manually too just in case
mongoose.connect(process.env.MONGO_URI);

const importData = async () => {
  try {
    await User.deleteMany();
    await DoctorProfile.deleteMany();
    await PatientProfile.deleteMany();
    await Appointment.deleteMany();
    await Prescription.deleteMany();
    await MedicalHistory.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const password = await bcrypt.hash('Admin@123', salt);

    // Create Admin
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@healthbridge.com',
      password,
      phone: '1234567890',
      role: 'admin',
    });

    // Create Doctors
    const docsData = [
      { name: 'Dr. John Cardiologist', email: 'cardio@healthbridge.com', specialization: 'Cardiology' },
      { name: 'Dr. Sarah Dermatologist', email: 'derma@healthbridge.com', specialization: 'Dermatology' },
      { name: 'Dr. Mark General', email: 'general@healthbridge.com', specialization: 'General Physician' },
    ];

    const doctors = [];
    for (let doc of docsData) {
      const createdDoc = await User.create({
        name: doc.name,
        email: doc.email,
        password: await bcrypt.hash('Doctor@123', salt),
        role: 'doctor',
        phone: '9876543210',
      });
      await DoctorProfile.create({
        userId: createdDoc._id,
        specialization: doc.specialization,
        department: doc.specialization,
        experience: '5 Years',
        consultationFee: 500,
        availabilitySlots: ['10:00 AM - 12:00 PM', '02:00 PM - 04:00 PM'],
      });
      doctors.push(createdDoc);
    }

    // Create Patients
    const patients = [];
    for (let i = 1; i <= 5; i++) {
      const createdPatient = await User.create({
        name: `Patient ${i}`,
        email: `patient${i}@test.com`,
        password: await bcrypt.hash('Patient@123', salt),
        role: 'patient',
        phone: `123123123${i}`,
      });
      await PatientProfile.create({
        userId: createdPatient._id,
        bloodGroup: 'O+',
      });
      patients.push(createdPatient);
    }

    // Create some appointments
    const appointment1 = await Appointment.create({
      patientId: patients[0]._id,
      doctorId: doctors[0]._id,
      appointmentDate: new Date(),
      appointmentTime: '10:00 AM',
      reasonForVisit: 'Chest pain',
      status: 'completed',
    });

    const appointment2 = await Appointment.create({
      patientId: patients[1]._id,
      doctorId: doctors[1]._id,
      appointmentDate: new Date(),
      appointmentTime: '11:00 AM',
      reasonForVisit: 'Skin rash',
      status: 'pending',
    });

    // Create prescription for completed appointment
    await Prescription.create({
      appointmentId: appointment1._id,
      patientId: patients[0]._id,
      doctorId: doctors[0]._id,
      diagnosis: 'Mild Angina',
      medicines: [
        { medicineName: 'Aspirin', dosage: '75mg', frequency: 'Once a day', duration: '30 days' },
      ],
      advice: 'Rest and avoid heavy lifting.',
    });

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await User.deleteMany();
    await DoctorProfile.deleteMany();
    await PatientProfile.deleteMany();
    await Appointment.deleteMany();
    await Prescription.deleteMany();
    await MedicalHistory.deleteMany();

    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
