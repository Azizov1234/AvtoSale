import adminService from "../services/admins.service.js";

class AdminsController {

  async addAdmin(req, res, next) {
    try {
      const data = await adminService.addAdmin(req.body);
      res.status(data.status).json(data);
    } catch (err) {
      next(err);
    }
  }

  async changeAdmin(req, res, next) {
    try {
      const data = await adminService.changeAdmin(req.params.id, req.body);
      res.status(data.status).json(data);
    } catch (err) {
      next(err);
    }
  }

  async deleteAdmin(req, res, next) {
    try {
      const data = await adminService.deleteAdmin(req.params.id);
      res.status(data.status).json(data);
    } catch (err) {
      next(err);
    }
  }

  async getAllAdmins(req, res, next) {
    try {
      const data = await adminService.getAllAdmins();
      res.status(data.status).json(data);
    } catch (err) {
      next(err);
    }
  }

  async getAdminInfo(req, res, next) {
    try {
      const data = await adminService.getAdminInfo(req.params.id);
      res.status(data.status).json(data);
    } catch (err) {
      next(err);
    }
  }

}

export default new AdminsController();
