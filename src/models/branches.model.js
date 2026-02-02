import { model, Schema } from "mongoose";

const branchesSchema=  new Schema({
    name:{
        type:String,
        max:30,
        min:3,
        required:true,
        unique:true
    },
    address:{
        type:String,
        max:200,
        min:1,
        required:true
    }
},{timestamps:true})
export const branchesModel=  model("Branches",branchesSchema)