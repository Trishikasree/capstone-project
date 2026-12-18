
const express = require("express");

const router = express.Router();

const {
  addMedicine,
  getMedicines,
  updateMedicine,
  markMedicineTaken,
  deleteMedicine,
} = require("../controllers/medicineController");

// Add medicine
router.post("/", addMedicine);

// Get all medicines for a user
router.get("/:userId", getMedicines);

// Update medicine
router.put("/:id", updateMedicine);

// Mark medicine as Taken
router.patch("/:id/taken", markMedicineTaken);

// Delete medicine
router.delete("/:id", deleteMedicine);

module.exports = router;
