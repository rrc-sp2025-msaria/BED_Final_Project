import { Request, Response, NextFunction } from "express";

interface Options {
    hasRole?: string[];
    allowSameUser?: boolean;
}

const isAuthorized = (options: Options = {}) => {
    const { hasRole = [], allowSameUser = false } = options;
    return (req: Request, res: Response, next: NextFunction): void => {
        const user = (req as any).user;
        if (!user) {
            res.status(401).json({ message: "Unauthorized" });
            return;
        }
        const userRole = user.role;
        const userId = user.uid;
        if (allowSameUser && req.params.id === userId) {
            next();
            return;
        }
        if (hasRole.length > 0 && !hasRole.includes(userRole)) {
            res.status(403).json({ message: "Forbidden" });
            return;
        }
        next();
    };
};

export default isAuthorized;