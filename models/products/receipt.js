const mongoose = require("mongoose");

const receiptSchema = new mongoose.Schema({
  userId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
  required: true
},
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

  purchaseDate: {
    type: Date
  },

  productName: {
    type: String
  },

  brand: {
    type: String
  },

  price: {
    type: Number
  },

  serialNumber: {
    type: String
  },

  uploadDate: {
    type: Date,
    default: Date.now
  },

  scanStatus: {
    type: String,
    default: "Pending"
  }
});

module.exports =
  mongoose.models.Receipt ||
  mongoose.model("Receipt", receiptSchema);