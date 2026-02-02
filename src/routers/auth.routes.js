import { Router } from "express";
import authController from "../controllers/auth.controller.js";
import validate from "../middlewares/validate.js";

const authRouter = Router()

authRouter
    .post("/api/register", validate.register, authController.register)
    .post("/api/login", validate.login, authController.login)
    .post("/api/login_admins", validate.login, authController.loginAdmins)

export default authRouter




