import { commentSchema } from "../comment/comment.schema.js";
import { postSchema } from "../post/post.schema.js";
import { likeSchema } from "./like.schema.js";
import mongoose from "mongoose";


const commentModel=mongoose.model('comment',commentSchema);
const postModel=mongoose.model('post',postSchema);
const likeModel=mongoose.model('like',likeSchema);

export class LikeRepository{
    
    async getLikes(id){
        try{
            const post=await postModel.findById(id).populate("userId").populate("likes");
            if(!post){
                const comment=await commentModel.findById(id).populate("userId").populate("likes");
                if(!comment){
                    throw new Error("comment not found")
                }
                return comment.likes
            }
            return post.likes
        }catch(err){
            console.log(err);
            throw new Error("cannot get likes")
        }
    }

    async toggleLike(id,userId){
        try{
            const post=await postModel.findById(id);
            if(!post){
                return await this.toggleLikeForComment(id,userId)
            }else{
                return await this.toggleLikeForPost(id,userId)
            }
        }catch(err){
            console.log(err);
            throw new Error("cannot add or remove like")
        }
    }

    async toggleLikeForPost(id,userId){
        try{
            const post=await postModel.findById(id);
            if(!post){
                throw new Error("post is not found");
            }

            const alreadyLiked=post.likes.includes(userId)
            let updatedPost;
            if(alreadyLiked){
                //remove the like and reduce the like count
                updatedPost=await postModel.findByIdAndUpdate(id,{$pull:{likes:userId},$inc:{likesCount:-1}},{new:true});
            }else{
                //add the like and increase the count
                updatedPost=await postModel.findByIdAndUpdate(id,{$push:{likes:userId},$inc:{likesCount:1}},{new:true});
            }
            return updatedPost;
        }catch(err){
            console.log(err);
            throw new Error("cannot add or remove like")
        }
    }

    async toggleLikeForComment(id,userId){
        try{
            const comment=await commentModel.findById(id);
            if(!comment){
                throw new Error("comment is not found")
            }

            const alreadyLiked=comment.likes.includes(userId);
            //using conditional/ternary operator
            const updatedComment=await commentModel.findByIdAndUpdate(
                id,
                alreadyLiked
                ? {$pull:{likes:userId},$inc:{likesCount:-1}}
                : {$push:{likes:userId},$inc:{likesCount:1}},
                {new:true}
            );

            return updatedComment;
        }catch(err){
            console.log(err);
            throw new Error("cannot add or remove likes")
        }
    }
}