import bcrypt from "bcrypt"; 
import { UserRepository } from "./user.repository.js";
import jwt from "jsonwebtoken";

export class UserController{
    constructor(){
        this.userRepository=new UserRepository;
    }

    async signUp(req,res,next){
        try{
            const {name,email,password,gender}=req.body;

            //hash the password
            const hashedPassword=await bcrypt.hash(password,12);
            const user=await this.userRepository.signUp(name,email,hashedPassword,gender);
            res.status(201).send(user);
        }catch(err){
            console.log(err);
            next(err);
        }
    }

    async signIn(req,res){
        try{
            console.log(req.body);
            const {email,password}=req.body;
            const user=await this.userRepository.findByMail(email);
            if(!user){
                res.status(400).send("Invalid credentials")
            }else{
                const result=await bcrypt.compare(password,user.password);
                if(result){
                    //create the token
                    const token=jwt.sign({userID:user._id,email:user.email},"practiceToken",{expiresIn:"1h"});
                    res.status(200).send(token)
                }else{
                    res.status(400).send("incorrect credentials")
                }
            }    
        }catch(err){
            console.log(err);
            res.status(400).send("Invalid credentials");
        }
    }

    async getUserDetails(req,res){
        try{
            const userId=req.param.userId;
            const user=await this.userRepository.getUserDetails(userId);
            if(user){
                res.status(200).send(user)
            }else{
                res.status(400).send("cannot get details of user")
            }
        }catch(err){
            console.log(err);
            res.status(400).send("cannot get details of user")
        }
    }

    async getAllUsers(req,res){
        try{
            const users=await this.userRepository.getAllUsers();
            if(users){
                res.status(200).send(users)
            }else{
                res.status(400).send("No users")
            }
        }catch(err){
            console.log(err);
            res.status(400).send("No users")
        }
    }

    async updateDetails(req,res){
        try{
            const userId=req.param.userId;
            const {name,email,gender}=req.body;
            const updatedUser=await this.userRepository.updateDetailsOfUser(userId,name,email,gender);
            if(updatedUser){
                res.status(200).send(updatedUser)
            }else{
                res.status(400).send("cannot get details of user")
            }
        }catch(err){
            console.log(err);
            res.status(400).send("cannot get details of user")
        }
    }
}