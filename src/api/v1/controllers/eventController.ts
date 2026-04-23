import { Request, Response, NextFunction } from "express";
import * as service from "../../../../services/eventService";
import { HTTP_STATUS } from "../../../constants/httpConstants";

export const createEvent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await service.createEvent(req.body);
        res.status(HTTP_STATUS.CREATED).json({
            message: "Event created",
            data: result,
        });
    } catch (err) {
        next(err);
    }
};

export const getEvents = async (_req: Request, res: Response, next: NextFunction) => {
    try {
        const data = await service.getEvents();
        res.status(HTTP_STATUS.OK).json({
            message: "Events retrieved",
            data,
        });
    } catch (err) {
        next(err);
    }
};

export const getEvent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const data = await service.getEvent(req.params.id as string);
        res.status(HTTP_STATUS.OK).json({
            message: "Event retrieved",
            data,
        });
    } catch (err) {
        next(err);
    }
};

export const updateEvent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const data = await service.updateEvent(req.params.id as string, req.body);
        res.status(HTTP_STATUS.OK).json({
            message: "Event updated",
            data,
        });
    } catch (err) {
        next(err);
    }
};

export const deleteEvent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await service.deleteEvent(req.params.id as string);
        res.status(HTTP_STATUS.OK).json({
            message: "Event deleted",
        });
    } catch (err) {
        next(err);
    }
};