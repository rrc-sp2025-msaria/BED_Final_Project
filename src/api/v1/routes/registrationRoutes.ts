import express from "express";
import * as registrationController from "../controllers/registrationController";
import { validateRequest } from "../middleware/validate";
import { registrationSchemas } from "../validation/registrationSchemas";
import authenticate from "../middleware/authenticate";
import isAuthorized from "../middleware/authorize";

const registrationRouter = express.Router();

/**
 * @openapi
 * /registrations:
 *   post:
 *     summary: Register a member for an event
 *     tags: [Registrations]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - event
 *             properties:
 *               name:
 *                 type: string
 *                 example: "John Doe"
 *               event:
 *                 type: string
 *                 example: "Worship night"
 *     responses:
 *       '201':
 *         description: Registration successful
 */
registrationRouter.post("/", authenticate,
    isAuthorized({ hasRole: ["admin", "leader", "member"] }),
    validateRequest(registrationSchemas.create), registrationController.register
);

/**
 * @openapi
 * /registrations/event/{event}:
 *   get:
 *     summary: Get registrations by event ID
 *     tags: [Registrations]
 *     parameters:
 *       - in: path
 *         name: event
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Registrations retrieved
 */
registrationRouter.get("/event/:event", authenticate,
    isAuthorized({ hasRole: ["admin", "leader"] }),
    registrationController.getRegistrationsByEvent
);

/**
 * @openapi
 * /registrations:
 *   get:
 *     summary: Get all registrations
 *     tags: [Registrations]
 */
registrationRouter.get("/", authenticate, isAuthorized({ hasRole: ["admin", "leader"] }),
    registrationController.getRegistrations
);

/**
 * @openapi
 * /registrations/{id}:
 *   delete:
 *     summary: Cancel a registration
 *     tags: [Registrations]
 */
registrationRouter.delete("/:id", authenticate,
    isAuthorized({ hasRole: ["admin", "leader"], allowSameUser: true }),
    validateRequest(registrationSchemas.delete), registrationController.cancelRegistration
);

export default registrationRouter;