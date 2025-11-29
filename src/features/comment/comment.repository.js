import mongoose from "mongoose";
import { commentSchema } from "./comment.schema.js";
import { postSchema } from "../post/post.schema.js";

const commentModel=mongoose.model('comment',commentSchema);
const postModel=mongoose.model('post',postSchema);


export class CommentRepository{

    async addCommentToPost(userId,postId,text){
        try{
            const newComment=new commentModel({userId,postId,text});
            const savedComment=await newComment.save();
            // await postModel.findByIdAndUpdate(postId,{$push:{comments:savedComment._id}}); 
            //or(both above and below does same process)
            const post=await postModel.findById(comment.postId);
            post.comments.push(savedComment._id)
            return savedComment;
        }catch(err){
            console.log(err);
            throw new Error("cannot add new comment")
        }
    }

    async getCommentsOfPost(postId){
        try{
            const post= await postModel.findById(postId).populate("comments");
            return post.comments;
        }catch(err){
            console.log(err);
            throw new Error("cannot get comments")
        }
    }

    async updateComments(commentId,userId,text){
        try{
            const comment=await commentModel.findById(commentId);
            if(!comment){
                throw new Error("comment is not present")
            }

            const post=await postModel.findById(comment.postId);
            if(!post){
                throw new Error("post is not present")
            }

            if(comment.userId!=mongoose.Schema.Types.ObjectId(userId) && post.userId!=mongoose.Schema.Types.ObjectId(userId)){
                throw new Error("Unauthorized!, comment can be updated only by commentor or post owner")
            }

            // comment.text=text;
            // return await comment.save();
            //or (above and below steps can be used)
            return await commentModel.findByIdAndUpdate(commentId,{$set:{text:text}},{new:true})
        }catch(err){
            console.log(err);
            throw new Error("cannot update comment")
        }
    }

    async deleteComment(commentId,userId){
        try{
            const comment=await commentModel.findById(commentId);
            if(!comment){
                throw new Error("comment is not present")
            }

            const post=await postModel.findById(comment.postId);
            if(!post){
                throw new Error("post is not present")
            }

            if(comment.userId!=mongoose.Schema.Types.ObjectId(userId) && post.userId!=mongoose.Schema.Types.ObjectId(userId)){
                throw new Error("Unauthorized!, comment can be deleted only by commentor or post owner")
            }

            return await commentModel.findByIdAndDelete(commentId);
            //await commentModel.deleteOne({_id:commentId})-->will delete the comment but donot return the deleted comment 
            //but findByIdAndDelete will return the deleted comment object also
        }catch(err){
            console.log(err);
            throw new Error("cannot add new comment")
        }
    }
}