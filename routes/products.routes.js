
const express = require("express");
const router = express.Router();
const Product = require("../models/products/products");
const authController = require("../controllers/auth.controllers");
const productController = require("../controllers/product.controllers");

//create a new product
router.post("/", authController.verifyToken, productController.createProduct);
//get all products
router.get("/", authController.verifyToken, productController.getAllProducts);
//get a product by id
router.get("/:id", authController.verifyToken, productController.getProductById);
//update a product by id
router.put("/:id", authController.verifyToken, productController.updateProduct);
//delete a product by id
router.delete("/:id", authController.verifyToken, productController.deleteProduct);

module.exports = router;