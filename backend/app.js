const express=require("express")
const app=express()
const connect=require("./config.js")
connect()

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.listen(PORT,()=>{
    console.log("listening on 3000 port")
})