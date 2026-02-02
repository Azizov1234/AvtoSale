import staffsService from "../services/staffs.service.js"

class StaffsController {
    async getAllStaffs(req, res, next) {
        try {
            const data = await staffsService.getAllStaffs()
            if (data) {
                res.status(data.status).json(data)
            }
        } catch (error) {
            next(error)
        }
    }
    async getOneStaff(req, res, next) {
        try {
            const data = await staffsService.getOneStaff(req)
            if (data) {
                res.status(data.status).json(data)
            }
        } catch (error) {
            next(error)
        }
    }
    async deleteStaff(req, res, next) {
        try {
            const data = await staffsService.deleteStaff(req)
            if (data) {
                res.status(data.status).json(data)
            }
        } catch (error) {
            next(error)
        }
    }
    async updateStaff(req, res, next) {
        try {
            const data = await staffsService.updateStaff(req)
            if (data) {
                res.status(data.status).json(data)
            }
        } catch (error) {
            next(error)
        }
    }
}
export default new StaffsController()