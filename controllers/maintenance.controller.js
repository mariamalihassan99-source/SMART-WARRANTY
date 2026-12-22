
const Maintenance = require("../models/products/maintenance");

// Create Maintenance Record
const createMaintenance = async (req, res) => {
  try {
    const maintenance = new Maintenance({
      userId: req.user._id,
      productId: req.body.productId,
      maintenanceDate: req.body.maintenanceDate,
      description: req.body.description,
      cost: req.body.cost,
      vendor: req.body.vendor
    });

    await maintenance.save();
    res.status(201).json(maintenance);

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Get All Maintenance Records
const getAllMaintenance = async (req, res) => {
  try {
    const maintenance = await Maintenance.find({
      userId: req.user._id
    });

    res.json(maintenance);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get Maintenance Record by ID
const getMaintenanceById = async (req, res) => {
  try {
    const maintenance = await Maintenance.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!maintenance) {
      return res.status(404).json({
        error: "Maintenance record not found"
      });
    }

    res.status(200).json(maintenance);

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update Maintenance Record
const updateMaintenance = async (req, res) => {
  try {
    const maintenance = await Maintenance.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user._id
      },
      req.body,
      { new: true, runValidators: true }
    );

    if (!maintenance) {
      return res.status(404).json({
        error: "Maintenance record not found"
      });
    }

    res.status(200).json(maintenance);

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete Maintenance Record
const deleteMaintenance = async (req, res) => {
  try {
    const maintenance = await Maintenance.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!maintenance) {
      return res.status(404).json({
        error: "Maintenance record not found"
      });
    }

    res.status(200).json({
      message: "Maintenance record deleted successfully"
    });

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = {
  createMaintenance,
  getAllMaintenance,
  getMaintenanceById,
  updateMaintenance,
  deleteMaintenance
};
