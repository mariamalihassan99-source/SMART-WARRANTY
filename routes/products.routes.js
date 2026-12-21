
const express = require("express");
const router = express.Router();
const Product = require("../models/products/products");
const verifyToken = require('../middleware/verifyToken');
const productController = require("../controllers/product.controllers");
const upload = require("../middleware/upload");

//create a new product
router.post(
  "/",
  verifyToken,
  upload.single("productImage"),
  productController.createProduct
);
//get all products
router.get("/", verifyToken, productController.getAllProducts);
//get a product by id
router.get("/:id", verifyToken, productController.getProductById);
//update a product by id
router.put(
  "/:id",
  verifyToken,
  upload.single("productImage"),
  productController.updateProduct
);
//delete a product by id
router.delete("/:id", verifyToken, productController.deleteProduct);

module.exports = router;