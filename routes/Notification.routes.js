

const router = require("express").Router();

const verifyToken = require("../middleware/verifyToken");
const notificationController = require("../controllers/Notification.controller");

// Create Notification
router.post( "/",verifyToken,notificationController.createNotification);

// Get All Notifications
router.get( "/",verifyToken,notificationController.getAllNotifications);

// Get Notification By ID
router.get("/:id",verifyToken,notificationController.getNotificationById);

// Update Notification
router.put("/:id",verifyToken,notificationController.updateNotification);

// Delete Notification
router.delete( "/:id",verifyToken, notificationController.deleteNotification);

module.exports = router;