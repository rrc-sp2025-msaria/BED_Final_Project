import { Request, Response } from "express";
import { auth } from "../../../../config/firebaseConfig";

export const setCustomClaims = async (req: Request, res: Response) => {
    try {
        const { uid, role } = req.body;
        if (!uid || !role) {
            return res.status(400).json({
                message: "uid and role are required",
            });
        }
        await auth.setCustomUserClaims(uid, { role });
        res.json({
            message: `Role '${role}' set for user ${uid}`,
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to set custom claims",
        });
    }
};