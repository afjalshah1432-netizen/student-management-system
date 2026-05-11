import Student from "../models/Student.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import Feedback from "../models/Feedback.js";
dotenv.config();

export const register=async(req,res)=>{
    try{
        const {name,email,city,course,collage,password,cpassword}=req.body;
        const file=req.file;
        if(password!==cpassword){
            return res.status(400).send({msg:"both password does not match"});
        }
        const exists=await Student.findOne({email});
        if(exists){
            return res.status(400).send({msg:"student already exists"});
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const student=new Student({name,email,city,course,collage,password:hashedPassword,profilePicPath:file.path});
        await student.save();
        return res.status(200).send({msg:"student register successfully"});
    }
    catch(err){
        console.log(err);
        console.log(err.message);
        return res.status(500).send({msg:"'/register' server internal error"});
    }
}

export const login=async(req,res)=>{
    try{
        const {email,password}=req.body;
        const user=await Student.findOne({email});
        if(email==process.env.ADMIN && password==process.env.ADMINPASSWORD){
            const token1=jwt.sign({email},process.env.JWTSECRET,{expiresIn:"7d"});
            return res.status(200).send({msg:"admin login successfully",role:"admin",email:"admin321@gmail.com",token:token1});
        }
        if(!user){
            return res.status(400).send({msg:"student not exits"})
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).send({msg:"password does not match"});
        }
        const token=jwt.sign({email},process.env.JWTSECRET,{expiresIn:"7d"});
        return res.status(200).send({msg:"student login successfully",user,token});
    }
    catch(err){
        console.log(err);
        console.log(err.message);
        return res.status(500).send({msg:"'/login' server internal error"});
    }
}

export const portal=async(req,res)=>{
    try{
        const user=await Student.findOne({email:req.user.email});
        if(!user){
            return res.status(400).send({msg:"user not login please login"});
        }
        return res.status(200).send(user);
    }
    catch(err){
        console.log(err);
        console.log(err.message);
        return res.status(500).send({msg:"'/portal' server internal error"})
    }
}

export const feedback=async(req,res)=>{
    try{
        const {name,email,course,category,message,rating}=req.body;
        const exist=await Feedback.findOne({email,message});
        if(exist){
            return res.status(400).send({msg:"feedback already exists"});
        }
        const feedback=new Feedback({name,email,course,category,message,rating});
        await feedback.save();
        return res.status(200).send({msg:"feedback send successfully"});
    }
    catch(err){
        console.log(err);
        console.log(err.message);
        return res.status(500).send({msg:"'/feedback' server internal error"})
    }
}