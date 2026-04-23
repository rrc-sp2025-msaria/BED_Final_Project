import { Request, Response } from "express";
import authenticate from "../src/api/v1/middleware/authenticate";
import { AuthenticationError } from "../src/api/v1/errors/errors";
import { HTTP_STATUS } from "../src/constants/httpConstants";

jest.mock("../src/config/firebaseConfig", () => ({
    auth: {
        verifyIdToken: jest.fn(),
    },
}));

describe("authenticate middleware", () => {
    let mockRequest: Partial<Request>;
    let mockResponse: any;
    let nextFunction: jest.Mock;

    beforeEach(() => {
        mockRequest = {
            headers: {},
        };
        mockResponse = {
            locals: {},
        };
        nextFunction = jest.fn();
    });

    it("should return AuthenticationError when no token is provided", () => {
        authenticate(
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );
        expect(nextFunction).toHaveBeenCalledWith(
            expect.any(AuthenticationError)
        );
        const error = nextFunction.mock.calls[0][0];
        expect(error.message).toBe("Unauthorized: No token provided");
        expect(error.code).toBe("TOKEN_NOT_FOUND");
        expect(error.statusCode).toBe(HTTP_STATUS.UNAUTHORIZED);
    });

    it("should return AuthenticationError when header is malformed", () => {
        mockRequest.headers = {
            authorization: "InvalidFormat",
        };
        authenticate(
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );
        expect(nextFunction).toHaveBeenCalledWith(
            expect.any(AuthenticationError)
        );
    });

    it("should set user in locals when token is valid", async () => {
        const { auth } = require("../src/config/firebaseConfig");
        auth.verifyIdToken.mockResolvedValue({
            uid: "user123",
            email: "test@test.com",
            role: "admin",
        });
        mockRequest.headers = {
            authorization: "Bearer valid-token",
        };
        await authenticate(
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );
        expect(mockResponse.locals).toEqual({
            uid: "user123",
            email: "test@test.com",
            role: "admin",
        });
        expect(nextFunction).toHaveBeenCalledWith();
    });
});