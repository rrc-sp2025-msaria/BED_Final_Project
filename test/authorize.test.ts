import { Request, Response } from "express";
import isAuthorized from "../src/api/v1/middleware/authorize";
import { AuthorizationError } from "../src/api/v1/errors/errors";

describe("isAuthorized middleware", () => {
    let mockRequest: Partial<Request>;
    let mockResponse: any;
    let nextFunction: jest.Mock;

    beforeEach(() => {
        mockRequest = {
            params: {},
        };
        mockResponse = {
            locals: {},
        };
        nextFunction = jest.fn();
    });

    it("should call next when role is allowed", () => {
        mockResponse.locals = {
            uid: "u1",
            role: "admin",
        };
        const middleware = isAuthorized({ hasRole: ["admin"] });
        middleware(
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );
        expect(nextFunction).toHaveBeenCalledWith();
    });

    it("should throw AuthorizationError for insufficient role", () => {
        mockResponse.locals = {
            uid: "u1",
            role: "user",
        };
        const middleware = isAuthorized({ hasRole: ["admin"] });
        middleware(
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );
        expect(nextFunction).toHaveBeenCalledWith(
            expect.any(AuthorizationError)
        );
    });

    it("should allow same user when allowed", () => {
        mockRequest.params = { id: "u1" };
        mockResponse.locals = {
            uid: "u1",
            role: "user",
        };
        const middleware = isAuthorized({
            hasRole: ["admin"],
            allowSameUser: true,
        });
        middleware(
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );
        expect(nextFunction).toHaveBeenCalledWith();
    });

    it("should reject when role missing", () => {
        mockResponse.locals = {
            uid: "u1",
        };
        const middleware = isAuthorized({ hasRole: ["admin"] });
        middleware(
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );
        expect(nextFunction).toHaveBeenCalledWith(
            expect.any(AuthorizationError)
        );
    });
});