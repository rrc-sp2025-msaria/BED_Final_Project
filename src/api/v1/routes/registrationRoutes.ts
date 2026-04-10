import { Router } from "express";
import * as controller from "../controllers/registrationController";

const router = Router();

router.post("/", controller.register);
router.get("/", controller.getRegistrations);
router.delete("/:id", controller.cancelRegistration);

export default router;