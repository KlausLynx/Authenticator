
const mongoose = require("mongoose");

const toolCallSchema = new mongoose.Schema(
    {
        toolCallId: {
            type: String,
            required: true,
        },

        name: {
            type: String,
            required: true,
        },

        arguments: {
            type: mongoose.Schema.Types.Mixed,
            default: {},
        },

        result: {
            type: mongoose.Schema.Types.Mixed,
            default: null,
        },

        status: {
            type: String,
            enum: ["pending", "success", "failed"],
            default: "pending",
        },

        error: {
            type: String,
            default: null,
        },

        duration: {
            type: Number,
            default: null,
            min: 0,
        },
    },
    { _id: false }
);

const tokenUsageSchema = new mongoose.Schema(
    {
        inputTokens: {
            type: Number,
            default: 0,
        },

        outputTokens: {
            type: Number,
            default: 0,
        },

        totalTokens: {
            type: Number,
            default: 0,
        },
    },
    { _id: false }
);

const messageSchema = new mongoose.Schema(
    {
        message: {
            type: String,
            required: true,
        },

        role: {
            type: String,
            enum: ["user", "assistant"],
            required: true,
        },

        model: {
            type: String,
            default: null,
        },

        toolCalls: {
            type: [toolCallSchema],
            default: [],
        },

        usage: {
            type: tokenUsageSchema,
            default: null,
        },

        finishReason: {
            type: String,
            default: null,
        },

        createdAt: {
            type: Date,
            default: Date.now,
        },
    },
    { _id: false }
);

const aiConversationSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        title: {
            type: String,
            default: "New conversation",
        },

        messages: {
            type: [messageSchema],
            default: [],
        },

        lastMessageAt: {
            type: Date,
            default: Date.now,
        },

        isArchived: {
            type: Boolean,
            default: false,
        },

        archivedAt: {
            type: Date,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

aiConversationSchema.index({
    user: 1,
    lastMessageAt: -1,
});

module.exports = mongoose.model(
    "AIConversation",
    aiConversationSchema
);
