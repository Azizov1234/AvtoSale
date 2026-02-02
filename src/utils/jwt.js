import { config } from "dotenv"
config()
import Jwt from "jsonwebtoken"
export function changeJWT(id,username,role,time) {
    return Jwt.sign({
        id:id,
        username:username,
        role:role
    },process.env.JWT_SECRET_KEY,{expiresIn:time})
}
export function verifyJWT(token,secretKey){
    return Jwt.verify(token,secretKey)
}