import { staffsModel } from "../models/staffs.model.js";
import { hashPassword } from "../utils/bcrypt.js";
import { ConflictError, NotFoundError } from "../utils/errors.js";

class StaffsService{
    async getAllStaffs(){
        let staffs= await staffsModel.find()
        if(!staffs.length){
            return{
                status:200,
                message:"No staffs yet",
                data:[]
            }
        }
        return {
            status:200,
            message:"All staffs ✅",
            data:staffs
        }
    }
    async getOneStaff(req){
        const {id}= req.params
        const findStaff= await staffsModel.findById({_id:id})
        if(!findStaff){
            throw new NotFoundError(404,"This staff is not found")
        }
        return{
            status:200,
            message:"Staff is finded",
            data:findStaff
        }
    }
    async deleteStaff(req){
        const {id}=req.params

        const deleteUser= await staffsModel.findByIdAndDelete({_id:id})

        if(!deleteUser){
            throw new NotFoundError(404,"User is not found")
        }
        return {
            status:200,
            message:"Staff is succesfully deleted"
        }
        
    }


    async updateStaff(req){
       
    const { id } = req.params;
    const { password, ...otherFields } = req.body;
    
    if (password) {
        otherFields.password = await hashPassword(password)
    }

    const updatedStaff = await staffsModel.findByIdAndUpdate(
        id,
        { $set: otherFields },
        { new: true, runValidators: true }
    );

    if (!updatedStaff) {
        throw new NotFoundError(404, "Staff not found");
    }

    return {
        status: 200,
        message: "Staff updated successfully ✅",
        data: updatedStaff
        };
    }

}
export default new StaffsService()