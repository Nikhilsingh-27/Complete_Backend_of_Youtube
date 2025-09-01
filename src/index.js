//require('dotenv').config({path:'./env'})
    //or
import dotenv from "dotenv";
dotenv.config({path:"./.env"})

import express from "express"
import ConnectDB from "./db/connect.js";
import { app } from "./app.js";

/*
( async()=>{
    try{
       await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
       app.on("error",()=>{
        console.log("Error",error)
        throw error
       })
       app.listen(process.env.PORT,()=>{
        console.log(`App is listening on port ${process.env.PORT}`)
       })
    }
    catch(error){
        console.error("ERROR",error)
    }
})()
*/

ConnectDB()
.then(()=>{
    app.listen(process.env.PORT||800,()=>{
        console.log(`Server is running  at port ${process.env.PORT}`)
    })
})
.catch((error)=>{
    console.log("MONGO db connection failed",error);
})