import express from "express";
import * as memberController from "../controllers/memberController";
import { validateRequest } from "../../../../middleware/validate";
import { memberSchemas } from "../../../../validation/memberSchemas";
import authenticate from "../../../../middleware/authenticate";
import isAuthorized from "../../../../middleware/authorize";

const memberRouter = express.Router();

memberRouter.post("/", authenticate, isAuthorized({ hasRole: ["admin"] }),
    validateRequest(memberSchemas.create), memberController.createMember
);

memberRouter.get("/", authenticate, memberController.getMembers);

memberRouter.get("/:id", authenticate, validateRequest(memberSchemas.getById),
    memberController.getMember
);

memberRouter.put("/:id", authenticate,
    isAuthorized({ hasRole: ["admin"], allowSameUser: true }),
    validateRequest(memberSchemas.update), memberController.updateMember
);

memberRouter.delete("/:id", authenticate, isAuthorized({ hasRole: ["admin"] }),
    validateRequest(memberSchemas.delete), memberController.deleteMember
);

export default memberRouter;