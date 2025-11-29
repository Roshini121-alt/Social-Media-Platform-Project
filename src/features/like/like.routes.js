import express from "express";
import { LikeController } from "./like.controller.js";

const likeController=new LikeController();
const likeRouter=express.Router();

likeRouter.get('/:id',(req,res)=>likeController.getLikes(req,res));
likeRouter.post('/toggle/:id',(req,res)=>likeController.toggleLikes(req,res));

export default postRouter;