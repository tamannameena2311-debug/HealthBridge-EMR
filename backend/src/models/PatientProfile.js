const mongoose = require('mongoose');

const PatientProfileSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    bloodGroup: { type: String },
    allergies: [{ type: String }],
    emergencyContact: {
      name: String,
      phone: String,
      relation: String,
    },
    medicalConditions: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('PatientProfile', PatientProfileSchema);
