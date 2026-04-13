const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const IssuanceRecord = require('../models/IssuanceRecord'); // ✅ Use model file

router.get('/', protect, async (req, res) => {
  try {
    console.log('📋 GET /api/issuance-records - Fetching records');
    const records = await IssuanceRecord.find().sort({ createdAt: -1 });
    console.log(`Found ${records.length} records`);
    res.json(records);
  } catch (err) {
    console.error('❌ GET error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/', protect, async (req, res) => {
  try {
    console.log('📝 POST /api/issuance-records');
    console.log('Data received:', req.body);
    console.log('User:', req.user?.id);

    // Validate required fields match your model
    const { fullName, address, documentType, purpose } = req.body;
    
    if (!fullName || !address || !documentType || !purpose) {
      return res.status(400).json({ 
        message: 'Missing required fields: fullName, address, documentType, purpose' 
      });
    }

    const record = new IssuanceRecord({
      ...req.body,
      status: req.body.status || 'Pending' // Match your model default
    });
    
    const saved = await record.save();
    console.log('✅ Record saved:', saved._id);
    
    res.status(201).json({ 
      message: 'Issuance recorded successfully!',
      recordId: saved._id,
      record: saved 
    });
  } catch (err) {
    console.error('❌ POST error:', err.message);
    
    if (err.name === 'ValidationError') {
      const errors = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ 
        message: 'Validation failed',
        errors 
      });
    }
    
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;