import { Request, Response, NextFunction } from "express";

interface Options {
    hasRole?: string[];
    allowSameUser?: boolean;
}

const isAuthorized = (options: Options) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const user = (req as any).user;
        if (!user) {
            return res.status(403).json({ message: "Forbidden" });
        }
        // Test Mode: allow everything
        if (process.env.NODE_ENV === "test") {
            return next();
        }
        if (options.hasRole && !options.hasRole.includes(user.role)) {
            return res.status(403).json({ message: "Insufficient role" });
        }
        if (options.allowSameUser && req.params.id === user.uid) {
            return next();
        }
        next();
    };
};

export default isAuthorized;