const mongoose = require('mongoose');

const activityLogSchema = new mongoose.Schema(
    {
        performedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null,
        },

        source: {
            type: String,
            enum: [
                "staff",
                "manager",
                "shopify",
                "system",
                "ai_assistant",
            ],
            required: true,
        },

        category: {
            type: String,
            enum: [
                "order",
                "inventory",
                "fulfillment",
                "approval",
                "user",
                "integration",
                "ai",
            ],
            required: true,
        },

        action: {
            type: String,
            enum: ["ORDER_APPROVED","ORDER_REJECTED","ORDER_CANCELLED","ORDER_CREATED","INVENTORY_UPDATED","STOCK_ADJUSTED"],
            required: true,
        },

        description: {
            type: String,
            required: true,
        },

        order: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Order",
            default: null,
        },

        inventory: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Inventory",
            default: null,
        },

        shopifyLocationId: {
            type: String,
            default: null,
        },

        locationName: {
            type: String,
            default: "",
        },

        metadata: {
            type: mongoose.Schema.Types.Mixed,
            default: {},
        },

        status: {
            type: String,
            enum: ["success", "failed", "pending"],
            default: "success",
        },
    },
    {
        timestamps: true,
    }
);

activityLogSchema.index({ createdAt: -1 });
activityLogSchema.index({ order: 1, createdAt: -1 });
activityLogSchema.index({ category: 1, createdAt: -1 });

module.exports = mongoose.model(
    "ActivityLog",
    activityLogSchema
);