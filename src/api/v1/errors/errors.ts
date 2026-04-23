import { Request, Response, NextFunction } from "express";
import {
    AuthenticationError,
    AuthorizationError,
    ServiceError,
    NotFoundError
} from "../errors/errors";
import { HTTP_STATUS } from "../../../constants/httpConstants";

const errorHandler = (
    err: unknown,
    req: Request,
    res: Response,
    _next: NextFunction
) => {
    const timestamp = new Date().toISOString();

    if (err instanceof AuthenticationError) {
        return res.status(HTTP_STATUS.UNAUTHORIZED).json({
            success: false,
            error: {
                message: err.message,
                code: err.code
            },
            timestamp
        });
    }

    if (err instanceof AuthorizationError) {
        return res.status(HTTP_STATUS.FORBIDDEN).json({
            success: false,
            error: {
                message: err.message,
                code: err.code
            },
            timestamp
        });
    }

    if (err instanceof ServiceError) {
        return res.status(err.statusCode).json({
            success: false,
            error: {
                message: err.message,
                code: err.code
            },
            timestamp
        });
    }

    if (err instanceof NotFoundError) {
        return res.status(HTTP_STATUS.NOT_FOUND).json({
            success: false,
            error: {
                message: err.message,
                code: err.code
            },
            timestamp
        });
    }

    return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
        success: false,
        error: {
            message: "An unexpected error occurred",
            code: "UNKNOWN_ERROR"
        },
        timestamp
    });
};

export default errorHandler;