import { Request, Response, NextFunction } from "express";

export type MiddlewareFunction = (
    req: Request,
    res: Response,
    next: NextFunction
) => void;

export type CreateMemberInput = {
    name: string;
    email: string;
    password: string;
    role: string;
}