const mongoose = require('mongoose');

const activityLogSchema = new mongoose.Schema(
    {
        // Staff member who performed the action
        performedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null,
        },

        // Where the action originated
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

        // Category of the activity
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

        // Specific action performed
        action: {
            type: String,
            required: true,
        },

        // Human-readable activity description
        description: {
            type: String,
            required: true,
        },

        // Related order, if applicable
        order: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Order",
            default: null,
        },

        // Related inventory record, if applicable
        inventory: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Inventory",
            default: null,
        },

        // Shopify location associated with the activity
        shopifyLocationId: {
            type: String,
            default: null,
        },

        locationName: {
            type: String,
            default: "",
        },

        // Additional non-sensitive information
        metadata: {
            type: mongoose.Schema.Types.Mixed,
            default: {},
        },

        // Whether the action succeeded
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