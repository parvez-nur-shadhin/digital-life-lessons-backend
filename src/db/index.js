import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDataBase = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}/${DB_NAME}`,
    );
    console.log("MongoDB Connected. DB Host: ", connectionInstance.connections[0]?.name);
  } catch (error) {
    console.log("MongoDB Connection Error.", error);
    process.exit(1);
  }
};

export default connectDataBase;
