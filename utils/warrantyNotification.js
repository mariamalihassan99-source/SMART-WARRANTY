const cron = require("node-cron");

const Warranty = require("../models/products/warranty");
const Notification = require("../models/products/Notification");
const checkWarrantyExpiry = async () => {
    try {
        const warranties = await Warranty.find();

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const sevenDaysLater = new Date(today);
        sevenDaysLater.setDate(today.getDate() + 7);

        for (const warranty of warranties) {
       const expiryDate = new Date(warranty.expiryDate);
       expiryDate.setHours(0, 0, 0, 0);
            // Check if warranty has expired
            if (expiryDate < today) {
                warranty.status = "Expired";
                await warranty.save();
            }

            // Check if warranty expires within 7 days
            else if (expiryDate <= sevenDaysLater) {
                warranty.status = "Expiring Soon";
                await warranty.save();

                // Check if notification already exists
                const existingNotification = await Notification.findOne({
                    warrantyId: warranty._id
                });

                if (!existingNotification) {
                    const notification = new Notification({
                        user: warranty.userId,
                        product: warranty.productId,
                        warrantyId: warranty._id,
                        message: `Your warranty expires on ${expiryDate.toLocaleDateString()}.`,
                    });

                    await notification.save();
                }
            }

            // Warranty is still active
            else {
                warranty.status = "Active";
                await warranty.save();
            }
        }

        console.log("Warranty expiry check completed");

    } catch (error) {
        console.log("Warranty notification error:", error);
    }
};

// Run every day at 8 AM
const startWarrantyNotification = () => {
    cron.schedule("0 8 * * *", () => {
        checkWarrantyExpiry();
    });

    // Also check when the server starts
    checkWarrantyExpiry();
};

module.exports = startWarrantyNotification;