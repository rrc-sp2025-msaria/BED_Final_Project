import Joi from "joi";

export const registrationSchemas = {
    create: {
        body: Joi.object({
            name: Joi.string().required(),
            email: Joi.string().email().required(),
            eventId: Joi.string().required(),
        }),
    },

    getByEventId: {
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