const mongoose = require('mongoose');

const issuanceRecordSchema = new mongoose.Schema({
  fullName: { type: String, required: [true, 'Full name is required'] },
  address: { type: String, required: [true, 'Address is required'] },
  documentType: { 
    type: String, 
    enum: {
      values: [
        'Barangay Clearance', 
        'Barangay Certification',  // ✅ ADDED
        'Cedula',
        'Certificate of Residency', 
        'Indigency Certificate', 
        'Business Permit',         // ✅ COMMON
        'Other'
      ],
      message: '{VALUE} is not a valid document type'
    },
    required: [true, 'Document type is required']
  },
  purpose: { type: String, required: [true, 'Purpose is required'] },
  issuedBy: { type: String, required: true },  // ✅ Added for your data
  status: { 
    type: String, 
    enum: ['Approved', 'Issued', 'Cancelled'],
    default: 'Approved'
  }
}, { timestamps: true });

const IssuanceRecord = mongoose.model('IssuanceRecord', issuanceRecordSchema);
module.exports = IssuanceRecord;
