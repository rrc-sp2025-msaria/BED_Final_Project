import Joi from "joi";

/**
 * @openapi
 * components:
 *   schemas:
 *     Registration:
 *       type: object
 *       required:
 *         - id
 *         - name
 *         - email
 *         - eventId
 *       properties:
 *         id:
 *           type: string
 *           example: "abc_123"
 *         name:
 *           type: string
 *           example: "Mark Saria"
 *         email:
 *           type: string
 *           example: "mark@email.com"
 *         eventId:
 *           type: string
 *           example: "evt_456"
 *         registeredAt:
 *           type: string
 *           example: "2026-04-24T10:00:00.000Z"
 */

export const registrationSchemas = {
    // CREATE REGISTRATION
    create: {
        body: Joi.object({
            name: Joi.string().required(),
            email: Joi.string().email().required(),
            eventId: Joi.string().required(),
        }),
    },

    // GET REGISTRATIONS BY EVENT ID
    getByEventId: {
        params: Joi.object({
            id: Joi.string().required(),
        }),
    },

    // DELETE REGISTRATION
    delete: {
        params: Joi.object({
            id: Joi.string().required(),
        }),
    },
};