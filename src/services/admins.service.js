import  {adminsModel}  from "../models/admins.model.js";
import { hashPassword } from "../utils/bcrypt.js";
import { BadRequestError, NotFoundError } from "../utils/errors.js";
import bcrypt from "bcrypt";

class AdminsService {

  async addAdmin(data) {
    const exists = await adminsModel.findOne({ username: data.username });
    if (exists) throw new BadRequestError(400, "Admin with this username already exists");

    const admin = await adminsModel.create(data);

    return {
      status: 201,
      message: "Admin successfully created ✅",
      admin
    };
  }

  async changeAdmin(id, data) {
    const admin = await adminsModel.findById(id);
    if (!admin) throw new NotFoundError(404, "Admin not found");

    if (data.username) admin.username = data.username;
    if (data.password) admin.password = await hashPassword(data.password);
    if (data.role) admin.role = data.role;

    await admin.save();

    return {
      status: 200,
      message: "Admin successfully updated ✅",
      admin
    };
}

  async deleteAdmin(id) {
    const admin = await adminsModel.findByIdAndDelete(id);
    if (!admin) throw new NotFoundError(404, "Admin not found");

    return {
      status: 200,
      message: "Admin successfully deleted 🗑️",
      admin
    };
  }

  async getAllAdmins() {
    const admins = await adminsModel.find();
    return {
      status: 200,
      message: "Admins fetched successfully ✅",
      admins
    };
  }

  async getAdminInfo(id) {
    const admin = await adminsModel.findById(id);
    if (!admin) throw new NotFoundError(404, "Admin not found");

    return {
      status: 200,
      message: "Admin fetched successfully ✅",
      admin
    };
  }
}

export default new AdminsService();
