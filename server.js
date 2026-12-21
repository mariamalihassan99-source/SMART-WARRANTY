// imports
const express = require("express") //importing express package
const app = express() // creates a express application
const dotenv = require("dotenv").config() //this allows me to use my .env values in this file
const morgan = require('morgan')
const cors = require('cors')
const connectToDB = require('./config/db.js')
const startWarrantyNotification = require("./utils/warrantyNotification");

// Routes Import
const authRoutes = require('./routes/auth.routes')
const productRoutes = require('./routes/products.routes')
const warrantyRoutes = require('./routes/warranty.routes')
const receiptRoutes = require('./routes/receipt.routes')
const maintenanceRoutes = require('./routes/maintenance.routes')
const NotificationRoutes = require('./routes/Notification.routes')
// Middleware
app.use(
    cors({
        origin: process.env.CLIENT_URL || 'http://localhost:5173',
    })
);
app.use(express.json())
app.use(morgan('dev'))
app.use('/uploads', express.static('uploads'))



// Routes
app.use('/auth',authRoutes)
app.use('/products', productRoutes)
app.use('/warranty', warrantyRoutes)
app.use('/receipt', receiptRoutes);
app.use('/maintenance', maintenanceRoutes);
app.use('/notification', NotificationRoutes)



// connect to database and listen on Port 3000
async function startServer() {
    const PORT = process.env.PORT || 3000;

    try {
        await connectToDB();

        console.log("Connected to Database");

        // Start warranty notification checker
        startWarrantyNotification();

        app.listen(PORT, () => {
            console.log(`App is running on port ${PORT}`);
        });

    } catch (error) {
        console.log("Server Error:", error);
    }
}

startServer();