

const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const notificationController = require("../controllers/Notification.controller");

router.post("/", verifyToken, notificationController.createNotification);
router.get("/", verifyToken, notificationController.getAllNotifications);
router.get("/:id", verifyToken, notificationController.getNotificationById);
router.put("/:id", verifyToken, notificationController.updateNotification);
router.delete("/:id", verifyToken, notificationController.deleteNotification);

module.exports = router;