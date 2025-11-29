import { CommentRepository } from "./comment.repository.js";

export class CommentController{
    constructor(){
        this.commentRepository=new CommentRepository();
    }

    async addComment(req,res){
        try{
            const {text}=req.body;
            const postId=req.params.postId;
            const userId=req.userId;
            const newComment=await this.commentRepository.addCommentToPost(userId,postId,text);
            res.status(201).json({message:"comment is added",newComment})
        }catch(err){
            console.log(err);
            res.status(400).send("something went wrong")
        }
    }

    async getComments(req,res){
        try{
            const postId=req.params.postId;
            const comments=await this.commentRepository.getCommentsOfPost(postId);
            res.status(201).json({message:"comments of the post",comments})
        }catch(err){
            console.log(err);
            res.status(400).send("something went wrong")
        }
    }

    async updateComment(req,res){
        try{
            const commentId=req.params.commentId
            const userId=req.userId;
            const {text}=req.body;
            const updatedComment=await this.commentRepository.updateComments(commentId,userId,text);
            res.status(201).json({message:"updated comment",updatedComment})
        }catch(err){
            console.log(err);
            res.status(400).send("something went wrong")
        }
    }

    async deleteComment(req,res){
        try{
            const commentId=req.params.commentId
            const userId=req.userId;
            const deletedComment=await this.commentRepository.deleteComment(commentId,userId);
            res.status(201).json({message:"deleted comment",deletedComment})
        }catch(err){
            console.log(err);
            res.status(400).send("something went wrong")
        }
    }
}