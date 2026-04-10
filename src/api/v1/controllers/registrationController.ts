import { Request, Response } from "express";
import * as service from "../services/registrationService";
import { IdParam } from "../../../types/params";

export const register = async (req: Request, res: Response) => {
  const result = await service.register(req.body);
  res.status(201).json(result);
};

export const getRegistrations = async (_: Request, res: Response) => {
  res.json(await service.getRegistrations());
};

export const cancelRegistration = async (req: Request<IdParam>, res: Response) => {
  await service.cancelRegistration(req.params.id);
  res.status(204).send();
};