import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const auth=async(req,res,next)=>{
    const headers=req.headers.authorization;
    if(!headers){
        return res.status(400).send({msg:"token is not found"})
    }
    try{
        const token=headers.split(" ")[1];
        const decoded=jwt.verify(token,process.env.JWTSECRET);
        req.user=decoded;
        next();
    }
    catch(err){
        console.log(err.message);
        return res.status(401).send({msg:"token is not found"})
    }
}

export default auth