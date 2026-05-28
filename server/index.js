const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Barangay API is running");
});

// SAFE ROUTES - Only load what exists
const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);

const residentRoutes = require("./routes/residentRoutes");
app.use("/api/residents", residentRoutes);

// ISSUANCE ROUTES - SAFE LOAD
try {
  const issuanceRecordRoutes = require("./routes/issuanceRecords");
  app.use("/api/issuance-records", issuanceRecordRoutes);
  console.log("Issuance Records API loaded!");
} catch (error) {
  console.log("Issuance Records not loaded:", error.message);
  // Create basic endpoints without file dependency
  app.get("/api/issuance-records", (req, res) => res.json([]));
  app.post("/api/issuance-records", (req, res) => res.status(501).json({ message: "Not implemented" }));
}

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
};

startServer();
