import mongoose from "mongoose";

const connect_database = async () => {
  try {
    const connection = await mongoose.connect(
      process.env.MONGODB_URI
    );

    console.log(
      `MONGO-DB connected !! DB Host: ${connection.connection.host}`
    );
  } catch (error) {
    console.log("MONGO-DB connection error:", error);
    process.exit(1);
  }
};

export default connect_database;