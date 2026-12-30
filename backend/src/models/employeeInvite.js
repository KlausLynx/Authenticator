const mongoose = require('mongoose');

const employeeInviteSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    role: {
        type: String,
        required: true,
        enum: ["admin", "manager", "warehouse", "staff"]
    },
    personalCode: {
        type: String,
        required: true,
        select: false
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    isUsed: {
        type: Boolean,
        default: false
    },
    expiresAt: {
        type: Date,
        default: () => new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
    }
},{ timestamps: true})

employeeInviteSchema.index(
    { expiresAt: 1 },
    { expireAfterSeconds: 0 }
);

module.exports = mongoose.model('EmployeeInvite', employeeInviteSchema)