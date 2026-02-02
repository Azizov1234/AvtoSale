import mongoose, { model, Schema }  from  "mongoose";

const staffsSchema= new Schema({
    branch:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Branches",
        required:true
    },
    username:{
        type:String,
        max:40,
        min:3,
        unique:true,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    birth_date:{
        type:Date,
        required:true
    },
    gender:{
        type:String,
        enum:["Female","Male"],
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    role:{
        type:String,
        default:"STAFF",
        enum:["STAFF"]
        
    }
},{timestamps:true})
export const staffsModel= model("Staffs",staffsSchema)