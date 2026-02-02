import { Schema, model } from "mongoose";


const adminsSchema = new Schema({
  username: { 
    type: String, 
    required: true, 
    unique: true 
},
  password:{ 
    type: String, 
    required: true 
},
  role: { 
    type: String, 
    enum: ["ADMIN", "SUPERADMIN"], 
    default: "ADMIN"}
}, { timestamps: true });




export const adminsModel = model("Admins", adminsSchema);
