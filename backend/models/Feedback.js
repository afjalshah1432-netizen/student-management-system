import mongoose from "mongoose";

const feedbackSchema =new mongoose.Schema({
    name:{
        type:String,
        required:true,
        name:true
    },
    email:{
        type:String,
        required:true,
        trim:true
    },
    course:{
        type:String,
        required:true,
        trim:true
    },
    category:{
        type:String,
        required:true,
        trim:true,
    },
    message:{
        type:String,
        required:true,
        trim:true
    },
    rating:{
        type:Number,
        required:true,
        trim:true
    }
});

export default mongoose.model("Feedback",feedbackSchema);