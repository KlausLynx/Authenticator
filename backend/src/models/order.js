const mongoose = require('mongoose');

// Individual products within an order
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

// Shopify location assignments
// An order may be fulfilled by multiple locations.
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

        // Items allocated to this fulfillment location
        lineItems: [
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
        ],

        // Shopify fulfillment order status
        status: {
            type: String,
            default: "open",
        },

        assignedAt: {
            type: Date,
            default: null,
        },
    },
    { _id: false }
);

// Main order schema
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

        // Customer information
        customer: {
            name: String,
            email: String,
            phone: String,
        },

        lineItems: {
            type: [lineItemSchema],
            default: [],
        },

        // Customer delivery address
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

        // NEW: Customer's fulfillment method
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

        // NEW: Shopify location assignments
        fulfillmentAssignments: {
            type: [fulfillmentAssignmentSchema],
            default: [],
        },

        // Internal warehouse workflow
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

        // Staff member responsible for the order
        assignedTo: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null,
        },

        warehouseNotes: {
            type: String,
            default: "",
        },

        // Shipment tracking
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

        shippedAt: {
            type: Date,
            default: null,
        },

        deliveredAt: {
            type: Date,
            default: null,
        },

        // Order financial information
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

        // Manager approval workflow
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

        // Shopify synchronization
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