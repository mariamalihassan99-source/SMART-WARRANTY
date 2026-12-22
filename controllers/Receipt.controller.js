
const Receipt = require("../models/products/receipt");
const Product = require("../models/products/product");
const scanReceipt = require("../utils/gemini");

// Create Receipt
const createReceipt = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please upload a receipt image"
      });
    }

    // Check product ownership
    const product = await Product.findOne({
      _id: req.body.product,
      userId: req.user._id
    });

    if (!product) {
      return res.status(404).json({
        message: "Product not found or does not belong to you"
      });
    }

    // Scan receipt using Gemini AI
    const extractedData = await scanReceipt(
      req.file.path,
      req.file.mimetype
    );

    // Save receipt
    const receipt = new Receipt({
      userId: req.user._id,
      product: req.body.product,
      imageUrl: `/uploads/${req.file.filename}`,
      extractedText: JSON.stringify(extractedData),
      productName: extractedData.productName,
      brand: extractedData.brand,
      purchaseDate: extractedData.purchaseDate
        ? new Date(extractedData.purchaseDate)
        : null,
      price: extractedData.price,
      serialNumber: extractedData.serialNumber,
      scanStatus: "Completed"
    });

    const newReceipt = await receipt.save();

    res.status(201).json({
      message: "Receipt scanned successfully",
      receipt: newReceipt
    });

  } catch (err) {
    console.error("Receipt scanning error:", err);

    res.status(500).json({
      message: "Failed to scan receipt",
      error: err.message
    });
  }
};

// Get All Receipts
const getAllReceipts = async (req, res) => {
  try {
    const receipts = await Receipt.find({
      userId: req.user._id
    }).populate("product");

    res.json(receipts);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get Receipt By ID
const getReceiptById = async (req, res) => {
  try {
    const receipt = await Receipt.findOne({
      _id: req.params.id,
      userId: req.user._id
    }).populate("product");

    if (!receipt) {
      return res.status(404).json({
        message: "Receipt not found"
      });
    }

    res.json(receipt);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update Receipt
const updateReceipt = async (req, res) => {
  try {
    const receipt = await Receipt.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!receipt) {
      return res.status(404).json({
        message: "Receipt not found"
      });
    }

    // Check ownership if product is changed
    if (req.body.product) {
      const product = await Product.findOne({
        _id: req.body.product,
        userId: req.user._id
      });

      if (!product) {
        return res.status(404).json({
          message: "Product not found or does not belong to you"
        });
      }

      receipt.product = req.body.product;
    }

    if (req.body.extractedText !== undefined) {
      receipt.extractedText = req.body.extractedText;
    }

    if (req.body.scanStatus !== undefined) {
      receipt.scanStatus = req.body.scanStatus;
    }

    if (req.file) {
      receipt.imageUrl = `/uploads/${req.file.filename}`;
    }

    const updatedReceipt = await receipt.save();

    res.json(updatedReceipt);

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete Receipt
const deleteReceipt = async (req, res) => {
  try {
    const deletedReceipt = await Receipt.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!deletedReceipt) {
      return res.status(404).json({
        message: "Receipt not found"
      });
    }

    res.json({
      message: "Receipt deleted successfully"
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  createReceipt,
  getAllReceipts,
  getReceiptById,
  updateReceipt,
  deleteReceipt
};
