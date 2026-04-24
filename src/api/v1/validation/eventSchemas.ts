import Joi from "joi";

/**
 * @openapi
 * components:
 *   schemas:
 *     Event:
 *       type: object
 *       required:
 *         - id
 *         - event
 *         - date
 *       properties:
 *         id:
 *           type: string
 *           example: "evt_123"
 *         event:
 *           type: string
 *           example: "Worship Night"
 *         description:
 *           type: string
 *           example: "Evening worship and prayer session"
 *         date:
 *           type: string
 *           example: "2026-05-01"
 *         location:
 *           type: string
 *           example: "Main Hall"
 */

export const eventSchemas = {
    // CREATE EVENT
    create: {
        body: Joi.object({
            event: Joi.string().min(3).required(),
            date: Joi.string().required(),
            description: Joi.string().optional(),
            location: Joi.string().optional(),
        }),
    },

    // GET EVENT BY ID
    getById: {
        params: Joi.object({
            id: Joi.string().required(),
        }),
    },

    // UPDATE EVENT
    update: {
        params: Joi.object({
            id: Joi.string().required(),
        }),
        body: Joi.object({
            event: Joi.string().min(3).optional(),
            date: Joi.string().optional(),
            description: Joi.string().optional(),
            location: Joi.string().optional(),
        }).min(1),
    },

    // DELETE EVENT
    delete: {
        params: Joi.object({
            id: Joi.string().required(),
        }),
    },
};