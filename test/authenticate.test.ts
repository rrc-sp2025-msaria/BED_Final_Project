import authenticate from "../src/api/v1/middleware/authenticate";

describe("authenticate middleware", () => {
    it("should reject request with no token", async () => {
        const req: any = { headers: {} };
        const res: any = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };
        const next = jest.fn();
        await authenticate(req, res, next);
        expect(res.status).toHaveBeenCalledWith(401);
        expect(next).not.toHaveBeenCalled();
    });

    it("should allow valid token in test mode", async () => {
        const req: any = {
            headers: { authorization: "Bearer test" }
        };
        const res: any = {};
        const next = jest.fn();
        await authenticate(req, res, next);
        expect(next).toHaveBeenCalled();
        expect((req as any).user).toBeDefined();
    });
});