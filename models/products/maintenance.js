

const mongoose = require("mongoose");

const maintenanceSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  issueDescription: { type: String, required: true },
  maintenanceDate: { type: Date, required: true },
  repaireCost: { type: Number, required: true },
  status: { type: String, enum: ["Pending", "Completed"], required: true }
});

const Maintenance = mongoose.model("Maintenance", maintenanceSchema);
module.exports = Maintenance;