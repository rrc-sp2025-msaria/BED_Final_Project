import { Request, Response, NextFunction } from "express";
import { AuthorizationOptions } from "../src/api/v1/models/authorizationOptions";
import { MiddlewareFunction } from "../src/api/v1/types/expressTypes";
import { AuthorizationError } from "../src/api/v1/errors/errors";

const isAuthorized = (opts: AuthorizationOptions): MiddlewareFunction => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            const { role, uid } = res.locals;
            const { id } = req.params || {};

            // Allow same user access if enabled
            if (opts.allowSameUser && id && uid === id) {
                return next();
            }

            // No role present
            if (!role) {
                throw new AuthorizationError(
                    "Forbidden: No role found",
                    "ROLE_NOT_FOUND"
                );
            }

            // Role is allowed
            if (opts.hasRole.includes(role)) {
                return next();
            }

            // Role not allowed
            throw new AuthorizationError(
                "Forbidden: Insufficient role",
                "INSUFFICIENT_ROLE"
            );
        } catch (error) {
            next(error);
        }
    };
};

export default isAuthorized;