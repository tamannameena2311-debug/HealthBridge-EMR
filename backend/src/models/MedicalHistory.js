const mongoose = require('mongoose');

const MedicalHistorySchema = new mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    appointmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' },
    diagnosis: { type: String },
    symptoms: [{ type: String }],
    treatmentSummary: { type: String },
    prescriptionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Prescription' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('MedicalHistory', MedicalHistorySchema);
