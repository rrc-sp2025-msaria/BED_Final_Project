import Joi from "joi";

export const eventSchemas = {
    create: {
        body: Joi.object({
            event: Joi.string().min(3).max(100).required(),
            description: Joi.string().min(5).required(),
            date: Joi.string().isoDate().required(),
            location: Joi.string().min(3).required(),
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
            event: Joi.string().min(3).max(100),
            description: Joi.string().min(5),
            date: Joi.string().isoDate(),
            location: Joi.string().min(3),
        }).min(1), // at least one field required
    },

    delete: {
        params: Joi.object({
            id: Joi.string().required(),
        }),
    },
};