import express from "express";
import { setCustomClaims } from "../controllers/adminController";
import authenticate from "../../../../middleware/authenticate";
import isAuthorized from "../../../../middleware/authorize";

const adminRouter: express.Router = express.Router();

adminRouter.post(
    "/setCustomClaims",
    authenticate,
    isAuthorized({ hasRole: ["admin"] }),
    setCustomClaims
);

export default adminRouter;