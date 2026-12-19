const mongoose = require('mongoose')

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log('Mongoose Database Connected Successfully');
    }
    catch (err) {
        console.error(`MongoDB Connection failed ${err.message}`)
        process.exit(1)
    }
}

module.exports = connectDb;