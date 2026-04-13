const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createResident,
  getResidents,
  updateResident,
  deleteResident
} = require("../controllers/residentController");

// CREATE
router.post("/", protect, createResident);

// READ
router.get("/", protect, getResidents);

// UPDATE
router.put("/:id", protect, updateResident);

// DELETE
router.delete("/:id", protect, deleteResident);

// In your residentRoutes GET endpoint
router.get('/', protect, async (req, res) => {
  try {
    const residents = await Resident.find()
      .sort({ lastName: 1, firstName: 1 })
      .select('-password -__v'); // Include voterStatus, rentalStatus
    res.json(residents);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;