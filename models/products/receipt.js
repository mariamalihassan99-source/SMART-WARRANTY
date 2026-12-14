

const mongoose = require("mongoose");

const receiptSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true
  },

  imageUrl: {
    type: String,
    required: true
  },

  extractedText: {
    type: String
  },

  uploadDate: {
    type: Date,
    default: Date.now
  },

  scanStatus: {
    type: String
  }
});

module.exports = mongoose.model("Receipt", receiptSchema);
