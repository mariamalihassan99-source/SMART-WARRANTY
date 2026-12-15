const express = require("express");
const router = express.Router();
const Product = require("../models/products/products");
const verifyToken = require('../middleware/verifyToken');
const maintenanceController = require("../controllers/maintenance.controller");


//create maintenance record
router.post("/", verifyToken, maintenanceController.createMaintenance);
//get all maintenance records
router.get("/", verifyToken, maintenanceController.getAllMaintenance);
//get maintenance record by id
router.get("/:id", verifyToken, maintenanceController.getMaintenanceById);
//update maintenance record by id
router.put("/:id", verifyToken, maintenanceController.updateMaintenance);
//delete maintenance record by id
router.delete("/:id", verifyToken, maintenanceController.deleteMaintenance);

module.exports = router;

