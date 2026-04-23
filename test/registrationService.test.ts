import * as registrationService from "../services/registrationService";
import * as repo from "../src/api/v1/repositories/registrationRepository";

jest.mock("../src/api/v1/repositories/registrationRepository");
jest.mock("../src/api/v1/repositories/eventRepository", () => ({
    getEventByName: jest.fn().mockResolvedValue({
        id: "1",
        name: "Team Night",
        date: "2026-05-01"
    })
}));

describe("Registration Service", () => {
    beforeEach(() => jest.clearAllMocks());

    it("should create a registration", async () => {
        (repo.createRegistration as jest.Mock).mockResolvedValue({
            id: "1"
        });
        const result = await registrationService.register({
            name: "John Doe",
            email: "john@hotmail.com",
            event: "Worship"
        });
        expect(result).toHaveProperty("id");
    });

    it("should get all registrations", async () => {
        (repo.getAllRegistrations as jest.Mock).mockResolvedValue([
            { id: "1" }
        ]);
        const result = await registrationService.getRegistrations();
        expect(result.length).toBeGreaterThan(0);
    });
});