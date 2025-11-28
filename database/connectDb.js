const mongoose = require("mongoose");
const dotenv = require("dotenv").config();

const connectDb = async ()=> {
    try{
        const connection = await mongoose.connect(process.env.mongoUri, {});
        console.log("database connected");
    }catch(err){
        console.log(err);
        process.exit(1);
    }
}

module.exports = connectDb;