const mongoose = require('mongoose');

const residentSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, required: true },
  address: { type: String, required: true },
  purok: { type: String, required: true },
  contact: { type: String, required: true },
  // ✅ VOTER STATUS - NEW FIELD
  voterStatus: { 
    type: String, 
    enum: ['registered_voter', 'renter_only', 'not_registered'],
    required: true,
    default: 'not_registered'
  }
}, { timestamps: true });

module.exports = mongoose.model('Resident', residentSchema);