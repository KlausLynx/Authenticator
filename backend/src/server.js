require('dotenv').config()
const mongoose =  require('mongoose');
const express = require('express');
const cors = require('cors');
const dns = require('dns')
dns.setServers(['8.8.8.8', '1.1.1.1'])
// const connectDB = require('./config/db')

// Database connection
// connectDB()

mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log('MongoDB Connected'))
.catch((err) => console.error(err))

const PORT = process.env.PORT || 3000
const app = express();
app.use(express.json())
app.use(cors())

app.listen(PORT, () => {
    console.log(`Server is currently running on ${PORT} `)
})

// test route
app.get('/', (req, res) => {
    res.status(200).json({ success: true,  message: "Auren Living API is running",})
})
