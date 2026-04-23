import express from "express";
import * as registrationController from "../controllers/registrationController";
import { validateRequest } from "../../../../middleware/validate";
import { registrationSchemas } from "../validation/registrationSchemas";
import authenticate from "../../../../middleware/authenticate";
import isAuthorized from "../../../../middleware/authorize";

const registrationRouter = express.Router();

/**
 * @openapi
 * /registrations:
 *   post:
 *     summary: Register a member for an event
 *     tags: [Registrations]
 */
registrationRouter.post("/", authenticate,
    isAuthorized({ hasRole: ["admin", "leader", "member"] }),
    validateRequest(registrationSchemas.create),
    registrationController.register
);

/**
 * @openapi
 * /registrations/event/{event}:
 *   get:
 *     summary: Get registrations by event name
 *     tags: [Registrations]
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
registrationRouter.delete("/:id", authenticate, isAuthorized({
    hasRole: ["admin", "leader"],
    allowSameUser: true
    }), validateRequest(registrationSchemas.delete),
    registrationController.cancelRegistration
);

export default registrationRouter;