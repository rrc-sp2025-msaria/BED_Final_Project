import * as repo from "../src/api/v1/repositories/registrationRepository";
import { Registration } from "../src/api/v1/models/registrationModel";
import { sendRegistrationEmail } from "./emailService";

export const register = async (data: Registration) => {
    const exists = await repo.findRegistration(data.name, data.eventId);
    if (exists) throw new Error("Already registered");
    const registration = await repo.createRegistration({
        ...data, registeredAt: new Date().toISOString()
    });
    // Send email
    try {
        await sendRegistrationEmail(
            data.email,
            data.name,
            data.eventId
        );
    } catch (error) { console.error("Email failed:", error) };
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