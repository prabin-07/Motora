const express=require("express")
const app=express()
const connect=require("./config.js")
const errorHandler = require("./middleware/errorHandler.js")
const cookieParser = require("cookie-parser")
require("dotenv").config()

connect()

const port = process.env.PORT;
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use("/api/user",require("./router/userRoute"))

app.use(errorHandler)
app.listen(port,()=>{
    console.log("listening on 3000 port")
})