
const Medicine = require("../models/Medicine");

// Add a new medicine
const addMedicine = async (req, res) => {
  try {
    const {
      medicineName,
      dosage,
      date,
      time,
      notes,
      userId,
    } = req.body;

    if (!medicineName || !dosage || !date || !time || !userId) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    const newMedicine = await Medicine.create({
      medicineName,
      dosage,
      date,
      time,
      notes,
      user: userId,
    });

    res.status(201).json({
      message: "Medicine added successfully",
      medicine: newMedicine,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to add medicine",
      error: error.message,
    });
  }
};

// Get all medicines for a user
const getMedicines = async (req, res) => {
  try {
    const { userId } = req.params;

    const medicines = await Medicine.find({
      user: userId,
    }).sort({ date: 1, time: 1 });

    res.status(200).json({
      message: "Medicines fetched successfully",
      medicines,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch medicines",
      error: error.message,
    });
  }
};

// Update medicine details
const updateMedicine = async (req, res) => {
  try {
    const updatedMedicine = await Medicine.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.body.userId,
      },
      {
        medicineName: req.body.medicineName,
        dosage: req.body.dosage,
        date: req.body.date,
        time: req.body.time,
        notes: req.body.notes,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedMedicine) {
      return res.status(404).json({
        message: "Medicine not found",
      });
    }

    res.status(200).json({
      message: "Medicine updated successfully",
      medicine: updatedMedicine,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update medicine",
      error: error.message,
    });
  }
};

// Mark medicine as Taken
const markMedicineTaken = async (req, res) => {
  try {
    const { userId } = req.body;

    const medicine = await Medicine.findOneAndUpdate(
      {
        _id: req.params.id,
        user: userId,
      },
      {
        status: "Taken",
      },
      {
        new: true,
      }
    );

    if (!medicine) {
      return res.status(404).json({
        message: "Medicine not found",
      });
    }

    res.status(200).json({
      message: "Medicine marked as Taken",
      medicine,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update medicine status",
      error: error.message,
    });
  }
};

// Delete medicine
const deleteMedicine = async (req, res) => {
  try {
    const { userId } = req.body;

    const medicine = await Medicine.findOneAndDelete({
      _id: req.params.id,
      user: userId,
    });

    if (!medicine) {
      return res.status(404).json({
        message: "Medicine not found",
      });
    }

    res.status(200).json({
      message: "Medicine deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete medicine",
      error: error.message,
    });
  }
};

module.exports = {
  addMedicine,
  getMedicines,
  updateMedicine,
  markMedicineTaken,
  deleteMedicine,
};
