const mongoose = require('mongoose');

const DoctorProfileSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    specialization: { type: String },
    department: { type: String },
    qualification: { type: String },
    experience: { type: String },
    consultationFee: { type: Number },
    availabilitySlots: [{ type: String }], // e.g. ["10:00 AM - 12:00 PM"]
    bio: { type: String },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('DoctorProfile', DoctorProfileSchema);
