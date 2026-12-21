


const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },

    warrantyId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Warranty"
    },

    message: {
        type: String,
        required: true
    },

    notificationDate: {
        type: Date,
        default: Date.now
    },

    isRead: {
        type: Boolean,
        default: false
    }
});

const Notification = mongoose.model("Notification", notificationSchema);

module.exports = Notification;