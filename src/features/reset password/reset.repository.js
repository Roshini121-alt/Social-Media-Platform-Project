import mongoose from "mongoose";
import { otpSchema } from "./reset.schema.js";
import { userSchema } from "../user/user.schema.js";
import bcrypt from "bcrypt";
import crypto from "crypto"; // ✅ For generating random OTPs

const resetModel=mongoose.model('otpReset',otpSchema);
const userModel=mongoose.model('user',userSchema);


export class ResetRepository{
    async generateOtp(userId){
        try{
            const otp=crypto.randomInt(100000,999999).toString();// Generates 6-digit OTP
            const expiresIn=new Date(Date.now()+5*60*1000)// expires in 5 minutes
            const otpDocument=new resetModel({userId,otp,expiresIn});
            await otpDocument.save();
            return otp;
        }catch(err){
            console.log(err);
            throw new Error("cannot generate otp")
        }
    }

    async verifyOtp(userId,enteredOtp){
        try{
            const otpRecord=await resetModel.findOne(userId);
            if(!otpRecord || otpRecord.expiresIn<new Date()){
                throw new Error("otp invalid or expired");
            }

            if(otpRecord.otp!=enteredOtp){
                throw new Error("INcorrect otp");
            }

            await resetModel.deleteOne({userId,otp:enteredOtp});//remove or delete used otp's
            return true //otp verified successfully
        }catch(err){
            console.log(err);
            throw new Error("cannot verify otp")
        }
    }

    async resetPassword(email,password){
        try{
            const userFound=await userModel.findOne({email:email});
            if(!userFound){
                throw new Error("cannot reset password")
            }

            const hashedPassword=await bcrypt.hash(password,12);
            userFound.password=hashedPassword;
            return await userFound.save();
        }catch(err){
            console.log(err);
            throw new Error("cannot reset password")
        }
    }
}
