
import { adminsModel } from "../models/admins.model.js";
import { NotFoundError, UnauthorizedError } from "../utils/errors.js";
import { verifyJWT } from "../utils/jwt.js";

export default async (req, res, next) => {
  try {
    const { authorization } = req.headers;
    if (!authorization) throw new UnauthorizedError(401, "Authorization header missing ❌");

    const token = authorization.split(" ")[1];
    console.log(token);
    
    if (!token) throw new UnauthorizedError(401, "Token is missing");

    const decodeToken = verifyJWT(token, process.env.JWT_SECRET_KEY);
    console.log(decodeToken);
    
    let user = null;

    if (decodeToken.role === "STAFF") {
      user = await staffsModel.findById(decodeToken.id);
      if (!user) throw new NotFoundError(404, "Staff not found");
    } else if (decodeToken.role === "ADMIN" || decodeToken.role === "SUPERADMIN") {
      user = await adminsModel.findById(decodeToken.id);
      if (!user) throw new NotFoundError(404, "Admin not found");
    } else{
      throw new UnauthorizedError(401, "Invalid role in token");
    }
  

    req.user =decodeToken 
    next();

  } catch (error) {
    if (error.name === "TokenExpiredError") {
      error.status = 401;
      error.message = "Token expired";
    }
    next(error);
  }
};
