import { PostRepository } from "./post.repository.js";


export class PostController{
    constructor(){
        this.postRepository=new PostRepository();
    }

    async createPost(req,res){
        try{
            const {caption,imageUrl}=req.body;
            const userId=req.userId;
            const post=await this.postRepository.createPost(userId,caption,imageUrl);
            if(post){
                res.status(200).json({message:"post created successfully",post});
            }else{
                res.status(400).json({message:"post cannot be created"});
            }
        }catch(err){
            console.log(err);
            res.status(400).send("something went wrong")
        }
    }

    async allPost(req,res){
        try{
            const posts=await this.postRepository.allPosts();
            res.status.send(posts);
        }catch(err){
            console.log(err);
            res.status(400).send("something went wrong")
        }
    }

    async getPost(req,res){
        try{
            const id=req.params.postId;
            const post=await this.postRepository.getPost(id);
            if(post){
                res.status(200).send(post);
            }else{
                res.status(400).send("Request post is not present");
            }
        }catch(err){
            console.log(err);
            res.status(400).send("something went wrong")
        }
    }

    async getUserPost(req,res){
        try{
            const id=req.params.userId;
            const posts=await this.postRepository.getUserPost(id);
            if(posts){
                res.status(200).send(posts);
            }else{
                res.status(400).send("Requested posts of userId is not present");
            }
        }catch(err){
            console.log(err);
            res.status(400).send("something went wrong")
        }
    }

    async updatePost(req,res){
        try{
            const postId=req.params.postId;
            const userId=req.userID;
            const updatedData=req.body;
            const updatedPost=await this.postRepository.updatePost(userId,postId,updatedData);
            if(updatedPost){
                res.status(200).json({message:"post updated successfully",updatedPost});
            }else{
                res.status(200).json({message:"post is not found"});
            }
        }catch(err){
            console.log(err);
            res.status(400).send("something went wrong")
        }
    }

    async deletePost(req,res){
        try{
            const postId=req.params.postId;
            const userId=req.userID;
            const deletedPost=await this.postRepository.deletePost(userId,postId);
            if(deletedPost){
                res.status(200).json({message:"post has been ddeleted successfully",deletedPost});
            }else{
                res.status(200).json({message:"post is not found"});
            }
        }catch(err){
            console.log(err);
            res.status(400).send("something went wrong")
        }
    }
}