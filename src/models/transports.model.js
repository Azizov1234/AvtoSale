import mongoose, { model, Schema } from "mongoose";


const transportsSchema= new Schema({
    branch:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Branches",
        required:true
    },
    model:{
        type:String,
        max: 40,
        min:3,
        required:true
    },
    color:{
        type:String,
        required:true
    },
    img:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        min:0,
        required:true
    }

},{timestamps:true})
export const transportsModel= model("Transports",transportsSchema)