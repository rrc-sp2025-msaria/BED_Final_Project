import * as eventService from "../services/eventService";
import * as repo from "../src/api/v1/repositories/eventRepository";

jest.mock("../src/api/v1/repositories/eventRepository");

describe("Event Service", () => {
    beforeEach(() => jest.clearAllMocks());

    it("should create an event", async () => {
        (repo.createEvent as jest.Mock).mockResolvedValue({
            id: "1",
            event: "Worship Night"
        });
        const result = await eventService.createEvent({
            event: "test event",
            description: "test description",
            location: "test location",
            date: "2026-05-21"
        });
        expect(result).toHaveProperty("id");
    });

    it("should get all events", async () => {
        (repo.getAllEvents as jest.Mock).mockResolvedValue([
            { id: "1", name: "Event" }
        ]);
        const result = await eventService.getEvents();
        expect(result.length).toBeGreaterThan(0);
    });
});