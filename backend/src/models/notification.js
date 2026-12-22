const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
    order: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Order",
    },
    inventory: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Inventory",
    },
    manager: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    message: {
        type: String,
        required: true
    },
    type: {
        type: String,
        enum: ["HIGH_VALUE_ORDER","LOW_STOCK","ORDER_APPROVAL", "WAREHOUSE_ISSUE"],
        required: true
    },
    isRead: {
        type: Boolean,
        default: false
    },
    readAt: {
        type: Date,
    }
},{timestamps: true})

module.exports = mongoose.model("Notification", notificationSchema)