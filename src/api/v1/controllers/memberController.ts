import { Request, Response, NextFunction } from "express";
import * as memberService from "../../../../services/memberService";
import { HTTP_STATUS } from "../../../constants/httpConstants";

const getId = (req: Request) => {
    return typeof req.params.id === "string" ? req.params.id : "";
};

export const createMember = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const member = await memberService.createMember(req.body);
        res.status(HTTP_STATUS.CREATED).json({
            message: "Member created",
            data: member
        });
    } catch (error) {
        next(error);
    }
};

export const getMembers = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const members = await memberService.getMembers();
        res.status(HTTP_STATUS.OK).json({
            message: "Members retrieved",
            data: members
        });
    } catch (error) {
        next(error);
    }
};

export const getMember = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const id = getId(req);
        if (!id) {
            return res.status(400).json({ message: "Invalid member id" });
        }
        const member = await memberService.getMember(id);
        res.status(HTTP_STATUS.OK).json({
            message: "Member retrieved",
            data: member
        });
    } catch (error) {
        next(error);
    }
};

export const updateMember = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const id = getId(req);
        if (!id) {
            return res.status(400).json({ message: "Invalid member id" });
        }
        const updated = await memberService.updateMember(id, req.body);
        res.status(HTTP_STATUS.OK).json({
            message: "Member updated",
            data: updated
        });
    } catch (error) {
        next(error);
    }
};

export const deleteMember = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const id = getId(req);
        if (!id) {
            return res.status(400).json({ message: "Invalid member id" });
        }
        await memberService.deleteMember(id);
        res.status(HTTP_STATUS.OK).json({
            message: "Member deleted"
        });
    } catch (error) {
        next(error);
    }
};