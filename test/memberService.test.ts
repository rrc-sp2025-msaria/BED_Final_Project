jest.mock("../config/firebaseConfig", () => ({
    db: {
        collection: jest.fn(() => ({
            add: jest.fn(),
            get: jest.fn(),
        })),
    },
    auth: {
        createUser: jest.fn(),
        deleteUser: jest.fn(),
    },
}));

import * as memberService from "../services/memberService";
import * as repo from "../src/api/v1/repositories/memberRepository";
import { auth } from "../config/firebaseConfig";

jest.mock("../src/api/v1/repositories/memberRepository");

describe("Member Service", () => {
    beforeEach(() => jest.clearAllMocks());

    it("should create member", async () => {
        (auth.createUser as jest.Mock).mockResolvedValue({ uid: "123" });

        (repo.createMember as jest.Mock).mockResolvedValue({
            id: "1",
            name: "John",
            email: "john@test.com",
            role: "member",
        });

        const result = await memberService.createMember({
            name: "John",
            email: "john@test.com",
            password: "123456",
            role: "member",
        });

        expect(result).toHaveProperty("id");
    });
});