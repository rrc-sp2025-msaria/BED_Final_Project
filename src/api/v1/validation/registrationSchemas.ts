import Joi from "joi";

export const registrationSchemas = {
    create: {
        body: Joi.object({
            memberId: Joi.string().required(),
            eventId: Joi.string().required(),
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