import request from "supertest";
import app from "../src/app";
import * as memberService from "../src/api/v1/services/memberService";

jest.mock("../src/api/v1/services/memberService");

describe("Member Controller", () => {

    it("should create member", async () => {
        (memberService.createMember as jest.Mock).mockResolvedValue({
            statusCode: 201,
            response: {}
        });

        const res = await request(app)
            .post("/api/v1/members")
            .set("Authorization", "Bearer admin-token-ghi789")
            .send({
                name: "John",
                email: "john@test.com",
                role: "member"
            });

        expect(res.status).toBe(201);
    });

    it("should get members", async () => {
        (memberService.getMembers as jest.Mock).mockResolvedValue({
            statusCode: 200,
            response: { data: [] }
        });

        const res = await request(app)
            .get("/api/v1/members")
            .set("Authorization", "Bearer admin-token-ghi789");

        expect(res.status).toBe(200);
    });
});