import transportsService from "../services/transports.service.js"

class TransportsController{
    async addTransport(req,res,next) {
        try {
            const data= await transportsService.addTransport(req)
            if(data){
                res.status(data.status).json(data)
            }
        } catch (error) {
            next(error)
        }
    }
    async getAllTransports(req,res,next){
        try {
            const data= await transportsService.getAllTransports()
            if( data){
                res.status(data.status).json(data)
            }
        } catch (error) {
            next(error)
        }
    }
    async getOneTransport(req,res,next){
        try {
            const data= await transportsService.getOneTransport(req)
            if(data){
                res.status(data.status).json(data)
            }

        } catch (error) {
            next(error)
        }
    }
    async changeTransport(req,res,next){
        try {
            const data= await transportsService.changeTransport(req)
            if(data){
                res.status(data.status).json(data)
            }
        } catch (error) {
            next(error)
        }
    }
    async deleteTransport(req,res,next) {
        try {
            const data=await transportsService.deleteTransport(req)
            if(data){
                res.status(data.status).json(data)
            }
        } catch (error) {
            next(error)
        }
  }
}
export default new  TransportsController()