import  {permissionsModel}  from "../models/permisions.model.js";
import { BadRequestError, NotFoundError } from "../utils/errors.js";
class PermissionsService{
    
    async addPermission(req) {
        const {admin_id,permissions}=req.body
        if(!admin_id ){
            throw new BadRequestError("Admin id bo'lish kerak ")
        }
        if(!permissions.length){
            throw new BadRequestError("Permissionsni kiriting iltimos")
        }
        const existPermision= await permisionModel.findOne({admin_id:admin_id})
        if(existPermision) throw new BadRequestError(400,"This is admin or superadmin already existed")
        const newPermissions= await permisionModel.create({admin_id,permissions})
            return  {   
                status: 201,
                message: "Permission created ✅",
                data: newPermissions
            }
    }
    async updatePermission(req){
        const {id}=req.body
        const {model,actions}=req.body

        const permision= await permissionsModel.findOne({admin_id:id})
        if(!permision)throw new NotFoundError(404," This is Admin is  not found ❌")
        
        const existPermision=permision.permissions.find(p=>p.model=model)
        if(existPermision){
            actions.forEach(a => {
                if(!existPermision.actions.includes(a)){
                    existPermision.actions.push(a)
                }
        })
        }else{
            permision.permissions.push({model})
        }
        await permision.save()
        return{ 
            status: 200,
            message: "Permission updated ✅"
        }
           
    }
    async getAllPermissions(){
        return {
            status:200,
            data: await permissionsModel.find().populate("admin_id")
        }
    }

    async getPermissionByAdmin(req){
        const {id}=req.params
        const findAmdin= await permissionsModel.findOne({admin_id:id}).populate("admin_id")
        if(!findAmdin)throw new NotFoundError(404,"This is Admin not found")
        return{
            status:200,
            data:findAmdin
        }
    
    }
    async  deletePermission(req) {
        const {id}=req.params

        const deletePermission= await permissionsModel.findByIdAndDelete({admin_id:id})
        if(!deletePermission){
            throw new NotFoundError(404,"This is admin not found")
        }
        return{
            status:200,
            message:"Admin is succesfully deleted ✅"
        }
    }
}
export default new PermissionsService()