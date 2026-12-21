
const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const warrantyController = require("../controllers/Warranty.controllers");
const upload = require("../middleware/upload");

router.post(
  "/",
  verifyToken,
  upload.single("warrantyDocument"),
  warrantyController.createWarranty
);
router.get("/", verifyToken, warrantyController.getAllWarranties);
router.get("/:id", verifyToken, warrantyController.getWarrantyById);
router.put("/:id", verifyToken, upload.single("warrantyDocument"), warrantyController.updateWarranty);
router.delete("/:id", verifyToken, warrantyController.deleteWarranty);

module.exports = router;
