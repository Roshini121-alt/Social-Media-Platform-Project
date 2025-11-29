import { FrndRequestRepository } from "./frnds.repository.js";


export class FrndRequestController{
    constructor(){
        this.frndRequestRepository=new FrndRequestRepository();
    }

    //send friend request
    async sendRequest(req,res){
        try{
            const userId=req.userId;
            const friendId=req.params.friendId;
            const request=await this.frndRequestRepository.SendFriendRequest(userId,friendId);
            res.status(200).send(request);
        }catch(err){
            console.log(err);
            res.status(400).send("something went wrong")
        }
    }

    //user's friends-here userId means the recevier who login
    async getFriends(req,res){
        try{
            const userId=req.userId;
            const friends=await this.frndRequestRepository.userFrnds(userId);
            res.status(200).send(friends);
        }catch(err){
            console.log(err);
            res.status(400).send("something went wrong")
        }
    }

    async getPendingRequest(req,res){
        try{
            const userId=req.userId;
            const pendingFrnds=await this.frndRequestRepository.pendingRequestOfUser(userId);
            res.status(200).send(pendingFrnds);
        }catch(err){
            console.log(err);
            res.status(400).send("something went wrong")
        }
    }

    //here friendId means requester ,who has send you friend request 
    async toggleFriendShip(req,res){
        try{
            const userId=req.userId;
            const friendId=req.params.friendId;
            const frndRequest=await this.frndRequestRepository.toggleFriend(userId,friendId);
            res.status(200).send(frndRequest);
        }catch(err){
            console.log(err);
            res.status(400).send("something went wrong")
        }
    }

    //accept/reject the friend request
    async manageFriendRequest(req,res){
        try{
            const friendId=req.params.friendId;
            const {action}=req.body;
            const frndRequest=await this.frndRequestRepository.manageFriendRequest(friendId,action);
            res.status(200).send(frndRequest);
        }catch(err){
            console.log(err);
            res.status(400).send("something went wrong")
        }
    }
}