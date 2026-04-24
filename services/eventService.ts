import * as repo from "../src/api/v1/repositories/eventRepository";
import { Event } from "../src/api/v1/models/eventModel";

export const createEvent = async (data: Event) => {
    return repo.createEvent(data);
};

export const getEvents = async () => {
    return repo.getAllEvents();
};

export const getEvent = async (id: string) => {
    const event = await repo.getEventById(id);
    if (!event) {throw new Error("Event not found")};
    return event;
};

export const updateEvent = async (id: string, data: Partial<Event>) => {
    return repo.updateEvent(id, data);
};

export const deleteEvent = async (id: string) => {
    await repo.deleteEvent(id);
};