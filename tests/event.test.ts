import request from "supertest";
import app from "../src/app";

describe("Events API", () => {
  it("should create event", async () => {
    const res = await request(app).post("/api/v1/events").send({
      title: "Test",
      description: "Desc",
      date: "2026-01-01",
      location: "Church",
    });

    expect(res.status).toBe(201);
  });
});