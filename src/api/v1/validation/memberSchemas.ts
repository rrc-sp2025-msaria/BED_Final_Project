import Joi from "joi";

export const memberSchemas = {
    create: {
        body: Joi.object({
            name: Joi.string().min(2).max(100).required(),
            email: Joi.string().email().required(),
            password: Joi.string().min(6).required(),
            role: Joi.string().valid("admin", "leader", "member").required(),
        }),
    },

    getById: {
        params: Joi.object({
            id: Joi.string().required(),
        }),
    },

    update: {
        params: Joi.object({
            id: Joi.string().required(),
        }),
        body: Joi.object({
            name: Joi.string().min(2).max(100),
            email: Joi.string().email(),
            role: Joi.string().valid("admin", "leader", "member"),
        }).min(1),
    },

    delete: {
        params: Joi.object({
            id: Joi.string().required(),
        }),
    },
};