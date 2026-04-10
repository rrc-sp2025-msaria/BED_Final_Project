import { Router } from "express";
import * as controller from "../controllers/memberController";

const router = Router();

router.post("/", controller.createMember);
router.get("/", controller.getMembers);
router.get("/:id", controller.getMemberById);
router.put("/:id", controller.updateMember);
router.delete("/:id", controller.deleteMember);

export default router;