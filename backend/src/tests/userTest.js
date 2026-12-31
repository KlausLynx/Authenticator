require('dotenv').config()
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('../models/user')
const dns = require('dns')
dns.setServers(['8.8.8.8', '1.1.1.1'])

const connectDB = require('../config/db')

const testUser = async () => {
    try {
        await connectDB()
        const hashedPassword = await bcrypt.hash('testPassword', 12)
        const user = await User.create({
            name: "Test Manager",
            email: "testmanager@aurenliving.com",
            password: hashedPassword,
            role: "manager"          
        })

        console.log("User created successfully");
        console.log({
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        });
    } catch (err) {
        console.error(err.message)
    } finally {
        await mongoose.connection.close();
    }
}

// testUser()

const createAdminUser = async () => {
    try {
        await connectDB()

        const hashedPassword = await bcrypt.hash('1234567', 12)

        const user = await User.create({
            name: "Admin1",
            email: "testadmin@aurenliving.com",
            password: hashedPassword,
            role: "admin"   
        })

        console.log(user)
    } catch (err) {
        console.error(err.message)
    } finally {
        await mongoose.connection.close();
    }
}

createAdminUser()