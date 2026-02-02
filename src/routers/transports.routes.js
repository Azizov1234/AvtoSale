import { Router } from "express";
import transportsController from "../controllers/transports.controller.js";
import checkToken from "../middlewares/checkToken.js";
import { roleGuard } from "../middlewares/roleGuard.guard.js";
import validate from "../middlewares/validate.js";

const transportsRouter = Router()

transportsRouter
    .post("/api/transports/post", checkToken, roleGuard("TRANSPORT", "create", ["SUPERADMIN", "ADMIN"]), validate.transport, transportsController.addTransport)
    .get("/api/transports/all", checkToken, roleGuard("TRANSPORT", "read", ["SUPERADMIN", "ADMIN"]), transportsController.getAllTransports)
    .get("/api/transports/one/:id", checkToken, roleGuard("TRANSPORT", "read", ["SUPERADMIN", "ADMIN"]), transportsController.getOneTransport)
    .put("/api/transports/update/:id", checkToken, roleGuard("TRANSPORT", "update", ["SUPERADMIN", "ADMIN"]), validate.transport, transportsController.changeTransport)
    .delete("/api/transports/delete/:id", checkToken, roleGuard("TRANSPORT", "delete", ["SUPERADMIN", "ADMIN"]), transportsController.deleteTransport)

export default transportsRouter

