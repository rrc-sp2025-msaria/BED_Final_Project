import { Request, Response } from "express";
import errorHandler from "../src/api/v1/middleware/errorHandler";
import { AuthenticationError, AuthorizationError, ServiceError, NotFoundError
} from "../src/api/v1/errors/errors";
import { HTTP_STATUS } from "../src/constants/httpConstants";

describe("errorHandler middleware", () => {
    let mockRequest: Partial<Request>;
    let mockResponse: Partial<Response>;
    let jsonMock: jest.Mock;
    let statusMock: jest.Mock;
    let nextFunction: jest.Mock;

    beforeEach(() => {
        jsonMock = jest.fn();
        statusMock = jest.fn().mockReturnValue({ json: jsonMock });
        mockRequest = {};
        mockResponse = {
            status: statusMock,
        };
        nextFunction = jest.fn();
    });

    it("should handle AuthenticationError", () => {
        const error = new AuthenticationError(
            "Invalid token",
            "TOKEN_INVALID"
        );
        errorHandler(
            error,
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );
        expect(statusMock).toHaveBeenCalledWith(HTTP_STATUS.UNAUTHORIZED);
        expect(jsonMock).toHaveBeenCalledWith({
            success: false,
            error: {
                message: "Invalid token",
                code: "TOKEN_INVALID",
            },
            timestamp: expect.any(String),
        });
    });

    it("should handle AuthorizationError", () => {
        const error = new AuthorizationError(
            "Insufficient permissions",
            "INSUFFICIENT_ROLE"
        );
        errorHandler(
            error,
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );
        expect(statusMock).toHaveBeenCalledWith(HTTP_STATUS.FORBIDDEN);
        expect(jsonMock).toHaveBeenCalledWith({
            success: false,
            error: {
                message: "Insufficient permissions",
                code: "INSUFFICIENT_ROLE",
            },
            timestamp: expect.any(String),
        });
    });

    it("should handle ServiceError with custom status", () => {
        const error = new ServiceError(
            "Validation failed",
            "VALIDATION_ERROR",
            422
        );
        errorHandler(
            error,
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );
        expect(statusMock).toHaveBeenCalledWith(422);
        expect(jsonMock).toHaveBeenCalledWith({
            success: false,
            error: {
                message: "Validation failed",
                code: "VALIDATION_ERROR",
            },
            timestamp: expect.any(String),
        });
    });

    it("should handle NotFoundError", () => {
        const error = new NotFoundError("Member not found");
        errorHandler(
            error,
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );
        expect(statusMock).toHaveBeenCalledWith(HTTP_STATUS.NOT_FOUND);
        expect(jsonMock).toHaveBeenCalledWith({
            success: false,
            error: {
                message: "Member not found",
                code: "NOT_FOUND",
            },
            timestamp: expect.any(String),
        });
    });

    it("should handle generic Error", () => {
        const error = new Error("Something broke");
        errorHandler(
            error,
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );
        expect(statusMock).toHaveBeenCalledWith(
            HTTP_STATUS.INTERNAL_SERVER_ERROR
        );
        expect(jsonMock).toHaveBeenCalledWith({
            success: false,
            error: {
                message: "An unexpected error occurred",
                code: "UNKNOWN_ERROR",
            },
            timestamp: expect.any(String),
        });
    });

    it("should handle null error safely", () => {
        errorHandler(
            null as any,
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );
        expect(statusMock).toHaveBeenCalledWith(
            HTTP_STATUS.INTERNAL_SERVER_ERROR
        );
        expect(jsonMock).toHaveBeenCalledWith({
            success: false,
            error: {
                message: "An unexpected error occurred",
                code: "UNKNOWN_ERROR",
            },
            timestamp: expect.any(String),
        });
    });
});