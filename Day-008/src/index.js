import dotenv from 'dotenv'
import express from "express"
import connect_database from "./db/connection.js"

dotenv.config({path: './env'})
const app = express()

const connection = connect_database()

















/*
Approach => 1
---------------------------
const connectDB = async() => {
    try{
        await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)
        
        app.on("error", (error) => {
            console.log("Error : ", error);
            throw error
        })

        app.listen(process.env.PORT, () =>{
            console.log(`App is listening on port ${process.env.PORT}`);
        })
    } catch(error){
        console.error("Error : ", error);
        throw err
    }
}

*/
