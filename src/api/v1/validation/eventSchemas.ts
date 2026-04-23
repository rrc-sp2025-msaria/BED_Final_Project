import Joi from "joi";

export const eventSchemas = {
    create: {
        body: Joi.object({
            event: Joi.string().required(),
            date: Joi.string().required(),
            description: Joi.string().optional(),
            location: Joi.string().optional(),
        }),
    },

    update: {
        body: Joi.object({
            event: Joi.string().optional(),
            date: Joi.string().optional(),
            description: Joi.string().optional(),
            location: Joi.string().optional(),
        }),
    },

    params: {
        id: Joi.object({
            id: Joi.string().required(),
        }),
    },

    getById: {
        params: Joi.object({
            id: Joi.string().required(),
        }),
    },

    delete: {
        params: Joi.object({
            id: Joi.string().required(),
        }),
    },
};