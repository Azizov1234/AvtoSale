import { permissionsModel } from "../models/permisions.model.js"
import { UnauthorizedError } from "../utils/errors.js"

export const roleGuard = (model, action, allowedRoles = []) => {
  return async (req, res, next) => {
    const user = req.user
    if (user.role === "SUPERADMIN") return next()
    if (!user) throw new UnauthorizedError(401, "User information is not found ❌")

    if (!allowedRoles.includes(user.role)) throw new UnauthorizedError(403, "Sizga xali ruhsat yo'q")



    const permissions = await permissionsModel.findOne({ admin_id: user.id });
    if (!permissions) throw new UnauthorizedError(403, "Permission topilmadi ❌");

    const allow = permissions.permissions.find(
      p => p.model === model && p.actions.includes(action)
    );

    if (!allow)
      throw new UnauthorizedError(
        403,
        `Sizda ${model} uchun ${action} ruxsati yo‘q ❌`
      );
    next()
  }
}