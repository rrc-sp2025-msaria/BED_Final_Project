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
    beforeEach(() => {
        jest.clearAllMocks();
    });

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
        expect(auth.createUser).toHaveBeenCalled();
        expect(repo.createMember).toHaveBeenCalled();
        expect(result).toHaveProperty("id");
        expect(result).toHaveProperty("uid");
    });

    it("should get all members", async () => {
        (repo.getAllMembers as jest.Mock).mockResolvedValue([
            { id: "1", name: "John" },
        ]);
        const result = await memberService.getMembers();
        expect(result.length).toBe(1);
    });
});