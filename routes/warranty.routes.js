
const express = require("express");
const router = express.Router();
const Product = require("../models/products/products");
const verifyToken = require('../middleware/verifyToken');

const WarrantyController = require("../controllers/Warranty.controllers");

router.post("/", verifyToken, WarrantyController.createWarranty);
router.get("/", verifyToken, WarrantyController.getAllWarranties);
router.get("/:id", verifyToken, WarrantyController.getWarrantyById);
router.put("/:id", verifyToken, WarrantyController.updateWarranty);
router.delete("/:id", verifyToken, WarrantyController.deleteWarranty);

module.exports = router;