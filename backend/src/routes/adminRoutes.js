const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getDoctors,
  addDoctor,
  updateDoctor,
  deleteDoctor,
  getPatients,
  getAppointments,
  updateAppointmentStatus,
  getReports,
} = require('../controllers/adminController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

router.use(protect);
router.use(authorizeRoles('admin'));

router.get('/dashboard', getDashboardStats);
router.route('/doctors').get(getDoctors).post(addDoctor);
router.route('/doctors/:id').put(updateDoctor).delete(deleteDoctor);
router.get('/patients', getPatients);
router.get('/appointments', getAppointments);
router.put('/appointments/:id/status', updateAppointmentStatus);
router.get('/reports', getReports);

// Analytics route (same as dashboard for now)
router.get('/analytics', getDashboardStats);

module.exports = router;
