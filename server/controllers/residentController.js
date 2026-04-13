const Resident = require('../models/Resident');

const createResident = async (req, res, next) => {
  try {
    console.log('📝 Creating resident:', req.body);
    
    const { fullName, age, gender, address, purok, contact, voterStatus } = req.body;

    const resident = new Resident({
      fullName,
      age: Number(age),
      gender,
      address,
      purok,
      contact,
      voterStatus: voterStatus || 'not_registered' // ✅ Handles voter status
    });

    const createdResident = await resident.save();
    console.log('✅ Resident created:', createdResident._id);
    
    res.status(201).json(createdResident);
  } catch (error) {
    console.error('❌ Create Resident Error:', error.message);
    next(error);
  }
};

const getResidents = async (req, res, next) => {
  try {
    const residents = await Resident.find().sort({ fullName: 1 });
    console.log(`📋 Found ${residents.length} residents`);
    res.json(residents);
  } catch (error) {
    console.error('❌ Get Residents Error:', error.message);
    next(error);
  }
};

const updateResident = async (req, res, next) => {
  try {
    const resident = await Resident.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true }
    );
    
    if (!resident) {
      return res.status(404).json({ message: 'Resident not found' });
    }
    res.json(resident);
  } catch (error) {
    console.error('❌ Update Resident Error:', error.message);
    next(error);
  }
};

const deleteResident = async (req, res, next) => {
  try {
    const resident = await Resident.findByIdAndDelete(req.params.id);
    if (!resident) {
      return res.status(404).json({ message: 'Resident not found' });
    }
    res.json({ message: 'Resident deleted' });
  } catch (error) {
    console.error('❌ Delete Resident Error:', error.message);
    next(error);
  }
};

module.exports = {
  createResident,
  getResidents,
  updateResident,
  deleteResident
};