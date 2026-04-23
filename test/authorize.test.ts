import isAuthorized from "../src/api/v1/middleware/authorize";

describe("authorize middleware", () => {
    it("should block request without user", () => {
        const req: any = {};
        const res: any = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };
        const next = jest.fn();

        const middleware = isAuthorized({ hasRole: ["admin"] });

        middleware(req, res, next);

        expect(res.status).toHaveBeenCalledWith(403);
    });

    it("should allow admin role", () => {
        const req: any = {
            user: { role: "admin", uid: "1" }
        };
        const res: any = {};
        const next = jest.fn();

        const middleware = isAuthorized({ hasRole: ["admin"] });

        middleware(req, res, next);

        expect(next).toHaveBeenCalled();
    });
});