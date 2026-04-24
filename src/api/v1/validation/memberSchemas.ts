import Joi from "joi";

/**
 * @openapi
 * components:
 *   schemas:
 *     Member:
 *       type: object
 *       required:
 *         - id
 *         - name
 *         - email
 *         - role
 *         - uid
 *       properties:
 *         id:
 *           type: string
 *           example: "mem_123"
 *         name:
 *           type: string
 *           example: "John Doe"
 *         email:
 *           type: string
 *           example: "john@email.com"
 *         role:
 *           type: string
 *           enum: [admin, leader, member]
 *           example: "member"
 *         uid:
 *           type: string
 *           example: "firebase_uid_123"
 */

export const memberSchemas = {
    // CREATE MEMBER
    create: {
        body: Joi.object({
            name: Joi.string().min(2).max(100).required(),
            email: Joi.string().email().required(),
            password: Joi.string().min(6).required(),
            role: Joi.string()
                .valid("admin", "leader", "member")
                .required(),
        }),
    },

    // GET MEMBER
    getById: {
        params: Joi.object({
            id: Joi.string().required(),
        }),
    },

    // UPDATE MEMBER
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

    // DELETE MEMBER
    delete: {
        params: Joi.object({
            id: Joi.string().required(),
        }),
    },
};