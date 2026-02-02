import { Router } from "express";
import permisionsController from "../controllers/permisions.controller.js";
import checkToken from "../middlewares/checkToken.js";
import { roleGuard } from "../middlewares/roleGuard.guard.js";
import validate from "../middlewares/validate.js";

const permissionsRouter = Router()

permissionsRouter
    .post("/api/permissions/post", checkToken, roleGuard("ADMIN", "create", ["SUPERADMIN", "ADMIN"]), validate.permission, permisionsController.addPermision)
    .delete("/api/permissions/delete/:id", checkToken, roleGuard("ADMIN", "delete", ["SUPERADMIN", "ADMIN"]), permisionsController.deletePermision)
    .put("/api/permissions/update/:id", checkToken, roleGuard("ADMIN", "update", ["SUPERADMIN", "ADMIN"]), validate.permission, permisionsController.updatePermision)
    .get("/api/permissions/all", checkToken, roleGuard("ADMIN", "read", ["SUPERADMIN", "ADMIN"]), permisionsController.allPermisions)
    .get("/api/permissions/one/:id", checkToken, roleGuard("ADMIN", "read", ["SUPERADMIN", "ADMIN"]), permisionsController.getPermissionByAdmin)

export default permissionsRouter


