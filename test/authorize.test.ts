import { Request, Response } from "express";
import isAuthorized from "../middleware/authorize";
import { AuthorizationError } from "../src/api/v1/errors/errors";

describe("authorize middleware", () => {
    let req: Partial<Request>;
    let res: any;
    let next: jest.Mock;

    beforeEach(() => {
        req = { user: { role: "admin", id: "u1"} 
    } as any;
        res = { locals: {}, status: jest.fn().mockReturnThis(), json: jest.fn() };
        next = jest.fn();
    });

    it("should mock allowed role", () => {
        res.user = { role: "admin", uid: "1" };
        const middleware = isAuthorized({ hasRole: ["admin"] });
        middleware(req as Request, res as Response, next);
        expect(next).toHaveBeenCalled();
    });

    it("should mock forbidden role", () => {
        res.user = { role: "user", uid: "1" };
        const middleware = isAuthorized({ hasRole: ["admin"] });
        middleware(req as Request, res as Response, next);
        expect(next).toHaveBeenCalledWith(expect.any(AuthorizationError));
    });
});