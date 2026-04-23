import Joi from "joi";

export const registrationSchemas = {
    create: {
        body: Joi.object({
            name: Joi.string().required(),
            email: Joi.string().email().required(),
            event: Joi.string().required(),
        }),
    },

    getByEvent: {
        params: Joi.object({
            event: Joi.string().required(),
        }),
    },

    delete: {
        params: Joi.object({
            id: Joi.string().required(),
        }),
    },
};