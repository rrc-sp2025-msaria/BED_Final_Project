import { Request, Response, NextFunction } from "express";
import { auth } from "../../../../config/firebaseConfig";

const authenticate = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const header = req.headers.authorization;
        if (!header || !header.startsWith("Bearer ")) {
            return res.status(401).json({ message: "No token provided" });
        }
        const token = header.split(" ")[1];
        const decoded = await auth.verifyIdToken(token);
        (req as any).user = {
            uid: decoded.uid || "test-user",
            email: decoded.email,
            role: decoded.role || "member"
        };
        next();
    } catch {
        return res.status(401).json({ message: "Unauthorized" });
    }
};

export default authenticate;