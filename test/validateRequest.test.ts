import { Request, Response, NextFunction } from "express";
import { validateRequest } from "../middleware/validate";
import Joi from "joi";

describe("validateRequest Middleware", () => {
    let mockReq: Partial<Request>;
    let mockRes: Partial<Response>;
    let mockNext: jest.Mock;

    beforeEach(() => {
        mockReq = {
            body: {},
            params: {},
            query: {},
        };
        mockRes = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        };
        mockNext = jest.fn();
    });

    it("should pass for valid body input", () => {
        const testSchemas = {
            body: Joi.object({
                name: Joi.string().required(),
                age: Joi.number().integer().min(0).max(5000),
            }),
        };
        mockReq.body = {
            name: "Duncan MacLeod",
            age: 400,
        };
        const middleware = validateRequest(testSchemas);
        middleware(
            mockReq as Request,
            mockRes as Response,
            mockNext as NextFunction
        );
        expect(mockNext).toHaveBeenCalled();
        expect(mockRes.status).not.toHaveBeenCalled();
        expect(mockRes.json).not.toHaveBeenCalled();
    });

    it("should fail for invalid body input", () => {
        const testSchemas = {
            body: Joi.object({
                name: Joi.string().required(),
                age: Joi.number().integer().min(0).max(5000),
            }),
        };
        mockReq.body = {
            name: "Test",
            age: 5001,
        };
        const middleware = validateRequest(testSchemas);
        middleware(
            mockReq as Request,
            mockRes as Response,
            mockNext as NextFunction
        );
        expect(mockRes.status).toHaveBeenCalledWith(400);
        expect(mockRes.json).toHaveBeenCalledWith(
            expect.objectContaining({
                status: "error",
                error: expect.stringContaining("Validation error"),
            })
        );
        expect(mockNext).not.toHaveBeenCalled();
    });

    it("should validate params correctly", () => {
        const testSchemas = {
            params: Joi.object({
                id: Joi.string().required(),
            }),
        };
        mockReq.params = { id: "loan123" };
        const middleware = validateRequest(testSchemas);
        middleware(
            mockReq as Request,
            mockRes as Response,
            mockNext as NextFunction
        );
        expect(mockNext).toHaveBeenCalled();
    });

    it("should fail when required params are missing", () => {
        const testSchemas = {
            params: Joi.object({
                id: Joi.string().required(),
            }),
        };
        mockReq.params = {};
        const middleware = validateRequest(testSchemas);
        middleware(
            mockReq as Request,
            mockRes as Response,
            mockNext as NextFunction
        );
        expect(mockRes.status).toHaveBeenCalledWith(400);
        expect(mockRes.json).toHaveBeenCalledWith(
            expect.objectContaining({
                status: "error",
                error: expect.stringContaining('"id" is required'),
            })
        );
        expect(mockNext).not.toHaveBeenCalled();
    });

    it("should validate multiple request parts together", () => {
        const testSchemas = {
            params: Joi.object({
                id: Joi.string().required(),
            }),
            body: Joi.object({
                name: Joi.string().required(),
            }),
            query: Joi.object({
                include: Joi.string().valid("details", "summary").optional(),
            }),
        };
        mockReq.params = { id: "loan123" };
        mockReq.body = { name: "Updated Loan" };
        mockReq.query = { include: "details" };
        const middleware = validateRequest(testSchemas);
        middleware(
            mockReq as Request,
            mockRes as Response,
            mockNext as NextFunction
        );
        expect(mockNext).toHaveBeenCalled();
    });
});