import { Request, Response, NextFunction } from "express";
import * as registrationService from "../../../../services/registrationService";
import { HTTP_STATUS } from "../../../constants/httpConstants";

const getId = (req: Request): string => {
    const { id } = req.params;
    if (typeof id !== "string") { throw new Error("Invalid id") };
    return id;
};

export const register = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const registration = await registrationService.register(req.body);
        res.status(HTTP_STATUS.CREATED).json({
            message: "Registration created",
            data: registration,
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
            data: registrations,
        });
    } catch (error) {
        next(error);
    }
};

// Get event by id
export const getRegistrationsByEventId = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const eventId = getId(req);
        const result =
            await registrationService.getRegistrationsByEventId(eventId);
        res.status(HTTP_STATUS.OK).json({
            message: `Registrations retrieved for event ${eventId}`,
            count: result.count,
            data: result.data,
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
        const id = getId(req);
        await registrationService.cancelRegistration(id);
        res.status(HTTP_STATUS.OK).json({
            message: "Registration cancelled",
        });
    } catch (error) {
        next(error);
    }
};