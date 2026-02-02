import { Router } from "express";
import branchesController from "../controllers/branches.controller.js";
import checkToken from "../middlewares/checkToken.js";
import { roleGuard } from "../middlewares/roleGuard.guard.js";
import validate from "../middlewares/validate.js";


const branchesRouter = Router();

branchesRouter
        .post("/api/branches/add", checkToken, roleGuard("BRANCH", "create", ["SUPERADMIN", "ADMIN"]), validate.branch, branchesController.addBranch)
        .put("/api/branches/update/:id", checkToken, roleGuard("BRANCH", "update", ["SUPERADMIN", "ADMIN"]), validate.branch, branchesController.changeBranch)
        .delete("/api/branches/delete/:id", checkToken, roleGuard("BRANCH", "delete", ["SUPERADMIN", "ADMIN"]), branchesController.deleteBranch)
        .get("/api/branches/all", checkToken, roleGuard("BRANCH", "read", ["SUPERADMIN", "ADMIN"]), branchesController.getAllBranches)
        .get("/api/branches/one/:id", checkToken, roleGuard("BRANCH", "read", ["SUPERADMIN", "ADMIN"]), branchesController.getBranchInfo);


export default branchesRouter;

