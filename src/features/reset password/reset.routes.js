import express from "express";
import { ResetController } from "./reset.controller.js";


const resetRouter=express.Router();
const resetController=new ResetController();

resetRouter.post('/send',(req,res)=>resetController.sendOtp(req,res));
resetRouter.post('/verify',(req,res)=>resetController.verifyOtp(req,res));
resetRouter.post('/reset-password',(req,res)=>resetController.resetPassword(req,res));


export default resetRouter;