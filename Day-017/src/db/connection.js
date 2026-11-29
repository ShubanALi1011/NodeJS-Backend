import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connect_database = async () => {
    try{
        const connection = await mongoose.connect(
            `${process.env.MONGODB_URI}/${DB_NAME}`
        )
        console.log(`\n MONGO-DB connected !! DB Host : ${connection.connection.host}`)
    } catch (error) {
        console.log("MONGO-DB connection error : ", error);
        process.exit(1);
    }
}

export default connect_database