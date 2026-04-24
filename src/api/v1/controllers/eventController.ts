import { Request, Response, NextFunction } from "express";
import * as eventService from "../../../../services/eventService";
import { HTTP_STATUS } from "../../../constants/httpConstants";

// helper to fix string | string[] issue
const getId = (req: Request): string => {
    const { id } = req.params;
    if (typeof id !== "string") {throw new Error("Invalid event id")};
    return id;
};

export const createEvent = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const event = await eventService.createEvent(req.body);
        res.status(HTTP_STATUS.CREATED).json({
            message: "Event created",
            data: event,
        });
    } catch (error) {
        next(error);
    }
};

export const getEvents = async (
    _req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const events = await eventService.getEvents();
        res.status(HTTP_STATUS.OK).json({
            message: "Events retrieved",
            count: events.length,
            data: events,
        });
    } catch (error) {
        next(error);
    }
};

export const getEvent = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const id = getId(req);
        const event = await eventService.getEvent(id);
        res.status(HTTP_STATUS.OK).json({
            message: "Event retrieved",
            data: event,
        });
    } catch (error) {
        next(error);
    }
};

export const updateEvent = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const id = getId(req);
        const updated = await eventService.updateEvent(id, req.body);
        res.status(HTTP_STATUS.OK).json({
            message: "Event updated",
            data: updated,
        });
    } catch (error) {
        next(error);
    }
};

export const deleteEvent = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const id = getId(req);
        await eventService.deleteEvent(id);
        res.status(HTTP_STATUS.OK).json({
            message: "Event deleted",
        });
    } catch (error) {
        next(error);
    }
};