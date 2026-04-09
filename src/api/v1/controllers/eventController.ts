import { Request, Response } from 'express';
import * as repo from '../repositories/eventRepository';

export const createEvent = async (req: Request, res: Response) => {
  const event = await repo.createEvent(req.body);
  res.status(201).json(event);
};

export const getEvents = async (_req: Request, res: Response) => {
  const events = await repo.getEvents();
  res.json(events);
};