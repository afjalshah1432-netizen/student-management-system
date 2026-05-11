import mongoose from "mongoose";

const studentSchema=new mongoose.Schema({
    name:{
        type:String,
        minLength:4,
        maxLength:20,
        required:true,
        trim:true,
    },
    email:{
        type:String,
        minLength:8,
        maxLength:25,
        match:/^[a-z]+[0-9]+@[a-z]+\.[a-z]+/,
        required:true,
        trim:true,
        lowercase:true
    },
    password:{
        type:String,
        required:true,
        trim:true
    },
    city:{
        type:String,
        required:true,
        trim:true,
    },
    course:{
        type:String,
        required:true,
        trim:true,
    },
    collage:{
        type:String,
        required:true,
        trim:true,
        uppercase:true
    },
    profilePicPath:{
        type:String,
        required:true,
        trim:true
    },
    role:{
        type:String,
        trim:true,
        default:"student",
        enum:["student","admin"]
    },
    webdevlopment:{
        type:Number,
        min:0,
        max:100,
    },
    react:{
        type:Number,
        min:0,
        max:100,
    },
    nodejs:{
        type:Number,
        min:0,
        max:0,
    },
    javascript:{
        type:Number,
        min:0,
        max:100,
    },
    mongoDb:{
        type:Number,
        min:0,
        max:100,
    },
    payment:{
        type:Number,
        min:0,
        max:60000
    },
    paymentStatus:{
        type:String,
        default:"not-done",
        enum:["done","not-done","pending"]
    },
    duePayment:{
        type:Number,
        min:0,
        max:60000,
    }





});

export default mongoose.model("Student",studentSchema);