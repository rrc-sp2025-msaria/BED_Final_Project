import express from "express";
import * as registrationController from "../controllers/registrationController";
import { validateRequest } from "../../../../middleware/validate";
import { registrationSchemas } from "../../../../validation/registrationSchemas";
import authenticate from "../../../../middleware/authenticate";
import isAuthorized from "../../../../middleware/authorize";

const registrationRouter = express.Router();

registrationRouter.post("/", authenticate,
    isAuthorized({ hasRole: ["admin", "leader", "member"] }),
    validateRequest(registrationSchemas.create), registrationController.register
);

registrationRouter.get("/", authenticate, isAuthorized({ hasRole: ["admin", "leader"] }),
    registrationController.getRegistrations
);

registrationRouter.delete("/:id", authenticate,
    isAuthorized({ hasRole: ["admin", "leader"], allowSameUser: true }),
    validateRequest(registrationSchemas.delete), registrationController.cancelRegistration
);

export default registrationRouter;