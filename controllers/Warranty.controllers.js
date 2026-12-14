

const Warranty = require("../models/products/warranty");

// Create Warranty
const createWarranty = async (req, res) => {
  try {
    const warranty = new Warranty({
      productId: req.body.productId,
      userId: req.user._id,
      warrantyProvider: req.body.warrantyProvider,
      startDate: req.body.startDate,
      duration: req.body.duration,
      durationUnit: req.body.durationUnit,
      expiryDate: req.body.expiryDate,
      receiptUrl: req.body.receiptUrl
    });

    const newWarranty = await warranty.save();

    res.status(201).json(newWarranty);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Get All Warranties
const getAllWarranties = async (req, res) => {
  try {
    const warranties = await Warranty.find({
      userId: req.user._id
    });

    res.json(warranties);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get Warranty By ID
const getWarrantyById = async (req, res) => {
  try {
    const warranty = await Warranty.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!warranty) {
      return res.status(404).json({ message: "Warranty not found" });
    }

    res.json(warranty);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update Warranty
const updateWarranty = async (req, res) => {
  try {
    const warranty = await Warranty.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user._id
      },
      req.body,
      { new: true, runValidators: true }
    );

    if (!warranty) {
      return res.status(404).json({ message: "Warranty not found" });
    }

    res.json(warranty);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete Warranty
const deleteWarranty = async (req, res) => {
  try {
    const warranty = await Warranty.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!warranty) {
      return res.status(404).json({ message: "Warranty not found" });
    }

    res.json({ message: "Warranty deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  createWarranty,
  getAllWarranties,
  getWarrantyById,
  updateWarranty,
  deleteWarranty
};
