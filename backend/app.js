const express=require("express")
const cors = require("cors")
const app=express()
const connect=require("./config.js")
const errorHandler = require("./middleware/errorHandler.js")
const cookieParser = require("cookie-parser")
require("dotenv").config()
const port = process.env.PORT;

connect()
app.use(cors({
    origin : "http://localhost:5173",
    credentials:true
}))

app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use("/api/user",require("./router/userRoute"))

app.use(errorHandler)
app.listen(port,()=>{
    console.log("listening on 3000 port")
})