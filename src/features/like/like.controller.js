import { LikeRepository } from "./like.repository.js";

export class LikeController{
    contructor(){
        this.likeRepository=new LikeRepository();
    }

    async getLikes(req,res){
        try{
            const id=req.params.id;
            const likes=await this.likeRepository.getLikes(id);
            res.status(200).send(likes);
        }catch(err){
            console.log(err);
            res.status(400).send("something went wrong")
        }
    }

    async toggleLikes(req,res){
        try{
            const id=req.params.id;
            const userId=req.userId;
            const likeUpdatedOfTarget=await this.likeRepository.toggleLike(id,userId);
            res.status(200).send(likeUpdatedOfTarget)
        }catch(err){
            console.log(err);
            res.status(400).send("something went wrong")
        }
    }
}