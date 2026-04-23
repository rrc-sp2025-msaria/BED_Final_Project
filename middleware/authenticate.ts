import { Request, Response, NextFunction } from "express";
import { AuthenticationError } from "../src/api/v1/errors/errors";
import { auth } from "../config/firebaseConfig";

const authenticate = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer ")) {
        return next(
            new AuthenticationError(
                "Unauthorized: No token provided",
                "TOKEN_NOT_FOUND"
            )
        );
    }
    const token = header.split(" ")[1];
    try {
        const decoded = await auth.verifyIdToken(token);
        res.locals.uid = decoded.uid;
        res.locals.email = decoded.email;
        res.locals.role = decoded.role;
        next();
    } catch {
        return next(
            new AuthenticationError(
                "Unauthorized: Invalid token",
                "TOKEN_INVALID"
            )
        );
    }
};

export default authenticate;