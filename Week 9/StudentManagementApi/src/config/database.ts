import mongoose from "mongoose";

const connectDatabase = async () => {
    try {
        const uri = process.env.MONGODB_URI;

        if (!uri) {
            throw new Error("MONGODB_URI is missing from .env");
        }

        const connection = await mongoose.connect(uri);

        console.log(`MongoDB connected: ${connection.connection.host}`);

    } catch (error) {
        console.error("MongoDB Connection failed:", error);
        process.exit(1);
    }
};

export default connectDatabase;