import Joi from "joi"

class Validations {
  registerSchema = Joi.object({
    branch: Joi.string().length(24).hex().required(),
    username: Joi.string().min(3).max(30).required(),
    password: Joi.string().min(6).max(128).required(),
    repeat_password: Joi.any().valid(Joi.ref('password')).required(),
    birth_date: Joi.date().less('now').iso().required(),
    gender: Joi.string().valid('Male', 'Female').required(),
    email: Joi.string().email().required(),
  })

  loginSchema = Joi.object({
    username: Joi.string().required(),
    password: Joi.string().required(),
  })

  branchSchema = Joi.object({
    name: Joi.string().min(3).max(30).required(),
    address: Joi.string().min(1).max(200).required(),
  })

  transportSchema = Joi.object({
    branch: Joi.string().length(24).hex().required(),
    model: Joi.string().min(3).max(40).required(),
    color: Joi.string().required(),
    price: Joi.number().min(0).required(),
  })

  adminSchema = Joi.object({
    username: Joi.string().min(3).max(30).required(),
    password: Joi.string().min(6).required(),
    role: Joi.string().valid("ADMIN", "SUPERADMIN"),
  })

  staffUpdateSchema = Joi.object({
    branch: Joi.string().length(24).hex(),
    username: Joi.string().min(3).max(30),
    birth_date: Joi.date().less('now').iso(),
    gender: Joi.string().valid('Male', 'Female'),
    email: Joi.string().email(),
  })

  permissionSchema = Joi.object({
    admin_id: Joi.string().length(24).hex().required(),
    permissions: Joi.array().items(
      Joi.object({
        model: Joi.string().valid("BRANCH", "TRANSPORT", "STAFF", "ADMIN").required(),
        actions: Joi.array().items(Joi.string().valid("create", "read", "update", "delete")).required()
      })
    ).min(1).required()
  })
}

export default new Validations()