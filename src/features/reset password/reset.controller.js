import { ResetRepository } from "./reset.repository.js";

export class ResetController{
    constructor(){
        this.resetRepository=new ResetRepository();
    }

    //request is sent to generate OTP-- and generated otp is stored in database(used the stored otp for verification)
    async sendOtp(req,res){
        try{
            const userId=req.userId;
            const otp=await this.resetRepository.generateOtp(userId);
            res.status(201).json({message:"otp sent",otp})
        }catch(err){
            console.log(err);
            res.status(400).send("something went wrong")
        }
    }

    async verifyOtp(req,res){
        try{
            const userId=req.userId;
            const {otp}=req.body;
            const isValid=await this.resetRepository.verifyOtp(userId,otp);
            if(isValid){
                res.status(200).json({message:"otp verified successfully"})
            }else{
                res.status(200).json({message:"otp is wrong/Invalid otp"})
            }
        }catch(err){
            console.log(err);
            res.status(400).send("something went wrong")
        }
    }

    async resetPassword(req,res){
        try{
            const {email,password}=req.body;
            const user=await this.resetRepository.resetPassword(email,password);
            if(user){
                res.status(200).json({message:"password reset successful"})
            }else{
                res.status(200).json({message:"password reset unsuccessful,please try again"})
            }
        }catch(err){
            console.log(err);
            res.status(400).send("something went wrong")
        }
    }
}