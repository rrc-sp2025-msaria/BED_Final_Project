import express from "express";
import * as eventController from "../controllers/eventController";
import { eventSchemas } from "../../../../validation/eventSchemas";
import { validateRequest } from "../../../../middleware/validate";
import authenticate from "../../../../middleware/authenticate";
import isAuthorized from "../../../../middleware/authorize";

const eventRouter = express.Router();
eventRouter.post("/", authenticate, isAuthorized({ hasRole: ["admin", "leader"] }),
    validateRequest(eventSchemas.create), eventController.createEvent
);

eventRouter.get("/", authenticate, eventController.getEvents
);

eventRouter.get("/:id", authenticate,
    validateRequest(eventSchemas.getById), eventController.getEvent
);

eventRouter.put("/:id", authenticate, isAuthorized({ hasRole: ["admin", "leader"] }),
    validateRequest(eventSchemas.update), eventController.updateEvent
);

eventRouter.delete("/:id", authenticate, isAuthorized({ hasRole: ["admin"] }),
    validateRequest(eventSchemas.delete), eventController.deleteEvent
);

export default eventRouter;