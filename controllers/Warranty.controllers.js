
const Warranty = require("../models/products/warranty");
const Product = require("../models/products/product");




// Create Warranty

const createWarranty = async (req, res) => {
  try {
    // Check that the product belongs to the logged-in user
    const product = await Product.findOne({
      _id: req.body.productId,
      userId: req.user._id
    });

    if (!product) {
      return res.status(404).json({
        message: "Product not found or does not belong to you"
      });
    }

    console.log("Uploaded file:", req.file);

    const warranty = new Warranty({
      productId: req.body.productId,
      userId: req.user._id,
      warrantyProvider: req.body.warrantyProvider,
      startDate: req.body.startDate,
      duration: req.body.duration,
      durationUnit: req.body.durationUnit,
      expiryDate: req.body.expiryDate,
      receiptUrl: req.body.receiptUrl,
      warrantyDocument: req.file
        ? `/uploads/${req.file.filename}`
        : ""
    });

    const newWarranty = await warranty.save();

    res.status(201).json(newWarranty);

  } catch (err) {
    console.error("Create warranty error:", err);
    res.status(400).json({ message: err.message });
  }
};


// Get All Warranties
const getAllWarranties = async (req, res) => {
  try {
    const warranties = await Warranty.find({
      userId: req.user._id
    }).populate("productId");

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
    }).populate("productId");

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
    const warranty = await Warranty.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!warranty) {
      return res.status(404).json({
        message: "Warranty not found"
      });
    }

    // Check product ownership if product is being changed
    if (req.body.productId) {
      const product = await Product.findOne({
        _id: req.body.productId,
        userId: req.user._id
      });

      if (!product) {
        return res.status(404).json({
          message: "Product not found or does not belong to you"
        });
      }

      warranty.productId = req.body.productId;
    }

    warranty.warrantyProvider =
      req.body.warrantyProvider || warranty.warrantyProvider;

    warranty.startDate =
      req.body.startDate || warranty.startDate;

    warranty.duration =
      req.body.duration || warranty.duration;

    warranty.durationUnit =
      req.body.durationUnit || warranty.durationUnit;

    warranty.expiryDate =
      req.body.expiryDate || warranty.expiryDate;

    warranty.receiptUrl =
      req.body.receiptUrl || warranty.receiptUrl;

    if (req.file) {
      warranty.warrantyDocument = `/uploads/${req.file.filename}`;
    }

    const updatedWarranty = await warranty.save();

    res.json(updatedWarranty);

  } catch (err) {
    console.error("Update warranty error:", err);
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
