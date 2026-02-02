import authService from "../services/auth.service.js"

class AuthController{
    async register(req,res,next){
        try {
            const data= await authService.register(req)
            if(data){
                res.status(data.status).json(data)
            }

        } catch (error) {
            next(error)
        }
    }
    async login(req,res,next){
        try {
            const data= await authService.login(req)
            if(data){
                res.status(data.status).json(data)
            }
        } catch (error) {
            next(error)
        }
    }
    async loginAdmins(req,res,next){
        try {
            const data = await authService.loginAdmins(req)
            if(data){
                res.status(data.status).json(data)

            }
        }catch (error){
            next(error)
        }
    }
}
export default new AuthController()