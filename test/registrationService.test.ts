import * as registrationService from "../services/registrationService";
import * as repo from "../src/api/v1/repositories/registrationRepository";
import * as eventRepo from "../src/api/v1/repositories/eventRepository";

jest.mock("../src/api/v1/repositories/registrationRepository");
jest.mock("../src/api/v1/repositories/eventRepository");
jest.mock("../services/emailService", () => ({
    sendRegistrationEmail: jest.fn(),
}));

describe("Registration Service", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("should create registration", async () => {
        (repo.findRegistration as jest.Mock).mockResolvedValue(false);
        (repo.createRegistration as jest.Mock).mockResolvedValue({
            id: "1",
            name: "John",
            email: "john@test.com",
            eventId: "event1",
        });
        (eventRepo.getEventById as jest.Mock).mockResolvedValue({
            id: "event1",
            event: "Worship Night",
        });
        const result = await registrationService.register({
            name: "John",
            email: "john@test.com",
            eventId: "event1",
        });
        expect(result).toHaveProperty("id");
    });

    it("should prevent duplicate registration", async () => {
        (repo.findRegistration as jest.Mock).mockResolvedValue(true);
        await expect(
            registrationService.register({
                name: "John",
                email: "john@test.com",
                eventId: "event1",
            })
        ).rejects.toThrow("Already registered");
    });

    it("should return registrations with count", async () => {
        (repo.getRegistrationsByEventId as jest.Mock).mockResolvedValue([
            { id: "1", eventId: "event1" },
            { id: "2", eventId: "event1" },
        ]);
        const result =
            await registrationService.getRegistrationsByEventId("event1");
        expect(result.count).toBe(2);
        expect(result.data.length).toBe(2);
    });
});