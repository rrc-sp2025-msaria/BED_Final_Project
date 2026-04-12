import { Request, Response, NextFunction } from "express";
import * as registrationService from "../services/registrationService";
import { HTTP_STATUS } from "../../../constants/httpConstants";

export const register = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const registration = await registrationService.register(req.body);
        res.status(HTTP_STATUS.CREATED).json({
            message: "Registration created",
            data: registration
        });
    } catch (error) {
        next(error);
    }
};

export const getRegistrationsByEvent = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { event } = req.params;
        const registrations =
            await registrationService.getRegistrationsByEvent(
                event as string
            );
        res.status(HTTP_STATUS.OK).json({
            message: `Registrations retrieved for ${event}`,
            count: registrations.length,
            data: registrations,
        });
    } catch (error) {
        next(error);
    }
};

export const getRegistrations = async (
    _req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const registrations = await registrationService.getRegistrations();
        res.status(HTTP_STATUS.OK).json({
            message: "Registrations retrieved",
            count: registrations.length,
            data: registrations
        });
    } catch (error) {
        next(error);
    }
};

export const cancelRegistration = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { id } = req.params;
        const deleted = await registrationService.cancelRegistration(id as string);
        res.status(HTTP_STATUS.OK).json({
            message: "Registration cancelled",
            data: deleted
        });
    } catch (error) {
        next(error);
    }
};