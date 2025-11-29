import mongoose from "mongoose";
import { postSchema } from "./post.schema.js";

const postModel=mongoose.model('post',postSchema);

export class PostRepository{
    async createPost(userId,caption,imageUrl){
        try{
            const newPost=new postModel({userId:userId,caption:caption,imageUrl:imageUrl});
            return await newPost.save();
        }catch(err){
            console.log(err);
            throw new Error("cannot create a post")
        }
    }

    async allPosts(){
        try{
            return await postModel.find({});
        }catch(err){
            console.log(err);
            throw new Error("cannot fetch the posts")
        }
    }

    async getPost(postId){
        try{
            const post=await postModel.findById(postId);
            return post 
        }catch(err){
            console.log(err);
            throw new Error("cannot get a post")
        }
    }

    //return all the posts of the user
    async getUserPost(userId){
        try{
            return await postModel.find({userId:mongoose.Schema.Types.ObjectId(userId)});
        }catch(err){
            console.log(err);
            throw new Error("cannot get user's post")
        }
    }

    async updatePost(userId,postId,updatedData){
        try{
            return await postModel.findOneAndUpdate({userId:mongoose.Schema.Types.ObjectId(userId),_id:mongoose.Schema.Types.ObjectId(postId)},updatedData,{new:true})
        }catch(err){
            console.log(err);
            throw new Error("cannot update the post")
        }
    }

    async deletePost(userId,postId){
        try{
            return await postModel.findOneAndDelete({userId:mongoose.Schema.Types.ObjectId(userId),_id:mongoose.Schema.Types.ObjectId(postId)})
        }catch(err){
            console.log(err);
            throw new Error("cannot update the post")
        }
    }
}