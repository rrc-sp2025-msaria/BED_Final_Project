import { Request, Response } from "express";
import * as service from "../services/memberService";
import { IdParam } from "../../../types/params";

export const createMember = async (req: Request, res: Response) => {
  const member = await service.createMember(req.body);
  res.status(201).json(member);
};

export const getMembers = async (_: Request, res: Response) => {
  res.json(await service.getMembers());
};

export const getMember = async (req: Request<IdParam>, res: Response) => {
  res.json(await service.getMember(req.params.id));
};

export const updateMember = async (req: Request<IdParam>, res: Response) => {
  res.json(await service.updateMember(req.params.id, req.body));
};

export const deleteMember = async (req: Request<IdParam>, res: Response) => {
  await service.deleteMember(req.params.id);
  res.status(204).send();
};