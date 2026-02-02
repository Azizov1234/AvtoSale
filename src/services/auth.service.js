import { staffsModel } from "../models/staffs.model.js";
import { comparePassword, hashPassword } from "../utils/bcrypt.js";
import { BadRequestError, ConflictError, NotFoundError } from "../utils/errors.js";
import { changeJWT } from "../utils/jwt.js";
import { adminsModel } from "../models/admins.model.js";

class AuthService {
    async register(req) {
        const { username, password, repeat_password, role, branch, birth_date, gender, email } = req.body
        if (repeat_password !== password) {
            throw new BadRequestError(400, "Please check to your repeat password ❌")
        }

        const existUser = await staffsModel.findOne({
            $or: [
                { username },
                { email }
            ]
        })
        
        if (existUser) {
            throw new ConflictError(409, "Username or email already exists ❌");
        } 
        const passwordHash = await hashPassword(password)
        const newUser = await staffsModel.create({
            username,
            password: passwordHash,
            branch,
            birth_date,
            gender,
            email
        })

        const accessToken = changeJWT(newUser._id, username, newUser.role, "15m")
        return {
            status: 201,
            accessToken,
            message: "User is succesfully created ✅"
        }
    }
    async login(req) {
        const { username, password } = req.body
        let existUser = await staffsModel.findOne({ username })

        if (!existUser) {
            throw new NotFoundError(404, "User not found")
        }

        const passwordReHash = await comparePassword(password, existUser.password)

        if (!passwordReHash) {
            throw new BadRequestError(400, "Password or Username is wrong")
        }
        return {
            status: 200,
            accessToken: changeJWT(existUser._id,username, existUser.role, "15m"),
            message: "User succesfully logged"
        }

    }
  
    async loginAdmins(req){
        const { username, password } = req.body;

        if (!username || !password) {
            throw new BadRequestError("Username va password majburiy");
        }

        const admin = await adminsModel.findOne({ username });
        if (!admin) {
            throw new UnauthorizedError("Admin topilmadi");
        }

        const isMatch = await comparePassword(password, admin.password);
        if (!isMatch) {
            throw new UnauthorizedError("Parol noto'g'ri");
        }
        
        const token = changeJWT(admin._id,username,admin.role, "15m")
        console.log(token);

        return {status:200,
            token,
            admin
        };
    };





}
export default new AuthService()