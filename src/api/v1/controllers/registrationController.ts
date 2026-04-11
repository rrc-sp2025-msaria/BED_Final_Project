import { Request, Response } from "express";
import * as service from "../services/registrationService";
import { IdParam } from "../types/params";
import { HTTP_STATUS } from "../../../../constants/httpConstants";

export const register = async (req: Request, res: Response) => {
    try{
        const result = await service.register(req.body);
        res.status(HTTP_STATUS.CREATED).json(result);
    } catch (error: any) {
        console.error("Registration error:", error);
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            message: error.message || "Internal server error",
        });
    }
};

export const getRegistrations = async (req: Request, res: Response) => {
    try{
        res.json(await service.getRegistrations());
    } catch (error: any) {
        console.error("Get registrations error:", error);
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            message: error.message || "Internal server error",
        });
    }
};

export const cancelRegistration = async (req: Request<IdParam>, res: Response) => {
    try{
        await service.cancelRegistration(req.params.id);
        res.status(HTTP_STATUS.NO_CONTENT).send();
    } catch (error: any) {
        console.error("Registration cancellation error:", error);
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            message: error.message || "Internal server error",
        });
    }
};