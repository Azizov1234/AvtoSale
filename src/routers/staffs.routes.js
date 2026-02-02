import { Router } from "express";
import staffsController from "../controllers/staffs.controller.js";
import { roleGuard } from "../middlewares/roleGuard.guard.js";
import checkToken from "../middlewares/checkToken.js";
import validate from "../middlewares/validate.js";

const staffsRouter = Router()

staffsRouter
    .get("/api/staffs/all", checkToken, roleGuard("STAFF", "read", ["SUPERADMIN", "ADMIN"]), staffsController.getAllStaffs)
    .get("/api/staffs/:id", checkToken, roleGuard("STAFF", "read", ["SUPERADMIN", "ADMIN"]), staffsController.getOneStaff)
    .delete('/api/staff/delete/:id', checkToken, roleGuard("STAFF", "delete", ["SUPERADMIN", "ADMIN"]), staffsController.deleteStaff)
    .put("/api/staff/update/:id", checkToken, roleGuard("STAFF", "update", ["SUPERADMIN", "ADMIN"]), validate.staffUpdate, staffsController.updateStaff)

export default staffsRouter



