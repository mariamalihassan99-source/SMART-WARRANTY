

const Receipt = require("../models/products/receipt");

// Create Receipt
const createReceipt = async (req, res) => {
  try {
    const receipt = new Receipt({
      product: req.body.product,
      imageUrl: req.file ? `/uploads/${req.file.filename}` : "", // Set image URL if file is uploaded
      extractedText: req.body.extractedText,
      scanStatus: req.body.scanStatus
    });

    const newReceipt = await receipt.save();

    res.status(201).json(newReceipt);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Get All Receipts
const getAllReceipts = async (req, res) => {
  try {
    const receipts = await Receipt.find().populate("product");

    res.json(receipts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get Receipt By ID
const getReceiptById = async (req, res) => {
  try {
    const receipt = await Receipt.findById(req.params.id).populate("product");

    if (!receipt) {
      return res.status(404).json({ message: "Receipt not found" });
    }

    res.json(receipt);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update Receipt
const updateReceipt = async (req, res) => {
  try {
    const receiptData = {
      product: req.body.product,
      extractedText: req.body.extractedText,
      scanStatus: req.body.scanStatus
    };

    if (req.file) {
      receiptData.imageUrl = `/uploads/${req.file.filename}`;
    }

    const updatedReceipt = await Receipt.findByIdAndUpdate(
      req.params.id,
      receiptData,
      { new: true, runValidators: true }
    );

    if (!updatedReceipt) {
      return res.status(404).json({ message: "Receipt not found" });
    }

    res.json(updatedReceipt);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete Receipt
const deleteReceipt = async (req, res) => {
  try {
    const deletedReceipt = await Receipt.findByIdAndDelete(req.params.id);

    if (!deletedReceipt) {
      return res.status(404).json({ message: "Receipt not found" });
    }

    res.json({ message: "Receipt deleted successfully" });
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
