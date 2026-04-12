import request from "supertest";
import app from "../src/app";
import * as registrationService from "../src/api/v1/services/registrationService";

jest.mock("../src/api/v1/services/registrationService");

describe("Registration Controller", () => {

    it("should register user", async () => {
        (registrationService.register as jest.Mock).mockResolvedValue({
            statusCode: 201,
            response: {}
        });

        const res = await request(app)
            .post("/api/v1/registrations")
            .set("Authorization", "Bearer admin-token-ghi789")
            .send({
                name: "Test Name",
                event: "Band",
                registeredAt: new Date().toISOString()
            });

        expect(res.status).toBe(201);
    });

    it("should get registrations", async () => {
        (registrationService.getRegistrations as jest.Mock).mockResolvedValue({
            statusCode: 200,
            response: { data: [] }
        });

        const res = await request(app)
            .get("/api/v1/registrations")
            .set("Authorization", "Bearer admin-token-ghi789");

        expect(res.status).toBe(200);
    });
});