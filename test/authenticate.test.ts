import { Request, Response } from "express";
import authenticate from "../middleware/authenticate";
import { AuthenticationError } from "../src/api/v1/errors/errors";

jest.mock("../config/firebaseConfig", () => ({
    auth: {
        verifyIdToken: jest.fn()
    }
}));

describe("authenticate middleware", () => {
    let req: Partial<Request>;
    let res: any;
    let next: jest.Mock;

    beforeEach(() => {
        req = { headers: {} };
        res = { locals: {}, status: jest.fn().mockReturnThis(), json: jest.fn() };
        next = jest.fn();
    });

    it("should provide no token error", () => {
        authenticate(req as Request, res as Response, next);
        expect(next).toHaveBeenCalledWith(expect.any(AuthenticationError));
    });

    it("should provide invalid header error", () => {
        req.headers = { authorization: "bad" };
        authenticate(req as Request, res as Response, next);
        expect(next).toHaveBeenCalledWith(expect.any(AuthenticationError));
    });
});