import { Request, Response } from 'express';
import * as memberRepo from '../repositories/memberRepository';

export const createMember = async (req: Request, res: Response) => {
  try {
    const member = await memberRepo.createMember(req.body);
    res.status(201).json(member);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create member' });
  }
};

export const getMembers = async (_req: Request, res: Response) => {
  const members = await memberRepo.getMembers();
  res.json(members);
};
