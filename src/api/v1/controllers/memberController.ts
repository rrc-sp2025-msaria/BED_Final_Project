import { Request, Response } from "express";
import * as service from "../services/memberService";
import { IdParam } from "../types/params";
import { HTTP_STATUS } from "../../../../constants/httpConstants";

export const createMember = async (req: Request, res: Response) => {
    try{
        const member = await service.createMember(req.body);
        res.status(HTTP_STATUS.CREATED).json(member);
    } catch (error: any) {
        console.error("Create member error:", error);
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            message: error.message || "Internal server error",
        });
    }
};

export const getMembers = async (req: Request, res: Response) => {
    try{
        res.json(await service.getMembers());
    } catch (error: any) {
        console.error("Get members error:", error);
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            message: error.message || "Internal server error",
        });
    }
};

export const getMember = async (req: Request<IdParam>, res: Response) => {
    try{
        res.json(await service.getMember(req.params.id));
    } catch (error: any) {
        console.error("Get member error:", error);
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            message: error.message || "Internal server error",
        });
    }
};

export const updateMember = async (req: Request<IdParam>, res: Response) => {
    try{
        res.json(await service.updateMember(req.params.id, req.body));
    } catch (error: any) {
        console.error("Update member error:", error);
        res.status(500).json({
            message: error.message || "Internal server error",
        });
    }
};

export const deleteMember = async (req: Request<IdParam>, res: Response) => {
    try{
        await service.deleteMember(req.params.id);
        res.status(204).send();
    } catch (error: any) {
        console.error("Delete member error:", error);
        res.status(500).json({
            message: error.message || "Internal server error",
        });
    }
};