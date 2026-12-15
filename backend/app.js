const express=require("express")
const app=express()
const connect=require("./config.js")
connect()

const port = process.env.PORT;
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.listen(port,()=>{
    console.log("listening on 3000 port")
})