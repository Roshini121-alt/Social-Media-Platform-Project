import express from "express";
import { FrndRequestController } from "./frnds.controller.js";

const frndRequestController=new FrndRequestController();
const requestRouter=express.Router();

requestRouter.get('/get-friends/:userId',(req,res)=>frndRequestController.getFriends(req,res));
requestRouter.get('/get-pending-requests',(req,res)=>frndRequestController.getPendingRequest(req,res));
requestRouter.post('/send-request/:friendId',(req,res)=>frndRequestController.sendRequest(req,res));
requestRouter.post('/toggle-friendship/:friendId',(req,res)=>frndRequestController.toggleFriendShip(req,res));
requestRouter.post('/response-to-request/:friendId',(req,res)=>frndRequestController.manageFriendRequest(req,res));

export default requestRouter;
