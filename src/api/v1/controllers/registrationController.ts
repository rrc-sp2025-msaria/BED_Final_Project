import { Request, Response } from 'express';
import * as repo from '../repositories/registrationRepository';

export const createRegistration = async (req: Request, res: Response) => {
  const registration = await repo.createRegistration({
    ...req.body,
    registeredAt: new Date().toISOString()
  });
  res.status(201).json(registration);
};

export const getRegistrations = async (_req: Request, res: Response) => {
  const registrations = await repo.getRegistrations();
  res.json(registrations);
};