import dotenv from "dotenv";
dotenv.config({path: "./.env"});
import mongoose from "mongoose";
 
const connectDB = async () => {
  try {
    console.log("Connecting to MongoDB...", process.env.MONGO_URL);
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB Connected 👍");
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
};

export default connectDB;