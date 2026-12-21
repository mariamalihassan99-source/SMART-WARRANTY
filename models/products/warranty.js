
const mongoose = require("mongoose");

const warrantySchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true
  },

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  warrantyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Warranty",
    required: false
},

  startDate: {
    type: Date,
    required: true
  },

  duration: {
    type: Number,
    required: true
  },

  durationUnit: {
    type: String,
    enum: ["Months", "Years"],
    required: true
  },

  expiryDate: {
    type: Date,
    required: true
  },

  status: {
    type: String,
    enum: ["Active", "Expiring Soon", "Expired"],
    default: "Active"
  },

  receiptUrl: {
    type: String
  },
  warrantyDocument: {
  type: String,
  default: ""
}


}, { timestamps: true });

module.exports = mongoose.model("Warranty", warrantySchema);