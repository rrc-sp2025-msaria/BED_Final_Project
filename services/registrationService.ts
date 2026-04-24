import * as repo from "../src/api/v1/repositories/registrationRepository";
import { Registration } from "../src/api/v1/models/registrationModel";
import { sendRegistrationEmail } from "./emailService";
import * as eventRepo from "../src/api/v1/repositories/eventRepository";

export const register = async (data: Registration) => {
    const exists = await repo.findRegistration(data.name, data.eventId);
    if (exists) throw new Error("Already registered");

    // Fetch event details
    const event = await eventRepo.getEventById(data.eventId);
    if (!event) throw new Error("Event not found");

    const registration = await repo.createRegistration({
        ...data,
        registeredAt: new Date().toISOString(),
    });

    try {
        await sendRegistrationEmail(
            data.email,
            data.name,
            event.event
        );
    } catch (error) {
        console.error("Email failed:", error);
    }

    return registration;
};

export const getRegistrations = async () => {
    return repo.getAllRegistrations();
};

// Returns count and data
export const getRegistrationsByEventId = async (eventId: string) => {
    const registrations = await repo.getRegistrationsByEventId(eventId);
    return { count: registrations.length, data: registrations };
};

export const cancelRegistration = async (id: string) => {
    await repo.deleteRegistration(id);
};