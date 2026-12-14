
const express = require("express");
const router = express.Router();


router.post("/", require("../controllers/Receipt.controller").createReceipt);
router.get("/", require("../controllers/Receipt.controller").getAllReceipts);
router.get("/:id", require("../controllers/Receipt.controller").getReceiptById);
router.put("/:id", require("../controllers/Receipt.controller").updateReceiptById);
router.delete("/:id", require("../controllers/Receipt.controller").deleteReceiptById);

module.exports = router;

