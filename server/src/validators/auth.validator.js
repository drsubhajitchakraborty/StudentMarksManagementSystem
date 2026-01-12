import Joi from "joi";

export const registerValidator = Joi.object({
    name: Joi.string().min(3).max(50).required(),

    email: Joi.string()
        .email()
        .lowercase()
        .required(),

    password: Joi.string()
        .min(6)
        .max(20)
        .required(),

    rollNumber: Joi.string().required(),
    department: Joi.string().required(),
    semester: Joi.number().integer().min(1).max(8).required(),
    contactNumber: Joi.string().length(10).required(),
    address: Joi.string().required(),
});

export const loginValidator = Joi.object({
    email: Joi.string()
        .email()
        .lowercase()
        .required(),

    password: Joi.string().required(),
});
