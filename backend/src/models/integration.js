const mongoose = require('mongoose')

const integrationSchema = new mongoose.Schema({
    provider: {
        type: String,
        enum: ["shopify", "slack", "openai"],
        required: true,
        unique: true
    },
    isConnected: {
        type: Boolean,
        default: false
    },
    isEnabled: {
        type: Boolean,
        default: false
    },
    domain: {
        type: String,
        default: null
    },
    credentials: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },
    lastConnectedAt: {
        type: Date
    },
    lastError: {
        type: String,
    },
    connectedBy: {
        type:  mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

}, {timestamps: true})

module.exports = mongoose.model("Integration", integrationSchema)