import express from "express";
import { PostController } from "./post.controller.js";

const postController=new PostController();
const postRouter=express.Router();

postRouter.get('/all',(req,res)=>postController.allPost(req,res));
postRouter.get('/:postId',(req,res)=>postController.getPost(req,res));
postRouter.get('/user/:userId',(req,res)=>postController.getUserPost(req,res));
postRouter.post('/',(req,res)=>postController.createPost(req,res));
postRouter.put('/:postId',(req,res)=>postController.updatePost(req,res));
postRouter.delete('/:postId',(req,res)=>postController.deletePost(req,res));

export default postRouter;