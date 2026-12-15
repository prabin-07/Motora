const mongoose = require("mongoose")

async function connect(){
    try{
        await mongoose.connect(process.env.CONNECTION_STRING)
        console.log("Database Connected")
    }catch(err){
        console.log("Database not connected!")
        console.log(err.message)
    }
}

module.exports=connect