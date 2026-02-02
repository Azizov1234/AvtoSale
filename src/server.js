import express from "express"
import fileUpload from "express-fileupload"
import { config } from "dotenv"
import { connectDB } from "./db/config.js"
import errorHandler from "./middlewares/errorHandler.js"
import authRouter from "./routers/auth.routes.js"
import staffsRouter from "./routers/staffs.routes.js"
import branchesRouter from "./routers/branches.route.js"
import transportsRouter from "./routers/transports.routes.js"
import adminsRouter from "./routers/admins.routes.js"
import permissionsRouter from "./routers/permissions.routes.js"
connectDB()
config()
import { adminsModel } from "./models/admins.model.js"
import { hashPassword } from "./utils/bcrypt.js"



const createSuperAdmin = async () => {
  const exists = await adminsModel.findOne({ role: "SUPERADMIN" });
  if (exists) return;

  const hashedPassword = await hashPassword(process.env.SUPER_ADMIN_PASSWORD)
    const username=process.env.SUPER_ADMIN_USERNAME
  await adminsModel.create({
    username: username,
    password: hashedPassword,
    role: "SUPERADMIN"
  });

  console.log("Super admin created!");
};

createSuperAdmin();


const app = express()

app.use(express.json())
app.use(fileUpload())
app.use(authRouter)
app.use(staffsRouter)
app.use(branchesRouter)
app.use(transportsRouter)
app.use(adminsRouter)
app.use(permissionsRouter)
app.use(errorHandler)
app.listen(process.env.PORT,()=>console.log("🐾 Server is running..."))
