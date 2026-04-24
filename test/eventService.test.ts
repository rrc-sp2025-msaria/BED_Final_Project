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
            description: "Test",
            date: "2026-05-01",
            location: "Church",
        });
        const result = await eventService.createEvent({
            event: "Worship Night",
            description: "Test",
            date: "2026-05-01",
            location: "Church",
        });
        expect(result).toHaveProperty("id");
    });

    it("should get all events", async () => {
        (repo.getAllEvents as jest.Mock).mockResolvedValue([
            { id: "1", event: "Event A" },
        ]);
        const result = await eventService.getEvents();
        expect(result.length).toBe(1);
    });

    it("should get event by id", async () => {
        (repo.getEventById as jest.Mock).mockResolvedValue({
            id: "1",
            event: "Worship Night",
            description: "Test",
            date: "2026-05-01",
            location: "Church",
        });
        const result = await eventService.getEvent("1");
        expect(result).toHaveProperty("id", "1");
    });

    it("should throw if event not found", async () => {
        (repo.getEventById as jest.Mock).mockResolvedValue(null);
        await expect(eventService.getEvent("1")).rejects.toThrow(
            "Event not found"
        );
    });

    it("should update event", async () => {
        (repo.updateEvent as jest.Mock).mockResolvedValue({
            id: "1",
            event: "Updated Event",
        });
        const result = await eventService.updateEvent("1", {
            event: "Updated Event",
        });
        expect(result).toHaveProperty("event", "Updated Event");
    });

    it("should delete event", async () => {
        (repo.deleteEvent as jest.Mock).mockResolvedValue(undefined);
        await eventService.deleteEvent("1");
        expect(repo.deleteEvent).toHaveBeenCalledWith("1");
    });
});