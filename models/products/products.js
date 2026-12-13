

const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    objectId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    userId: {
         type: mongoose.Schema.Types.ObjectId,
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
        required: true
    }

});

module.exports = mongoose.model('Product', productSchema);