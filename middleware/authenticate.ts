import { Request, Response, NextFunction } from "express";
import { AuthenticationError } from "../errors/errors";

const tokens: Record<string, { uid: string; email: string; role: string }> = {
    "admin-token-abc123": {
        uid: "admin-uid-003",
        email: "admin@church.com",
        role: "admin",
    },
    "leader-token-def456": {
        uid: "leader-uid-001",
        email: "leader@church.com",
        role: "leader",
    },
    "member-token-ghi789": {
        uid: "member-uid-002",
        email: "member@church.com",
        role: "member",
    },
};

const authenticate = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const authHeader = req.headers.authorization;
        const token = authHeader?.startsWith("Bearer ")
            ? authHeader.split(" ")[1]
            : undefined;
        if (!token) {
            throw new AuthenticationError(
                "Unauthorized: No token provided",
                "TOKEN_NOT_FOUND"
            );
        }
        const user = tokens[token];
        if (!user) {
            throw new AuthenticationError(
                "Unauthorized: Invalid token",
                "TOKEN_INVALID"
            );
        }
        // Store user info for downstream middleware
        res.locals.uid = user.uid;
        res.locals.role = user.role;
        res.locals.email = user.email;
        next();
    } catch (error) {
        next(error);
    }
};

export default authenticate;