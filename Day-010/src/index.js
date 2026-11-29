import dns from "dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

import dotenv from 'dotenv'
import express from "express"
import connect_database from "./db/connection.js"

dotenv.config({path: './env'})
console.log(process.env.MONGODB_URI);
const app = express()

const connection = connect_database()
.then(() => {
    app.listen(process.env.PORT || 9000, () =>{
        console.log(`Server is running at port : ${process.env.PORT}`)
    })
})
.catch((err) => {
    console.log("MONGO-DB connection failed")
})
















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
