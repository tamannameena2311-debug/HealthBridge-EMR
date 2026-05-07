const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getDoctors,
  bookAppointment,
  getAppointments,
  cancelAppointment,
  getPrescriptions,
  getMedicalHistory,
  uploadLabReport,
  getLabReports,
} = require('../controllers/patientController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.use(protect);
router.use(authorizeRoles('patient'));

router.get('/dashboard', getDashboardStats);
router.get('/doctors', getDoctors);
router.route('/appointments').get(getAppointments).post(bookAppointment);
router.put('/appointments/:id/cancel', cancelAppointment);
router.get('/prescriptions', getPrescriptions);
router.get('/medical-history', getMedicalHistory);
router.route('/lab-reports').get(getLabReports).post(upload.single('reportFile'), uploadLabReport);

module.exports = router;
