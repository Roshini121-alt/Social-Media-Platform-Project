import dotenv from "dotenv"
dotenv.config();

import express from "express";
import { connectUsingMongoose } from "./src/config/mongoose.js";
import jwtAuth from "./src/middlewares/jwt.middleware.js";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import userRoutes from "./src/features/user/user.routes.js";
import postRouter from "./src/features/post/post.routes.js";
import commentRouter from "./src/features/comment/comment.routes.js";
import requestRouter from "./src/features/frndRequest/frnds.routes.js";
import resetRouter from "./src/features/reset password/reset.routes.js";

//1.import and create server from express
const server=express();
server.use(bodyParser.json());

server.use('/api/users',userRoutes);
server.use('/api/posts',jwtAuth,postRouter);
server.use('/api/comments',jwtAuth,commentRouter);
server.use('/api/friends',jwtAuth,requestRouter);
server.use('/api/otp',jwtAuth,resetRouter);

//2.default request handler
server.get('/',(req,res)=>{
    res.send("Welcome to Social Media Project")
});


//4.Error handler middleware---we had added this middleware which handles any error inside application if it is thrown
server.use((err,req,res,next)=>{
    if(err instanceof mongoose.Error.ValidationError){
        res.status(400).send(err.message);
    }

    //server error
    res.status(500).send("something went wrong try again")
});

//5.handle 404 request 
server.use((req,res)=>{
    res.send("API not Found.Please check documentation for more information")
});

//6.specify port
server.listen(3100,()=>{
    console.log("server is listening on port 3100");
    connectUsingMongoose();
});