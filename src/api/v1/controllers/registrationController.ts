import { Request, Response } from "express";
import * as service from "../services/registrationService";
import { IdParam } from "../../../../types/params";

export const register = async (req: Request, res: Response) => {
    try{
        const result = await service.register(req.body);
        res.status(201).json(result);
    } catch (error: any) {
        console.error("Registration error:", error);
        res.status(500).json({
            message: error.message || "Internal server error",
        });
    }
};

export const getRegistrations = async (_: Request, res: Response) => {
    try{
        res.json(await service.getRegistrations());
    } catch (error: any) {
        console.error("Get registrations error:", error);
        res.status(500).json({
            message: error.message || "Internal server error",
        });
    }
};

export const cancelRegistration = async (req: Request<IdParam>, res: Response) => {
    try{
        await service.cancelRegistration(req.params.id);
        res.status(204).send();
    } catch (error: any) {
        console.error("Registration cancellation error:", error);
        res.status(500).json({
            message: error.message || "Internal server error",
        });
    }
};