import mongoose from "mongoose";
import { frndRequestSchema } from "./frnds.schema.js";

const requestModel=mongoose.model("frndRequest",frndRequestSchema);

export class FrndRequestRepository{
    async SendFriendRequest(userId,friendId){
        try{
            const requestAlreadySent=await requestModel.findOne({$or:[{recevier:userId,requester:friendId},{requester:userId,recevier:friendId}]});
            if(requestAlreadySent){
                throw new Error("request already sent")
            }
            const newRequest=new requestModel({
                recevier:userId,
                requester:friendId
            });
            return await newRequest.save();
        }catch(err){
            console.log(err);
            throw new Error("cannot send request")
        }
    }

    async userFrnds(userId){
        try{
            return await requestModel.find({$or:[{recevier:userId,status:"accepted"},{requester:userId,status:"accepted"}]}).populate("requester")
        }catch(err){
            console.log(err);
            throw new Error("cannot get user's friends")
        }
    }

    async pendingRequestOfUser(userId){
        try{
            return await requestModel.find({recevier:userId,status:"pending"}).populate("requester")
        }catch(err){
            console.log(err);
            throw new Error("cannot get pending requests")
        }
    }



    async toggleFriend(userId,friendId){
        try{
            const request=await requestModel.findOne({$or:[{recevier:userId,requester:friendId},{requester:userId,recevier:friendId}]});

            if (!request) {
                throw new Error("Friend request not found.");
            }

            if(request.status=="accepted"){
                request.status="rejected";
            }else if(request.status=="rejected"){
                request.status="accepted";
            }else{
                request.status="accepted";
            }
            
            return await request.save();
        }catch(err){
            console.log(err);
            throw new Error("cannot change friendship status")
        }
    }

    async manageFriendRequest(friendId,action){
        try{
            if(action!="accepted" && action!="rejected"){
                throw new Error("Invalid action")
            }
            return await requestModel.findByIdAndUpdate(friendId,{$set:{status:action}},{new:true});
        }catch(err){
            console.log(err);
            throw new Error("cannot manage requests")
        }
    }
}