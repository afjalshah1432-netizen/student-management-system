import Student from "../models/Student.js";
import bcrypt from "bcryptjs";
import Feedback from "../models/Feedback.js"
export const dash=async(req,res)=>{
    try{
        const totalStudent=await Student.aggregate([{$count:"totalStudent"}]);
        console.log(totalStudent);
        const totalStudent1=totalStudent[0].totalStudent;
        const totalFees=await Student.aggregate([{$group:{_id:null,totalFees:{$sum:"$payment"}}}]);
        console.log(totalFees);
        const totalFees1=totalFees[0].totalFees;
        const totalFeedback=await Feedback.aggregate([{$count:"totalFeedback"}]);
        console.log(totalFeedback);
        const totalFeedback1=totalFeedback[0].totalFeedback;
        const totalDue=await Student.aggregate([{$group:{_id:null,totalDue:{$sum:"$duePayment"}}}]);
        console.log(totalDue);
        const dueAmmount=totalDue[0].totalDue;
        return res.status(200).send({msg:"all dashboard data",totalFeedback:totalFeedback1,totalFees:totalFees1,totalStudent:totalStudent1,due:dueAmmount});
    }
    catch(err){
        console.log(err);
        console.log(err.message);
        return res.status(500).send({msg:"'/dash' server Internal error"})
    }
}

export const students=async(req,res)=>{
    try{
        let {limit,page,search}=req.query;
        limit=parseInt(limit);
        page=parseInt(page);
        let query={};
        let skip=(page-1)*limit;
        if(search){
            query.name={$regex:search,$options:"i"}
        }
        const total=await Student.countDocuments();
        const data=await Student.find(query).skip(skip).limit(limit);
        return res.status(200).send({msg:"all data is here",total,limit,page,data});
    }
    catch(err){
        console.log(err);
        console.log(err.message);
        return res.status(500).send({msg:"'/students' server Internal error"})
    }
}

export const addStudent=async(req,res)=>{
    try{
        const {name,email,password,city,course,collage}=req.body;
        const file=req.file;
        console.log(file);

        const user=await Student.findOne({email});
        const hashedPassword=await bcrypt.hash(password,10)
        if(user){
            const u=await Student.updateOne({email},{$set:{name,city,course,collage,password:hashedPassword}});
            if(u.matchedCount==1&& u.modifiedCount==1){
                return res.status(400).send({msg:"user already exist so is updated"});
            }
        }
        const student=new Student({name,email,password:hashedPassword,city,course,collage,profilePicPath:file?file.path:""});
        await student.save();
        return res.status(200).send({msg:"user added successfully"});
    }
    catch(err){
        console.log(err);
        console.log(err.message);
        return res.status(500).send({msg:"'/students' server Internal error"})
    }
}

export const updateStudent=async(req,res)=>{
    try{
        const {name,email,password,city,course,collage}=req.body;
        const user=await Student.findOne({email});
        const hashedPassword=await bcrypt.hash(password,10);
        if(!user){
            return res.status(400).send({msg:"user not exists please register"})
        }
        if(user){
            const u=await Student.updateOne({email},{$set:{name,city,course,collage,password:hashedPassword}});
            if(u.matchedCount==1&& u.modifiedCount==1){
                return res.status(200).send({msg:"user is updated"});
            }
        }
    }
    catch(err){
        console.log(err);
        console.log(err.message);
        return res.status(500).send({msg:"'/students' server Internal error"})
    }
}

export const deleteStudent=async(req,res)=>{
    try{
        const {email,password,status}=req.body;
        if(status!="yes"){
            return res.status(400).send({msg:"please update your status"});
        }
        const user=await Student.findOne({email});
        if(!user){
            return res.status(400).send({msg:"student not exists"})
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).send({msg:"password does not match"})
        }
        const deletestudent=await Student.deleteOne({email});
        if(deletestudent.deletedCount==1){
            return res.status(200).send({msg:"student deleted successfully"});
        }
    }
    catch(err){
        console.log(err);
        console.log(err.message);
        return res.status(500).send({msg:"'/update-student' server Internal error"})
    }
}

export const addResult=async(req,res)=>{
    try{
        const {email,webdevlopment,react,nodejs,javascript,mongoDb}=req.body;
        const exist=await Student.findOne({email});
        if(!exist){
            return res.status(400).send({msg:"student not exists please register"})
        }
        const addstudent=await Student.updateOne({email},{$set:{webdevlopment,react,nodejs,javascript,mongoDb}});
        if(addstudent.matchedCount==1&&addstudent.modifiedCount==1){
            return res.status(200).send({msg:"student result added successfully"})
        }
    }
    catch(err){
        console.log(err);
        console.log(err.message);
        return res.status(500).send({msg:"'/add-result' server Internal error"})
    }
}

export const updateResult=async(req,res)=>{
    try{
        const {email,webdevlopment,react,nodejs,javascript,mongoDb}=req.body;
        const exist=await Student.findOne({email});
        if(!exist){
            return res.status(400).send({msg:"student not exists please register"})
        }
        const addstudent=await Student.updateOne({email},{$set:{webdevlopment,react,nodejs,javascript,mongoDb}});
        if(addstudent.matchedCount==1&&addstudent.modifiedCount==1){
            return res.status(200).send({msg:"student result updated successfully"})
        }
    }
    catch(err){
        console.log(err);
        console.log(err.message);
        return res.status(500).send({msg:"'/update-result' server Internal error"})
    }
}

export const fees=async(req,res)=>{
    try{
        const {email,password,payment}=req.body;
        const user=await Student.findOne({email});
        if(!user){
            return res.status(400).send({msg:"user not exist"});
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).send({msg:"password does not match"});
        }
        if(user.paymentStatus=="done"){
            return res.status(200).send({msg:"student already payded fees"});
        }
        const totalPayment=60000;
        let duePayment=totalPayment-payment;
        let paymentStatus="not-done"
        if(payment>0){
            paymentStatus="pendig";
        }
        else if(payment==totalPayment){
            paymentStatus="done";
        }
        else{
            paymentStatus="not-done";
        }
        const updatefees=await Student.updateOne({email},{$set:{payment,duePayment,paymentStatus:paymentStatus}});
        if(updatefees.matchedCount==1 && updatefees.modifiedCount==1){
            return res.status(200).send({msg:"fees updated successfully"});
        }
        
    }
    catch(err){
        console.log(err);
        console.log(err.message);
        return res.status(500).send({msg:"'/fees' server Internal error"})
    } 
}

export const manageFeedback=async(req,res)=>{
    try{
        const data=await Feedback.find();
        return res.status(200).send(data);
    }
    catch(err){
        console.log(err);
        console.log(err.message);
        return res.status(500).send({msg:"'/manage feedback' server Internal error"})
    } 
}

export const feesData=async(req,res)=>{
    try{
        const data=await Student.find();
        return res.status(200).send(data);
    }
    catch(err){
        console.log(err);
        console.log(err.message);
        return res.status(500).send({msg:"'/manage feedback' server Internal error"})
    } 
}