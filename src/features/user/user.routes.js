import express from 'express';
import { UserController } from './user.controller.js';

const userRoutes=express.Router();
const userController=new UserController();

userRoutes.get('/get-details/:userId',(req,res)=>userController.getUserDetails(req,res));
userRoutes.get('/get-all-details',(req,res)=>userController.getAllUsers(req,res));
userRoutes.put('/update-details/:userId',(req,res)=>userController.updateDetails(req,res));
userRoutes.post('/signup',(req,res,next)=>userController.signUp(req,res,next));
userRoutes.post('/signin',(req,res)=>userController.signIn(req,res));

export default userRoutes;