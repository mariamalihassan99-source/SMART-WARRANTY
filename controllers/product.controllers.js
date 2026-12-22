
const Product = require("../models/products/product");


const createProduct = async (req, res) => {
  try {
    const product = new Product({
      userId: req.user._id,
      productName: req.body.productName,
      brand: req.body.brand,
      category: req.body.category,
      price: req.body.price,
      purchaseDate: req.body.purchaseDate,
      vendor: req.body.vendor,
      serialNumber: req.body.serialNumber,
      imageUrl: req.file ? `/uploads/${req.file.filename}` : ""
    });

    const newProduct = await product.save();

    res.status(201).json(newProduct);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
// Get All Products
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({
      userId: req.user._id
    });

    res.json(products);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.json(product);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    Object.assign(product, req.body);

    // Update image only if a new image was uploaded
    if (req.file) {
      product.imageUrl = `/uploads/${req.file.filename}`;
    }

    const updatedProduct = await product.save();

    res.status(200).json(updatedProduct);

  } catch (error) {
    console.error("Update product error:", error);
    res.status(500).json({ message: error.message });
  }
};


const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.json({ message: "Product deleted" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = {
    getAllProducts,
    createProduct,
    getProductById,
    updateProduct,
    deleteProduct
};