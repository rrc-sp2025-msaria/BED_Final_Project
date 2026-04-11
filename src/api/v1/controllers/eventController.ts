import { Request, Response } from "express";
import * as service from "../services/eventService";
import { IdParam } from "../types/params";
import { HTTP_STATUS } from "../../../../constants/httpConstants";

export const createEvent = async (req: Request, res: Response) => {
    try{
        const event = await service.createEvent(req.body);
        res.status(HTTP_STATUS.CREATED).json(event);
    } catch (error: any) {
        console.error("Create event error:", error);
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            message: error.message || "Internal server error",
        });
    }
};

export const getEvents = async (_: Request, res: Response) => {
    try{
        const events = await service.getEvents();
        res.json(events);
    } catch (error: any) {
        console.error("Get events error:", error);
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            message: error.message || "Internal server error",
        });
    }
};

export const getEvent = async (req: Request<IdParam>, res: Response) => {
    try{
        const event = await service.getEvent(req.params.id);
        res.json(event);
    } catch (error: any) {
        console.error("Get event error:", error);
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            message: error.message || "Internal server error",
        });
    }
};

export const updateEvent = async (req: Request<IdParam>, res: Response) => {
    try{
        const event = await service.updateEvent(req.params.id, req.body);
        res.json(event);
    } catch (error: any) {
        console.error("Update event error:", error);
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            message: error.message || "Internal server error",
        });
    }
};

export const deleteEvent = async (req: Request<IdParam>, res: Response) => {
    try{
        await service.deleteEvent(req.params.id);
        res.status(204).send();
    } catch (error: any) {
        console.error("Delete event error:", error);
        res.status(500).json({
            message: error.message || "Internal server error",
        });
    }
};