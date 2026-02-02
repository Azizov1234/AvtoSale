import branchesService from "../services/branches.service.js";

class BranchController {

  async addBranch(req, res, next) {
    try {
      const data = await branchesService.addBranch(req.body);
      res.status(data.status).json(data);
    } catch (err) {
      next(err);
    }
  }

  async changeBranch(req, res, next) {
    try {
      const data = await branchesService.changeBranch(req.params.id, req.body);
      res.status(data.status).json(data);
    } catch (err) {
      next(err);
    }
  }

  async deleteBranch(req, res, next) {
    try {
      const data = await branchesService.deleteBranch(req.params.id);
      res.status(data.status).json(data);
    } catch (err) {
      next(err);
    }
  }

  async getAllBranches(req, res, next) {
    try {
      const data = await branchesService.getAllBranches();
      res.status(data.status).json(data);
    } catch (err) {
      next(err);
    }
  }

  async getBranchInfo(req, res, next) {
    try {
      const data = await branchesService.getBranchInfo(req.params.id);
      res.status(data.status).json(data);
    } catch (err) {
      next(err);
    }
  }

}

export default new BranchController();
