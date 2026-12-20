
const Notification = require("../../models/products/notification");

// Create Notification
const createNotification = async (req, res) => {
    try {
        const notification = new Notification(req.body);
        await notification.save();

        res.status(201).json(notification);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Get All Notifications
const getAllNotifications = async (req, res) => {
    try {
        const notifications = await Notification.find()
            .populate("user")
            .populate("product");

        res.status(200).json(notifications);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Get Notification By ID
const getNotificationById = async (req, res) => {
    try {
        const notification = await Notification.findById(req.params.id)
            .populate("user")
            .populate("product");

        if (!notification) {
            return res.status(404).json({
                error: "Notification not found"
            });
        }

        res.status(200).json(notification);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Update Notification
const updateNotification = async (req, res) => {
    try {
        const notification = await Notification.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!notification) {
            return res.status(404).json({
                error: "Notification not found"
            });
        }

        res.status(200).json(notification);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Delete Notification
const deleteNotification = async (req, res) => {
    try {
        const notification = await Notification.findByIdAndDelete(
            req.params.id
        );

        if (!notification) {
            return res.status(404).json({
                error: "Notification not found"
            });
        }

        res.status(200).json({
            message: "Notification deleted successfully"
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports = {
    createNotification,
    getAllNotifications,
    getNotificationById,
    updateNotification,
    deleteNotification
};
