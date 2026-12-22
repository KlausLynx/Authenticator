const mongoose = require("mongoose");

const lineItemSchema = new mongoose.Schema(
    {
        shopifyLineItemId: {
            type: String,
            required: true,
        },

        shopifyProductId: String,

        shopifyVariantId: String,

        title: {
            type: String,
            required: true,
        },

        variantTitle: String,

        sku: String,

        quantity: {
            type: Number,
            required: true,
            min: 1,
        },

        unitPrice: {
            type: Number,
            required: true,
        },

        lineTotal: {
            type: Number,
            required: true,
        },
    },
    { _id: false }
);

const fulfillmentLineItemSchema = new mongoose.Schema(
    {
        shopifyLineItemId: {
            type: String,
            required: true,
        },

        quantity: {
            type: Number,
            required: true,
            min: 1,
        },
    },
    { _id: false }
);

const trackingInfoSchema = new mongoose.Schema(
    {
        trackingNumber: {
            type: String,
            default: "",
        },

        trackingCompany: {
            type: String,
            default: "",
        },

        trackingUrl: {
            type: String,
            default: "",
        },
    },
    { _id: false }
);

const fulfillmentAssignmentSchema = new mongoose.Schema(
    {
        shopifyFulfillmentOrderId: {
            type: String,
            required: true,
        },

        shopifyLocationId: {
            type: String,
            default: null,
        },

        locationName: {
            type: String,
            default: "",
        },

        lineItems: {
            type: [fulfillmentLineItemSchema],
            default: [],
        },

        trackingInfo: {
            type: [trackingInfoSchema],
            default: [],
        },

        status: {
            type: String,
            enum: [
                "open",
                "picking",
                "packing",
                "ready_to_ship",
                "shipped",
                "delivered",
            ],
            default: "open",
        },

        assignedAt: {
            type: Date,
            default: null,
        },

        shippedAt: {
            type: Date,
            default: null,
        },

        deliveredAt: {
            type: Date,
            default: null,
        },
    },
    { _id: false }
);

const orderSchema = new mongoose.Schema(
    {
        shopifyOrderId: {
            type: String,
            required: true,
            unique: true,
        },

        orderNumber: {
            type: String,
            required: true,
        },

        customer: {
            name: String,
            email: String,
            phone: String,
        },

        lineItems: {
            type: [lineItemSchema],
            default: [],
        },

        shippingAddress: {
            name: String,
            address1: String,
            address2: String,
            city: String,
            province: String,
            zip: String,
            country: String,
            phone: String,
        },

        shippingMethod: {
            type: String,
            default: "",
        },

        fulfillmentMethod: {
            type: String,
            enum: [
                "shipping",
                "local_delivery",
                "store_pickup",
                "unknown",
            ],
            default: "unknown",
        },

        fulfillmentAssignments: {
            type: [fulfillmentAssignmentSchema],
            default: [],
        },

        warehouseStatus: {
            type: String,
            enum: [
                "awaiting_review",
                "ready_to_pick",
                "picking",
                "packing",
                "ready_to_ship",
                "shipped",
                "delivered",
            ],
            default: "awaiting_review",
        },

        assignedTo: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null,
        },

        warehouseNotes: {
            type: String,
            default: "",
        },

        totalAmount: {
            type: Number,
            required: true,
        },

        currency: {
            type: String,
            default: "NGN",
        },

        paymentStatus: {
            type: String,
            required: true,
        },

        fulfillmentStatus: {
            type: String,
            required: true,
        },

        approvalStatus: {
            type: String,
            enum: [
                "not_required",
                "pending",
                "approved",
                "rejected",
            ],
            default: "not_required",
        },

        isHighValue: {
            type: Boolean,
            default: false,
        },

        isOnHold: {
            type: Boolean,
            default: false,
        },

        reviewedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null,
        },

        reviewedAt: {
            type: Date,
            default: null,
        },

        reviewNotes: {
            type: String,
            default: "",
        },

        shopifyUpdatedAt: {
            type: Date,
            default: null,
        },

        lastSyncedAt: {
            type: Date,
            default: null,
        },

        shopifyCreatedAt: {
            type: Date,
            required: true,
        },

        sourceName: {
            type: String,
            default: "",
        },

        tags: {
            type: [String],
            default: [],
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Order", orderSchema);