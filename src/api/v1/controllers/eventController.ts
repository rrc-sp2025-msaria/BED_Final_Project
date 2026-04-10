import { Request, Response } from "express";
import * as service from "../services/eventService";
import { IdParam } from "../../../types/params";

export const createEvent = async (req: Request, res: Response) => {
  const event = await service.createEvent(req.body);
  res.status(201).json(event);
};

export const getEvents = async (_: Request, res: Response) => {
  const events = await service.getEvents();
  res.json(events);
};

export const getEvent = async (req: Request<IdParam>, res: Response) => {
  const event = await service.getEvent(req.params.id);
  res.json(event);
};

export const updateEvent = async (req: Request<IdParam>, res: Response) => {
  const event = await service.updateEvent(req.params.id, req.body);
  res.json(event);
};

export const deleteEvent = async (req: Request<IdParam>, res: Response) => {
  await service.deleteEvent(req.params.id);
  res.status(204).send();
};