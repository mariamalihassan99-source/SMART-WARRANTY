
const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const warrantyController = require("../controllers/Warranty.controllers");

router.post("/", verifyToken, warrantyController.createWarranty);
router.get("/", verifyToken, warrantyController.getAllWarranties);
router.get("/:id", verifyToken, warrantyController.getWarrantyById);
router.put("/:id", verifyToken, warrantyController.updateWarranty);
router.delete("/:id", verifyToken, warrantyController.deleteWarranty);

module.exports = router;
