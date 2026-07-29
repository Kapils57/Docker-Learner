import mongoose from "mongoose";

const connectDB = async () => {
    try {
        return await mongoose.connect(process.env.MONGO_URI);
    } catch (error) {
        console.error(`Error connecting to MongoDB: ${error.message}`);
        process.exit(1);
    }
};


export default connectDB;