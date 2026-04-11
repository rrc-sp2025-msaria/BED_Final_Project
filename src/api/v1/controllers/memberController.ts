import { Request, Response, NextFunction } from "express";
import * as memberService from "../services/memberService";
import { HTTP_STATUS } from "../../../../constants/httpConstants";
import { successResponse } from "../../../../models/responseModel";

export const createMember = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const newMember = await memberService.createMember(req.body);

        res.status(HTTP_STATUS.CREATED).json({
            message: "Member created",
            data: newMember
        });
    } catch (error) {
        next(error);
    }
};

export const getMembers = async (
    _req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const members = await memberService.getMembers();

        res.status(HTTP_STATUS.OK).json({
            message: "Members retrieved",
            count: members.length,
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
): Promise<void> => {
    try {
        const { id } = req.params;

        const member = await memberService.getMember(id as string);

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
): Promise<void> => {
    try {
        const { id } = req.params;

        const updated = await memberService.updateMember(id as string, req.body);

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
): Promise<void> => {
    try {
        const { id } = req.params;

        await memberService.deleteMember(id as string);

        res.status(HTTP_STATUS.OK).json(
            successResponse({}, "Member deleted")
        );
    } catch (error) {
        next(error);
    }
};