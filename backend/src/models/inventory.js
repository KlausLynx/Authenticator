const mongoose = require("mongoose");

// Inventory quantities at each Shopify location
const locationSchema = new mongoose.Schema(
    {
        shopifyLocationId: {
            type: String,
            required: true,
        },

        locationName: {
            type: String,
            required: true,
        },

        // Stock available for purchase
        availableQuantity: {
            type: Number,
            default: 0,
        },

        // Stock allocated to existing orders
        committedQuantity: {
            type: Number,
            default: 0,
        },

        // Physical stock at the location
        onHandQuantity: {
            type: Number,
            default: 0,
        },
    },
    { _id: false }
);

const inventorySchema = new mongoose.Schema(
    {
        shopifyProductId: {
            type: String,
            required: true,
        },

        shopifyVariantId: {
            type: String,
            required: true,
            unique: true,
        },

        shopifyInventoryItemId: {
            type: String,
            required: true,
        },

        productTitle: {
            type: String,
            required: true,
        },

        variantTitle: {
            type: String,
            default: "",
        },

        sku: {
            type: String,
            default: "",
        },

        locations: {
            type: [locationSchema],
            default: [],
        },

        lowStockThreshold: {
            type: Number,
            default: 3,
            min: 0,
        },

        isLowStock: {
            type: Boolean,
            default: false,
        },

        lastAlertSentAt: {
            type: Date,
            default: null,
        },

        lastSyncedAt: {
            type: Date,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Inventory", inventorySchema);