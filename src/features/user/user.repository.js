import mongoose from "mongoose";
import { userSchema } from "./user.schema.js";

const userModel=mongoose.model('user',userSchema);

export class UserRepository{
    async signUp(name,email,password,gender){
        try{
            const user=new userModel({name,email,password,gender});
            return await user.save();
        }catch(err){
            console.log(err);
            if(err instanceof mongoose.Error.ValidationError){
                throw err;
            }
            throw new Error("something went wrong while signing up");
        }
    }


    async findByMail(email){
        try{
            return await userModel.findOne({email});
        }catch(err){
            console.log(err);
            throw new Error("Email not found");
        }
    }

    async getUserDetails(userId){
        try{
            return await userModel.findById(userId)
        }catch(err){
            console.log(err);
            throw new Error("something went wrong while getting details");
        }
    }

    async getAllUsers(){
        try{
            return await userModel.find({})
        }catch(err){
            console.log(err);
            throw new Error("something went wrong while getting details");
        }
    }

    async getUserDetails(userId,name,email,gender){
        try{
            return await userModel.findByIdAndUpdate(userId,{$set:{name:name,email:email,gender:gender}},{new:true});
        }catch(err){
            console.log(err);
            throw new Error("something went wrong while getting details");
        }
    }
}