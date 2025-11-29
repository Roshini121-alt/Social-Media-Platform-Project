import mongoose from "mongoose";

export const frndRequestSchema=new mongoose.Schema({
    //recevier means userId of that particular user who login to their account
    recevier:{type:mongoose.Schema.Types.ObjectId,ref:'user'},
    requester:{type:mongoose.Schema.Types.ObjectId,ref:'user'},
    status:{type:String,enum:["pending","accepted","rejected"],default:"pending"}
})