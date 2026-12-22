const mongoose = require('mongoose');

const approvalSchema = new mongoose.Schema(
    {
        order: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Order",
            required: true,
        },

        shopifyOrderId: {
            type: String,
            required: true,
        },

        reason: {
            type: String,
            enum: [
                "high_value",
                "inventory_issue",
                "payment_issue",
                "manual_review",
                "other",
            ],
            required: true,
        },

        status: {
            type: String,
            enum: [
                "pending",
                "approved",
                "rejected",
            ],
            default: "pending",
        },

        requestedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null,
        },

        assignedManager: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null,
        },

        reviewedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null,
        },

        reviewNotes: {
            type: String,
            default: "",
        },

        requestNotes: {
            type: String,
            default: "",
        },

        requestedAt: {
            type: Date,
            default: Date.now,
        },

        reviewedAt: {
            type: Date,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

approvalSchema.index({ order: 1, createdAt: -1 });
approvalSchema.index({ status: 1, createdAt: -1 });

module.exports = mongoose.model(
    "Approval",
    approvalSchema
);