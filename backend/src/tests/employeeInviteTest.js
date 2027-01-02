require('dotenv').config();
const connectDb = require('../config/db');
const dns = require('dns')
dns.setServers(['8.8.8.8', '1.1.1.1'])
const User = require('../models/user')
const { employeeInviteCode } = require('../controllers/employeeInviteController');
const crypto = require('crypto');
const bcrypt = require('bcrypt');

const testEmployeeInviteCode = async () => {
    try {
        await connectDb()
        const admin = await User.findOne({ role: 'admin' });

        if(!admin) {
            console.log('No admin yet')
            return;
        }

        const req = {
            body: {
                email: 'teststaff1@aurenliving.com',
                role: 'staff'
            },
            user: { id: admin.id }
        };

        const res = {
            statusCode:  null,
            status(code) {
                this.statusCode = code;
                return this;
            },
            json(data) {
                console.log('Response:', this.statusCode, data);
                console.log('Response:', data);
            }
        }

        await employeeInviteCode(req, res);
    } catch (err){
        console.error(err)
    }
}

testEmployeeInviteCode()