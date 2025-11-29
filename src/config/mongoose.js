import mongoose from "mongoose";

export const connectUsingMongoose=async ()=>{
    try{
        await mongoose.connect(process.env.DB_URL);
        console.log("Mongodb is connected using mongoose")
    }catch(err){
        console.log(err);
    }
}