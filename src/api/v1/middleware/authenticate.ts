import { Request, Response, NextFunction } from "express";
import { auth } from "../../../../config/firebaseConfig";

const authenticate = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const header = req.headers.authorization;

        if (!header || !header.startsWith("Bearer ")) {
            return res.status(401).json({ message: "No token provided" });
        }

        const token = header.split(" ")[1];

        // Test mode
        if (process.env.NODE_ENV === "test") {
            // Simulate decoded user
            (req as any).user = {
                uid: "test-user",
                email: "admin@church.com",
                role: "admin"
            };
            return next();
        }

        // Firebase verification
        const decoded = await auth.verifyIdToken(token);

        (req as any).user = decoded;

        next();
    } catch (error) {
        return res.status(401).json({ message: "Unauthorized" });
    }
};

export default authenticate;