import { branchesModel } from "../models/branches.model.js";
import  {transportsModel}  from "../models/transports.model.js";
import { BadRequestError, NotFoundError, InternalServerError } from "../utils/errors.js";
import { extname, join } from "path";
import fs from "fs"

class TransportsService {
  async addTransport(req) {
    const { branch, model, color, price } = req.body;
    const file = req.files?.img;

    const branchExists = await branchesModel.findById(branch);
    if (!branchExists) {
      throw new NotFoundError(404, "Branch not found");
    }

    // const exists = await transportModel.findOne({ branch, model, color });
    // if (exists) {
    //   throw new BadRequestError(400, "Transport already exists in this branch");
    // }

    if (!file) {
      throw new BadRequestError(400, "Image required");
    }

  
    const allowed = [".jpg", ".jpeg", ".png", ".svg"];
    const ext = extname(file.name);

    if (!allowed.includes(ext)) {
      throw new BadRequestError(400, "Invalid image format");
    }

  
    const fileName = Date.now() + ext;
    const uploadPath = join(process.cwd(), "src", "uploads", fileName);

    await file.mv(uploadPath);


    const transport = await transportsModel.create({
      branch,
      model,
      color,
      price,
      img: fileName,
    })
    const populateTarnsport= await transportsModel.findById(transport._id).populate("branch")  // bu yerda  har doim  collection nomi emas ref qilib ulangan narsa nomi maslana branch
    
    return {
        status:201,
        message:"Transport is succesfully created ✅",
        populateTarnsport
    };
  }
  async getAllTransports(){
    const transports= await transportsModel.find().populate("branch")
    return{
      status:200,
      message:"All transports",
      data:transports
    }
  }
  async getOneTransport(req){
      const id= req.params.id
      const findTransport= await transportsModel.findById({_id:id}).populate("branch")
      if(!findTransport){
          throw new NotFoundError(404,"This is transport is not found ❌")
      }
      return{
        status:200,
        message:"Transport is finded",
        findTransport
      }
  }
  async changeTransport(req) {
    const { id } = req.params;
    const { branch, model, color, price } = req.body;
    const file = req.files?.img;

    const transport = await transportsModel.findById(id);
    if (!transport) {
      throw new NotFoundError(404, "Transport not found");
    }

    if (branch) {
      const branchExists = await branchesModel.findById(branch);
      if (!branchExists) {
        throw new NotFoundError(404, "Branch not found");
      }
      transport.branch = branch;
    }

    if (model) transport.model = model;
    if (color) transport.color = color;
    if (price) transport.price = price;

    if (file) {
      const allowed = [".jpg", ".jpeg", ".png", ".svg"];
      const ext = extname(file.name);

      if (!allowed.includes(ext)) {
        throw new BadRequestError(400, "Invalid image format");
      }

      // eski rasmni o‘chirish
      if (transport.img) {
        const oldPath = join(process.cwd(), "src", "uploads", transport.img);
        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
        }
      }

      // yangi rasmni saqlash
      const fileName = Date.now() + ext;
      const uploadPath = join(process.cwd(), "src", "uploads", fileName);
      await file.mv(uploadPath);

      transport.img = fileName;
    }

    await transport.save();

    await transport.populate("branch", "name address");

    return {
      status: 200,
      message: "Transport successfully updated ✅",
      transport
    };
  }
   async deleteTransport(req) {
    const { id } = req.params;

    const transport = await transportsModel.findById(id);
    if (!transport) {
      throw new NotFoundError(404, "Transport not found");
    }

    if (transport.img) {
      const imgPath = join(process.cwd(), "src", "uploads", transport.img);
      if (fs.existsSync(imgPath)) {
        fs.unlinkSync(imgPath);
      }
    }

    await transportsModel.findByIdAndDelete(id);

    return {
      status: 200,
      message: "Transport successfully deleted 🗑️"
    };
  }
}

export default new TransportsService();
