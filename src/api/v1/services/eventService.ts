import * as repo from "../repositories/eventRepository";
import { Event } from "../models/eventModel";

interface EventQuery {
    name?: string;
    sort?: string;
}

export const getEvents = async (query?: EventQuery) => {
    const events = await repo.getAllEvents();

    let filtered = events;

    // Filter by name
    if (query?.name) {
        filtered = filtered.filter(e =>
            e.event.toLowerCase().includes(query.name!.toLowerCase())
        );
    }

    // Sort by date
    if (query?.sort === "asc") {
        filtered = filtered.sort((a, b) =>
            new Date(a.date).getTime() - new Date(b.date).getTime()
        );
    }
    if (query?.sort === "desc") {
        filtered = filtered.sort((a, b) =>
            new Date(b.date).getTime() - new Date(a.date).getTime()
        );
    }
    return filtered;
};

export const createEvent = async (data: Event) => {
    return repo.createEvent(data);
};

export const getEvent = async (eventName: string) => {
    const event = await repo.getEventByName(eventName);
    if (!event) throw new Error("Event not found");
    return event;
};

export const updateEvent = async (id: string, data: Partial<Event>) => {
    const existing = await repo.getEventById(id);
    if (!existing) throw new Error("Event not found");
    return repo.updateEvent(id, data);
};

export const deleteEvent = async (id: string) => {
    const existing = await repo.getEventById(id);
    if (!existing) throw new Error("Event not found");
    await repo.deleteEvent(id);
};