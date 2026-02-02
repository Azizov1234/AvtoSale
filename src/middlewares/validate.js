import { BadRequestError, InternalServerError } from "../utils/errors.js"
import validations from "../validations/validations.js"

class Validation {
    register = (req, res, next) => {
        try {
            const { error } = validations.registerSchema.validate(req.body)
            if (error) {
                return next(new BadRequestError(400, error.details[0].message))
            }
            next();
        } catch (error) {
            next(new InternalServerError(500, error.message))
        }
    }

    login = (req, res, next) => {
        try {
            const { error } = validations.loginSchema.validate(req.body)
            if (error) {
                return next(new BadRequestError(400, error.details[0].message))
            }
            next();
        } catch (error) {
            next(new InternalServerError(500, error.message))
        }
    }

    branch = (req, res, next) => {
        try {
            const { error } = validations.branchSchema.validate(req.body)
            if (error) {
                return next(new BadRequestError(400, error.details[0].message))
            }
            next();
        } catch (error) {
            next(new InternalServerError(500, error.message))
        }
    }

    transport = (req, res, next) => {
        try {
            const { error } = validations.transportSchema.validate(req.body)
            if (error) {
                return next(new BadRequestError(400, error.details[0].message))
            }
            next();
        } catch (error) {
            next(new InternalServerError(500, error.message))
        }
    }

    admin = (req, res, next) => {
        try {
            const { error } = validations.adminSchema.validate(req.body)
            if (error) {
                return next(new BadRequestError(400, error.details[0].message))
            }
            next();
        } catch (error) {
            next(new InternalServerError(500, error.message))
        }
    }

    staffUpdate = (req, res, next) => {
        try {
            const { error } = validations.staffUpdateSchema.validate(req.body)
            if (error) {
                return next(new BadRequestError(400, error.details[0].message))
            }
            next();
        } catch (error) {
            next(new InternalServerError(500, error.message))
        }
    }

    permission = (req, res, next) => {
        try {
            const { error } = validations.permissionSchema.validate(req.body)
            if (error) {
                return next(new BadRequestError(400, error.details[0].message))
            }
            next();
        } catch (error) {
            next(new InternalServerError(500, error.message))
        }
    }
}

export default new Validation()
