
const Maintenance = require("../models/products/maintenance");
const Product = require("../models/products/product");

// Create Maintenance Record
const createMaintenance = async (req, res) => {
  try {
    const product = await Product.findOne({
      _id: req.body.productId,
      userId: req.user._id
    });

    if (!product) {
      return res.status(404).json({
        error: "Product not found or does not belong to you"
      });
    }

    const maintenance = new Maintenance({
      userId: req.user._id,
      productId: req.body.productId,
      issueDescription: req.body.issueDescription,
      maintenanceDate: req.body.maintenanceDate,
      repairCost: Number(req.body.repairCost),
      status: req.body.status
    });

    await maintenance.save();

    res.status(201).json(maintenance);

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
  console.log("Maintenance request body:", req.body);
};

// Get All Maintenance Records
const getAllMaintenance = async (req, res) => {
  try {
    const maintenance = await Maintenance.find({
      userId: req.user._id
    }).populate("productId");

    res.status(200).json(maintenance);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Maintenance Record by ID
const getMaintenanceById = async (req, res) => {
  try {
    const maintenance = await Maintenance.findOne({
      _id: req.params.id,
      userId: req.user._id
    }).populate("productId");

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
    const maintenance = await Maintenance.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!maintenance) {
      return res.status(404).json({
        error: "Maintenance record not found"
      });
    }

    if (req.body.productId) {
      const product = await Product.findOne({
        _id: req.body.productId,
        userId: req.user._id
      });

      if (!product) {
        return res.status(404).json({
          error: "Product not found or does not belong to you"
        });
      }

      maintenance.productId = req.body.productId;
    }

    if (req.body.issueDescription !== undefined) {
      maintenance.issueDescription = req.body.issueDescription;
    }

    if (req.body.maintenanceDate !== undefined) {
      maintenance.maintenanceDate = req.body.maintenanceDate;
    }

    if (req.body.repairCost !== undefined) {
      maintenance.repairCost = Number(req.body.repairCost);
    }

    if (req.body.status !== undefined) {
      maintenance.status = req.body.status;
    }

    await maintenance.save();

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
