import mongoose from "mongoose";


export const otpSchema=new mongoose.Schema({
    userId:{type:mongoose.Schema.Types.ObjectId,ref:'user',required:true},
    otp:{type:String,required:true},
    expiresIn:{type:Date,required:true}
},{timestamps:true});