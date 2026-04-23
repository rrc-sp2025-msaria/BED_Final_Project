import { validateRequest } from "../src/api/v1/middleware/validate";

describe("validate middleware", () => {
    it("should reject invalid request body", () => {
        const schema = {
            parse: jest.fn(() => {
                throw new Error("Invalid data");
            })
        };

        const middleware = validateRequest(schema as any);

        const req: any = { body: {} };
        const res: any = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };
        const next = jest.fn();

        middleware(req, res, next);

        expect(res.status).toHaveBeenCalledWith(400);
    });
});