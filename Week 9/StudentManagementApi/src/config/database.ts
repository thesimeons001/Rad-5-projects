import mongoose from "mongoose";

const connectDatabase = async()=>{
   try {
    const connectionInstance = await mongoose.connect (process.env.MONGODB_URI as string)
    console.log(`MongoDB connected!!
        ${connectionInstance.connection.host}`)
   } catch (error) {   
    console.error("MongoDB Connection failed:",error)
    process.exit(1)
   }
}
export default connectDatabase