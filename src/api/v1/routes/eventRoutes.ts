import { Router } from "express";
import * as controller from "../controllers/eventController";

const router = Router();

router.post("/", controller.createEvent);
router.get("/", controller.getEvents);
router.get("/:id", controller.getEvent);
router.put("/:id", controller.updateEvent);
router.delete("/:id", controller.deleteEvent);

export default router;