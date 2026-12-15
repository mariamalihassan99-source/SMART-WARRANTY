

const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const receiptController = require("../controllers/Receipt.controller");
const upload = require("../middleware/upload");


router.post(
  "/",
  verifyToken,
  upload.single("receiptImage"),
  receiptController.createReceipt
);
router.get("/", verifyToken, receiptController.getAllReceipts);

router.get("/:id", verifyToken, receiptController.getReceiptById);

router.put("/:id", verifyToken,  upload.single("receiptImage"), receiptController.updateReceipt);

router.delete("/:id", verifyToken, receiptController.deleteReceipt);

module.exports = router;
