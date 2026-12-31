require('dotenv').config();
const connectDb = require('../config/db');
const dns = require('dns')
dns.setServers(['8.8.8.8', '1.1.1.1'])
const User = require('../models/user')
const employeeInvite = require('../models/employeeInvite');
const crypto = require('crypto');
const bcrypt = require('bcrypt');

const testEmployeeInviteCode = async () => {
    try {
        await connectDb()
        const email = 'testStaff@aurenliving.com'
        const role = 'staff'
        const admin = await User.findOne({ role: 'admin' });

        if(!admin) {
            console.log('No admin yet')
        }

        if (!email || !role) {
            console.log('Fields are required')
        }

        const allowedRoles = ['manager', 'admin', 'staff']
        
        if(!allowedRoles.includes(role)) {
            console.log('role doesnt exist')
        }

        const existingUser = await User.findOne({email})

        if(existingUser) {
            console.log('User already exists')
        }

        const activeInvite = await employeeInvite.findOne({
            email,
            isUsed: false,
            expiresAt: { $gt: new Date() }
        })

        if (activeInvite) {
            console.log('An active invite already exists for this email'
            )
        }

        const Code = crypto.randomBytes(16).toString('hex');
        const personalCode = `${role}-${Code}`
        const hashedCode = await bcrypt.hash(personalCode, 10);

        const newInvite = await employeeInvite.create({
            email,
            role,
            personalCode: hashedCode,
            createdBy: admin.id
        });

        console.log({
            message: 'Employee invitation created successfully',
            invite: {
                email: newInvite.email,
                role: newInvite.role,
                personalCode,
                expiresAt: newInvite.expiresAt
            }
        });
    } catch (err){
        console.error(err)
    }
}

testEmployeeInviteCode()