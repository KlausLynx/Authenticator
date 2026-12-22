require('dotenv').config()
const mongoose = require('mongoose')
const express = require('express')
const cookieParser = require("cookie-parser");
const cors = require('cors')
const dns = require('dns')
dns.setServers(['8.8.8.8', '1.1.1.1'])

const PORT = process.env.PORT || 3000
const app = express()

// Middleware
app.use(express.json())
app.use(cors())
app.use(cookieParser());

// test route
app.get('/', (req, res) => {
    res.status(200).json({ success: true, message: 'Auren Living API is running' })
})

const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log('MongoDB Connected')

        app.listen(PORT, () => {
            console.log(`Server is currently running on ${PORT}`)
        })
    } catch (err) {
        console.error(err.message)
        process.exit(1)
    }
}

startServer()