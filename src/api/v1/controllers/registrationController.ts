import { Request, Response, NextFunction } from "express";
import * as service from "../../../../services/registrationService";
import { HTTP_STATUS } from "../../../constants/httpConstants";

export const register = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await service.register(req.body);
        res.status(HTTP_STATUS.CREATED).json({
            message: "Registration created",
            data: result,
        });
    } catch (err) {
        next(err);
    }
};

export const getRegistrations = async (_req: Request, res: Response, next: NextFunction) => {
    try {
        const data = await service.getRegistrations();
        res.status(HTTP_STATUS.OK).json({
            message: "Registrations retrieved",
            data,
        });
    } catch (err) {
        next(err);
    }
};

export const getRegistrationsByEvent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const data = await service.getRegistrationsByEvent(req.params.event as string);
        res.status(HTTP_STATUS.OK).json({
            message: "Registrations retrieved",
            data,
        });
    } catch (err) {
        next(err);
    }
};

export const cancelRegistration = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await service.cancelRegistration(req.params.id as string);
        res.status(HTTP_STATUS.OK).json({
            message: "Registration cancelled",
        });
    } catch (err) {
        next(err);
    }
};