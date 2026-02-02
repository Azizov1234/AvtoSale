import { branchesModel } from "../models/branches.model.js";
import { BadRequestError, NotFoundError } from "../utils/errors.js";

class BranchesService {

  async addBranch(branchData) {
    const exists = await branchesModel.findOne({ name: branchData.name });
    if (exists) {
      throw new BadRequestError(400, "Branch with this name already exists");
    }

    const branch = await branchesModel.create(branchData);

    return {
      status: 201,
      message: "Branch successfully created ✅",
      branch
    };
  }

  async changeBranch(id, updateData) {
    const updatedBranch = await branchesModel.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );
    if (!updatedBranch) throw new NotFoundError(404, "Branch not found");

    return {
      status: 200,
      message: "Branch successfully updated ✅",
      branch: updatedBranch
    };
  }

  async deleteBranch(id) {
    const deleted = await branchesModel.findByIdAndDelete(id);
    if (!deleted) throw new NotFoundError(404, "Branch not found");

    return {
      status: 200,
      message: "Branch successfully deleted 🗑️"
      
    };
  }

  async getAllBranches() {
    const branches = await branchesModel.find();
    return {
      status: 200,
      message: "Branches fetched successfully ✅",
      branches
    };
  }

  async getBranchInfo(id) {
    const branch = await branchesModel.findById(id);
    if (!branch) throw new NotFoundError(404, "Branch not found");

    return {
      status: 200,
      message: "Branch fetched successfully ✅",
      branch
    };
  }
}

export default new BranchesService();
