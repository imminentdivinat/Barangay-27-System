const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const {
  registerUser,
  loginUser
} = require("../controllers/authController");

// REGISTER
router.post("/register", registerUser);

// PROTECT 
router.get("/profile", protect, (req, res) => {
  res.json({
    message: "You accessed protected data",
    user: req.user
  });
});
// LOGIN
router.post("/login", loginUser);

module.exports = router;