import permisionsService from "../services/permisions.service.js"
class PermisionsController{
    async addPermision(req,res,next){
        try {
            const data= await permisionsService.addPermission(req)
            if(data){
                res.status(data.status).json(data)
            }
        } catch (error) {
            next(error)
        }
    }
     async updatePermision(req,res,next){
        try {
            const data= await permisionsService.updatePermission(req)
            if(data){
                res.status(data.status).json(data)
            }
        } catch (error) {
            next(error)
        }
    }
    async deletePermision(req,res,next){
        try {
            const data= await permisionsService.deletePermission(req)
            if(data){
                res.status(data.status).json(data)
            }
        } catch (error) {
            next(error)
        }
    }
    async  allPermisions(req,res,next){
        try {
            const data= await permisionsService.getAllPermissions(req)
            if(data){
                res.status(data.status).json(data)
            }
        }catch (error) {
            next(error)
        }
    }
    async  getPermissionByAdmin(req,res,next){
        try {
            const data= await permisionsService.getPermissionByAdmin(req)
            if(data){
                res.status(data.status).json(data)
            }
        }catch (error) {
            next(error)
        }
    }

    
}
export default new PermisionsController()