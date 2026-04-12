import { Request, Response } from "express";

export const signIn = async (req: Request, res: Response) => {
    const { email } = req.body;
    if(email === "admin@church.com") {
        return res.json({
            idToken: "admin-token-ghi789",
            email: email,
            localId: "admin-uid-003",
            expiresIn: "3600",
            refreshToken: "mock-refresh-token"
        });
    }
    if(email === "leader@church.com") {
        return res.json({
            idToken: "leader-token-abc123",
            email: email,
            localId: "leader-uid-001",
            expiresIn: "3600",
            refreshToken: "mock-refresh-token"
        });
    }
    if(email === "member@church.com") {
        return res.json({
            idToken: "member-token-def456",
            email: email,
            localId: "member-uid-002",
            expiresIn: "3600",
            refreshToken: "mock-refresh-token"
        });
    }
    return res.status(401).json({
        success: false,
        error: {
            message: "Invalid credentials",
            code: "INVALID_CREDENTIALS"
        },
        timestamp: new Date().toISOString()
    });
};