const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getAppointments,
  getTodayAppointments,
  getPatientDetails,
  createPrescription,
  getPrescriptions,
  completeAppointment,
} = require('../controllers/doctorController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

router.use(protect);
router.use(authorizeRoles('doctor'));

router.get('/dashboard', getDashboardStats);
router.get('/appointments', getAppointments);
router.get('/appointments/today', getTodayAppointments);
router.get('/patients/:patientId', getPatientDetails);
router.route('/prescriptions').get(getPrescriptions).post(createPrescription);
router.put('/appointments/:id/complete', completeAppointment);

module.exports = router;
