
const express = require("express");
const router = express.Router();

// create a new receipt
router.post("/", require("../controllers/Receipt.controller").createReceipt);
// get all receipts
router.get("/", require("../controllers/Receipt.controller").getAllReceipts);
// get a single receipt by ID
router.get("/:id", require("../controllers/Receipt.controller").getReceiptById);
// update a receipt by ID
router.put("/:id", require("../controllers/Receipt.controller").updateReceiptById);
// delete a receipt by ID
router.delete("/:id", require("../controllers/Receipt.controller").deleteReceiptById);

module.exports = router;

