const User = require('../models/user');
const employeeInvite = require('../models/employeeInvite');
const crypto = require('crypto');
const bcrypt = require('bcrypt');

const employeeInviteCode = async (req, res) => {
    try {
        const {email, role} = req.body

        if(!email || !role) {
            return res.status(400).json({
                message: 'Fields must be required'
            })
        }

        if (typeof email !== "string") {
            return res.status(400).json({
                message: "Email must be a string"
            });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        const normalisedEmail = email.toLowerCase().trim()

        if (!emailRegex.test(normalisedEmail)) {
            return res.status(400).json({
                message: "Invalid email format"
            });
        }

        const allowedRoles = ["admin", "manager", "warehouse", "staff"];
        if(!allowedRoles.includes(role)) {
            return res.status(400).json({
                message: 'Role doesn\'t exist'
            })
        }

        const existingUser = await User.findOne({email: normalisedEmail})

        if(existingUser) {
            return res.status(409).json({
                message: 'User already exists'
            })
        }

        const activeInvite = await employeeInvite.findOne({
            email: normalisedEmail,
            isUsed: false,
            expiresAt: { $gt: new Date() }
        })

        if (activeInvite) {
            return res.status(409).json({
                message: 'An active invite already exists for this email'
            })
        }

        const Code = crypto.randomBytes(16).toString('hex');
        const personalCode = `${role}-${Code}`
        const hashedCode = await bcrypt.hash(personalCode, 10);

        const newInvite = await employeeInvite.create({
            email: normalisedEmail,
            role,
            personalCode: hashedCode,
            createdBy: req.user.id
        });

        return res.status(201).json({
            message: 'Employee invitation created successfully',
            invite: {
                email: newInvite.email,
                role: newInvite.role,
                personalCode,
                expiresAt: newInvite.expiresAt
            }
        });
    } catch (err) {
        console.error(err);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
}

module.exports = { employeeInviteCode };