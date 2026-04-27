const Appointment = require('../models/Appointment');
const Prescription = require('../models/Prescription');
const MedicalHistory = require('../models/MedicalHistory');
const User = require('../models/User');

// @desc    Get doctor dashboard stats
// @route   GET /api/doctor/dashboard
// @access  Private/Doctor
const getDashboardStats = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const todayAppointments = await Appointment.countDocuments({
      doctorId: req.user._id,
      appointmentDate: { $gte: today, $lt: tomorrow },
    });

    const upcomingAppointments = await Appointment.countDocuments({
      doctorId: req.user._id,
      appointmentDate: { $gte: tomorrow },
      status: { $in: ['confirmed', 'pending'] },
    });

    const completedConsultations = await Appointment.countDocuments({
      doctorId: req.user._id,
      status: 'completed',
    });

    const totalPatients = await Appointment.distinct('patientId', { doctorId: req.user._id });

    // Recent patients
    const recentAppointments = await Appointment.find({ doctorId: req.user._id })
      .sort({ appointmentDate: -1 })
      .limit(5)
      .populate('patientId', 'name email phone');

    res.json({
      todayAppointments,
      upcomingAppointments,
      completedConsultations,
      totalPatients: totalPatients.length,
      recentAppointments,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all appointments for doctor
// @route   GET /api/doctor/appointments
// @access  Private/Doctor
const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ doctorId: req.user._id })
      .populate('patientId', 'name email phone gender')
      .sort({ appointmentDate: -1 });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get today's appointments for doctor
// @route   GET /api/doctor/appointments/today
// @access  Private/Doctor
const getTodayAppointments = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const appointments = await Appointment.find({
      doctorId: req.user._id,
      appointmentDate: { $gte: today, $lt: tomorrow },
    })
      .populate('patientId', 'name email phone gender')
      .sort({ appointmentTime: 1 });

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get patient details (only if patient had appointment with this doctor)
// @route   GET /api/doctor/patients/:patientId
// @access  Private/Doctor
const getPatientDetails = async (req, res) => {
  try {
    // Check if patient has any appointment with this doctor
    const hasAppointment = await Appointment.findOne({
      doctorId: req.user._id,
      patientId: req.params.patientId,
    });

    if (!hasAppointment) {
      return res.status(403).json({ message: 'Not authorized to view this patient' });
    }

    const patient = await User.findById(req.params.patientId).select('-password');
    const medicalHistory = await MedicalHistory.find({ patientId: req.params.patientId })
      .populate('doctorId', 'name')
      .sort({ createdAt: -1 });
    const prescriptions = await Prescription.find({ patientId: req.params.patientId })
      .populate('doctorId', 'name')
      .sort({ createdAt: -1 });

    res.json({ patient, medicalHistory, prescriptions });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a prescription
// @route   POST /api/doctor/prescriptions
// @access  Private/Doctor
const createPrescription = async (req, res) => {
  try {
    const { appointmentId, patientId, diagnosis, symptoms, medicines, advice, followUpDate, doctorNotes } = req.body;

    const prescription = await Prescription.create({
      appointmentId,
      patientId,
      doctorId: req.user._id,
      diagnosis,
      symptoms,
      medicines,
      advice,
      followUpDate,
      doctorNotes,
    });

    // Update appointment status to completed
    await Appointment.findByIdAndUpdate(appointmentId, { status: 'completed' });

    // Add to Medical History
    await MedicalHistory.create({
      patientId,
      doctorId: req.user._id,
      appointmentId,
      diagnosis,
      symptoms,
      treatmentSummary: advice,
      prescriptionId: prescription._id,
    });

    res.status(201).json(prescription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all prescriptions written by doctor
// @route   GET /api/doctor/prescriptions
// @access  Private/Doctor
const getPrescriptions = async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ doctorId: req.user._id })
      .populate('patientId', 'name email')
      .sort({ createdAt: -1 });
    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Mark appointment as completed
// @route   PUT /api/doctor/appointments/:id/complete
// @access  Private/Doctor
const completeAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment || appointment.doctorId.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Appointment not found or not authorized' });
    }

    appointment.status = 'completed';
    const updatedAppointment = await appointment.save();
    res.json(updatedAppointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDashboardStats,
  getAppointments,
  getTodayAppointments,
  getPatientDetails,
  createPrescription,
  getPrescriptions,
  completeAppointment,
};
