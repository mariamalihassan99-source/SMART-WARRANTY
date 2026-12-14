
const Receipt = require("../models/products/receipt");


// create a new receipt
const createReceipt = async (req, res) => {
  try {
    const receipt = new Receipt(req.body);
    await receipt.save();
    res.status(201).json(receipt);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// get all receipts
const getAllReceipts = async (req, res) => {
  try {
    const receipts = await Receipt.find();
    res.status(200).json(receipts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// get a single receipt by ID
const getReceiptById = async (req, res) => {
  try {
    const receipt = await Receipt.findById(req.params.id);
    if (!receipt) {
      return res.status(404).json({ error: "Receipt not found" });
    }
    res.status(200).json(receipt);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// update a receipt by ID
const updateReceiptById = async (req, res) => {
  try {
    const receipt = await Receipt.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!receipt) {
      return res.status(404).json({ error: "Receipt not found" });
    }
    res.status(200).json(receipt);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
// delete a receipt by ID
const deleteReceiptById = async (req, res) => {
  try {
    const receipt = await Receipt.findByIdAndDelete(req.params.id);
    if (!receipt) {
      return res.status(404).json({ error: "Receipt not found" });
    }
    res.status(200).json({ message: "Receipt deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createReceipt,
  getAllReceipts,
  getReceiptById,
  updateReceiptById,
  deleteReceiptById
};