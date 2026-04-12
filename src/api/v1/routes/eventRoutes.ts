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
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - event
 *               - description
 *               - date
 *               - location
 *             properties:
 *               event:
 *                 type: string
 *                 example: "Sunday Service"
 *               description:
 *                 type: string
 *                 example: "Weekly worship service"
 *               date:
 *                 type: string
 *                 example: "2026-01-01"
 *               location:
 *                 type: string
 *                 example: "Main Hall"
 *     responses:
 *       '201':
 *         description: Event created successfully
 *       '400':
 *         description: Invalid input
 */
eventRouter.post("/", authenticate, isAuthorized({ hasRole: ["admin", "leader"] }),
    validateRequest(eventSchemas.create), eventController.createEvent
);

/**
 * @openapi
 * /events:
 *   get:
 *     summary: Get all events
 *     tags: [Events]
 *     responses:
 *       '200':
 *         description: List of events
 */
eventRouter.get("/", authenticate, eventController.getEvents
);

/**
 * @openapi
 * /events/{id}:
 *   get:
 *     summary: Get event by ID
 *     tags: [Events]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Event found
 *       '404':
 *         description: Event not found
 */
eventRouter.get("/:id", authenticate,
    validateRequest(eventSchemas.getById), eventController.getEvent
);

/**
 * @openapi
 * /events/{id}:
 *   put:
 *     summary: Update an event
 *     tags: [Events]
 */
eventRouter.put("/:id", authenticate, isAuthorized({ hasRole: ["admin", "leader"] }),
    validateRequest(eventSchemas.update), eventController.updateEvent
);

/**
 * @openapi
 * /events/{id}:
 *   delete:
 *     summary: Delete an event
 *     tags: [Events]
 */
eventRouter.delete("/:id", authenticate, isAuthorized({ hasRole: ["admin"] }),
    validateRequest(eventSchemas.delete), eventController.deleteEvent
);

export default eventRouter;