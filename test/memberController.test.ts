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
                password: "Password123",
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

    it("should get member by id", async () => {
        (memberService.getMember as jest.Mock).mockResolvedValue({});
        const res = await request(app)
            .get("/api/v1/members/1")
            .set("Authorization", "Bearer admin-token-ghi789");
        expect(res.status).toBe(200);
    });

    it("should update member", async () => {
        (memberService.updateMember as jest.Mock).mockResolvedValue({});
        const res = await request(app)
            .put("/api/v1/members/1")
            .set("Authorization", "Bearer admin-token-ghi789")
            .send({ name: "Mark" });
        expect(res.status).toBe(200);
    });

    it("should delete member", async () => {
        (memberService.deleteMember as jest.Mock).mockResolvedValue({});
        const res = await request(app)
            .delete("/api/v1/members/1")
            .set("Authorization", "Bearer admin-token-ghi789");
        expect(res.status).toBe(200);
    });
});