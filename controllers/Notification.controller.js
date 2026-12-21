
const Notification = require("../models/products/Notification");

// Create Notification
const createNotification = async (req, res) => {
    try {
        const notification = new Notification({
            user: req.user._id,
            product: req.body.product,
            warrantyId: req.body.warrantyId,
            message: req.body.message
        });

        await notification.save();

        res.status(201).json(notification);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Get All Notifications
const getAllNotifications = async (req, res) => {
    try {
        const notifications = await Notification.find({
            user: req.user._id
        })
            .populate("product")
            .sort({ notificationDate: -1 }); // Sort by notification date in descending order

        res.status(200).json(notifications);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get Notification By ID
const getNotificationById = async (req, res) => {
    try {
        const notification = await Notification.findOne({
            _id: req.params.id,
            user: req.user._id
        }).populate("product");

        if (!notification) {
            return res.status(404).json({
                error: "Notification not found"
            });
        }

        res.status(200).json(notification);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update Notification
const updateNotification = async (req, res) => {
    try {
        const notification = await Notification.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user._id
            },
            { isRead: req.body.isRead },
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
        const notification = await Notification.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!notification) {
            return res.status(404).json({
                error: "Notification not found"
            });
        }

        res.status(200).json({
            message: "Notification deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    createNotification,
    getAllNotifications,
    getNotificationById,
    updateNotification,
    deleteNotification
};
