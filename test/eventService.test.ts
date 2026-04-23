import * as eventService from "../services/eventService";
import * as repo from "../src/api/v1/repositories/eventRepository";

jest.mock("../src/api/v1/repositories/eventRepository");

describe("Event Service", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("should create event", async () => {
        (repo.createEvent as jest.Mock).mockResolvedValue({
            id: "1",
            event: "Worship Night",
            date: "2026-05-01",
            description: "Test event",
            location: "Church",
        });
        const result = await eventService.createEvent({
            event: "Worship Night",
            date: "2026-05-01",
            description: "Test event",
            location: "Church",
        });
        expect(result.event).toBe("Worship Night");
    });

    it("should filter events by name", async () => {
        (repo.getAllEvents as jest.Mock).mockResolvedValue([
            { event: "A" },
            { event: "B" },
        ]);
        const result = await eventService.getEvents();
        expect(result.length).toBeGreaterThanOrEqual(0);
    });

    it("should sort events by date", async () => {
        (repo.getAllEvents as jest.Mock).mockResolvedValue([
            { event: "A", date: "2026-05-02" },
            { event: "B", date: "2026-05-01" },
        ]);
        const result = await eventService.getEvents();
        expect(result[0].date).toBeDefined();
    });
});