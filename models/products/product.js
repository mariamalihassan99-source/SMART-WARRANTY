


const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  productName: {
    type: String,
    required: true
  },

  brand: {
    type: String,
    required: true
  },

  category: {
    type: String,
    required: true,
    enum: [
      'Electronics',
      'Mobile Phones',
      'Computers & Laptops',
      'Home Appliances',
      'Kitchen Appliances',
      'Furniture',
      'Gaming Devices',
      'Cameras & Accessories',
      'Watches',
      'Cars',
      'Motorcycles',
      'Car Parts & Accessories',
      'Other'
    ]
  },

  price: {
    type: Number,
    required: true
  },

  purchaseDate: {
    type: Date,
    required: true
  },

  vendor: {
    type: String,
    required: true
  },

  serialNumber: {
    type: String,
    required: false
  },
  imageUrl: {
  type: String,
  default: ""
}

}, { timestamps: true });

//This prevents Mongoose from registering the same model twice
module.exports = mongoose.models.Product || mongoose.model("Product", productSchema);
