import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log(`DB is connected successfully`)
    } catch (e) {
        console.log(`error: ${e.message}`)
    }
}

export default connectDB;