import { Request, Response, NextFunction } from "express";
import * as eventService from "../services/eventService";
import { HTTP_STATUS } from "../../../constants/httpConstants";

export const createEvent = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const newEvent = await eventService.createEvent(req.body);
        res.status(HTTP_STATUS.CREATED).json({
            message:"Event created",
            data: newEvent
        });
    } catch (error) {
        next(error);
    }
};

export const getEvents = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const events = await eventService.getEvents();
        res.status(HTTP_STATUS.OK).json({
            message: "Events retrieved",
            count: events.length,
            data: events
        });
    } catch (error) {
        next(error);
    }
};

export const getEvent = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { id } = req.params;
        const event = await eventService.getEvent(id as string);
        res.status(HTTP_STATUS.OK).json({
            message: "Event Retrieved",
            data: event
        });
    } catch (error) {
        next(error);
    }
};

export const updateEvent = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { id } = req.params;
        const updated = await eventService.updateEvent(id as string, req.body);
        res.status(HTTP_STATUS.OK).json({
            message: "Event updated",
            data: updated
        });
    } catch (error) {
        next(error);
    }
};

export const deleteEvent = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { id } = req.params;
        const deleted = await eventService.deleteEvent(id as string);
        res.status(HTTP_STATUS.OK).json({
            message: "Event deleted",
            data: deleted
        });
    } catch (error) {
        next(error);
    }
};