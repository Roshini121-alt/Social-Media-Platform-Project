import jwt from "jsonwebtoken";

const jwtAuth=(req,res,next)=>{
    const token=req.headers['authorization']
    if(!token){
        res.status(401).send("unauthorized token")
    }

    try{
        const payload=jwt.verify(token,"practiceToken");
        req.userId=payload.userID;
        console.log(payload)
    }catch(err){
        res.status(401).send("unauthorized token")
    }

    next();
}

export default jwtAuth;
