import express from "express";
import * as eventController from "../controllers/eventController";
import { eventSchemas } from "../validation/eventSchemas";
import { validateRequest } from "../middleware/validate";
import authenticate from "../middleware/authenticate";
import isAuthorized from "../middleware/authorize";

const eventRouter = express.Router();

/**
 * @openapi
 * /events:
 *   post:
 *     summary: Create a new event
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 */
eventRouter.post("/", authenticate,
    isAuthorized({ hasRole: ["admin", "leader"] }),
    validateRequest(eventSchemas.create), eventController.createEvent
);

/**
 * @openapi
 * /events:
 *   get:
 *     summary: Get all events
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 */
eventRouter.get("/", authenticate, isAuthorized({ hasRole: ["admin", "leader", "member"] }),
    eventController.getEvents);

/**
 * @openapi
 * /events/{id}:
 *   get:
 *     summary: Get event by ID
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 */
eventRouter.get("/:id", authenticate, isAuthorized({ hasRole: ["admin", "leader", "member"]}),
    validateRequest(eventSchemas.getById), eventController.getEvent
);

/**
 * @openapi
 * /events/{id}:
 *   put:
 *     summary: Update an event
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 */
eventRouter.put("/:id", authenticate,
    isAuthorized({ hasRole: ["admin", "leader"] }),
    validateRequest(eventSchemas.update), eventController.updateEvent
);

/**
 * @openapi
 * /events/{id}:
 *   delete:
 *     summary: Delete an event
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 */
eventRouter.delete("/:id", authenticate, isAuthorized({ hasRole: ["admin"] }),
    validateRequest(eventSchemas.delete), eventController.deleteEvent
);

export default eventRouter;