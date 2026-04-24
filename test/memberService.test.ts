import * as memberService from "../services/memberService";
import * as repo from "../src/api/v1/repositories/memberRepository";
import { auth } from "../config/firebaseConfig";

jest.mock("../src/api/v1/repositories/memberRepository");
jest.mock("../config/firebaseConfig", () => ({
    auth: {
        createUser: jest.fn(),
    },
}));

describe("Member Service", () => {
    beforeEach(() => jest.clearAllMocks());

    it("should create member", async () => {
        (auth.createUser as jest.Mock).mockResolvedValue({
            uid: "123",
        });
        (repo.createMember as jest.Mock).mockResolvedValue({
            id: "1",
            uid: "123",
            name: "John",
            email: "john@test.com",
            role: "member",
        });
        const result = await memberService.createMember({
            name: "John",
            email: "john@test.com",
            password: "Password123",
            role: "member",
        });
        expect(result.id).toBeDefined();
        expect(result.uid).toBe("123");
    });
});