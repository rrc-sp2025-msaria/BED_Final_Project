import request from "supertest";
import app from "../src/app";
import * as eventService from "../src/api/v1/services/eventService";

jest.mock("../src/api/v1/services/eventService");

describe("Event Controller", () => {

    it("should create event", async () => {
        (eventService.createEvent as jest.Mock).mockResolvedValue({
            statusCode: 201,
            response: { message: "Event created" }
        });

        const res = await request(app)
            .post("/api/v1/events")
            .set("Authorization", "Bearer admin-token-ghi789")
            .send({
                title: "Test Event",
                description: "Test Description",
                date: "2026-01-01",
                location: "Church"
            });

        expect(res.status).toBe(201);
    });

    it("should get events", async () => {
        (eventService.getEvents as jest.Mock).mockResolvedValue({
            statusCode: 200,
            response: { data: [] }
        });

        const res = await request(app)
            .get("/api/v1/events")
            .set("Authorization", "Bearer admin-token-ghi789");

        expect(res.status).toBe(200);
    });
});