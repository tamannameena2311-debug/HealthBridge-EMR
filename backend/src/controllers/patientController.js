const User = require('../models/User');
const DoctorProfile = require('../models/DoctorProfile');
const Appointment = require('../models/Appointment');
const Prescription = require('../models/Prescription');
const MedicalHistory = require('../models/MedicalHistory');
const LabReport = require('../models/LabReport');

// @desc    Get patient dashboard stats
// @route   GET /api/patient/dashboard
// @access  Private/Patient
const getDashboardStats = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcomingAppointments = await Appointment.find({
      patientId: req.user._id,
      appointmentDate: { $gte: today },
      status: { $in: ['pending', 'confirmed'] },
    }).populate('doctorId', 'name').sort({ appointmentDate: 1 }).limit(3);

    const recentPrescriptions = await Prescription.find({ patientId: req.user._id })
      .populate('doctorId', 'name')
      .sort({ createdAt: -1 })
      .limit(3);

    const recentLabReports = await LabReport.find({ patientId: req.user._id })
      .sort({ uploadedAt: -1 })
      .limit(3);

    const totalAppointments = await Appointment.countDocuments({ patientId: req.user._id });

    res.json({
      upcomingAppointments,
      recentPrescriptions,
      recentLabReports,
      totalAppointments,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get list of available doctors
// @route   GET /api/patient/doctors
// @access  Private/Patient
const getDoctors = async (req, res) => {
  try {
    const doctors = await User.find({ role: 'doctor', isActive: true }).select('name email phone');
    const doctorProfiles = await DoctorProfile.find({ status: 'active' }).populate('userId', 'name email phone');
    res.json(doctorProfiles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Book an appointment
// @route   POST /api/patient/appointments
// @access  Private/Patient
const bookAppointment = async (req, res) => {
  try {
    const { doctorId, appointmentDate, appointmentTime, reasonForVisit } = req.body;

    const appointment = await Appointment.create({
      patientId: req.user._id,
      doctorId,
      appointmentDate,
      appointmentTime,
      reasonForVisit,
      createdBy: req.user._id,
    });

    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all appointments for patient
// @route   GET /api/patient/appointments
// @access  Private/Patient
const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ patientId: req.user._id })
      .populate('doctorId', 'name email phone')
      .sort({ appointmentDate: -1 });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Cancel appointment
// @route   PUT /api/patient/appointments/:id/cancel
// @access  Private/Patient
const cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment || appointment.patientId.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Appointment not found or not authorized' });
    }

    if (appointment.status === 'completed') {
      return res.status(400).json({ message: 'Cannot cancel a completed appointment' });
    }

    appointment.status = 'cancelled';
    const updatedAppointment = await appointment.save();

    res.json(updatedAppointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get prescriptions for patient
// @route   GET /api/patient/prescriptions
// @access  Private/Patient
const getPrescriptions = async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ patientId: req.user._id })
      .populate('doctorId', 'name email')
      .sort({ createdAt: -1 });
    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get medical history
// @route   GET /api/patient/medical-history
// @access  Private/Patient
const getMedicalHistory = async (req, res) => {
  try {
    const history = await MedicalHistory.find({ patientId: req.user._id })
      .populate('doctorId', 'name')
      .sort({ createdAt: -1 });
    res.json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Upload lab report
// @route   POST /api/patient/lab-reports
// @access  Private/Patient
const uploadLabReport = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a file' });
    }

    const { reportName, reportType, appointmentId, notes } = req.body;

    // Use absolute URL or relative path for fileUrl
    // E.g., /uploads/filename.pdf
    const fileUrl = `/uploads/${req.file.filename}`;

    const report = await LabReport.create({
      patientId: req.user._id,
      appointmentId: appointmentId || null,
      reportName,
      reportType,
      fileUrl,
      notes,
      uploadedBy: req.user._id,
    });

    res.status(201).json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get lab reports
// @route   GET /api/patient/lab-reports
// @access  Private/Patient
const getLabReports = async (req, res) => {
  try {
    const reports = await LabReport.find({ patientId: req.user._id }).sort({ uploadedAt: -1 });
    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDashboardStats,
  getDoctors,
  bookAppointment,
  getAppointments,
  cancelAppointment,
  getPrescriptions,
  getMedicalHistory,
  uploadLabReport,
  getLabReports,
};
