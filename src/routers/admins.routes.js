import { Router } from "express";
import AdminController from "../controllers/admins.controller.js";
import checkToken from "../middlewares/checkToken.js";
import { roleGuard } from "../middlewares/roleGuard.guard.js";
import validate from "../middlewares/validate.js";

const adminsRouter = Router();

adminsRouter
    .post("/api/admins/add", validate.admin, AdminController.addAdmin)
    .put("/api/admins/update/:id", checkToken, roleGuard("ADMIN", "update", ["SUPERADMIN", "ADMIN"]), validate.admin, AdminController.changeAdmin)
    .delete("/api/admins/delete/:id", checkToken, roleGuard("ADMIN", "delete", ["SUPERADMIN", "ADMIN"]), AdminController.deleteAdmin)
    .get("/api/admins/all", checkToken, roleGuard("ADMIN", "read", ["SUPERADMIN", "ADMIN"]), AdminController.getAllAdmins)
    .get("/api/admins/one/:id", checkToken, roleGuard("ADMIN", "read", ["SUPERADMIN", "ADMIN"]), AdminController.getAdminInfo)

export default adminsRouter


