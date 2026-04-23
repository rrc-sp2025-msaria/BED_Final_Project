import * as repo from "../src/api/v1/repositories/registrationRepository";
import * as eventRepo from "../src/api/v1/repositories/eventRepository";
import { Registration } from "../src/api/v1/models/registrationModel";
import { sendRegistrationEmail } from "./emailService";

export const register = async (data: Registration) => {
    const exists = await repo.findRegistration(data.name, data.event);
    if (exists) throw new Error("Already registered");

    const eventData = await eventRepo.getEventByName(data.event);
    if(!eventData) {
        throw new Error("Event not found")
    };

    const registration = await repo.createRegistration({
        ...data,
        registeredAt: new Date().toISOString(),
    });

    // Send confirmation email AFTER successful DB write
    try {
        // NOTE: ensure your Registration model includes "email"
        await sendRegistrationEmail(data.email, data.name, data.event, eventData.date);
    } catch (error) {
        // Do NOT fail registration if email fails
        console.error("Email failed:", error);
    }

    return registration;
};

export const getRegistrations = async () => {
    return repo.getAllRegistrations();
};

export const getRegistrationsByEvent = async (event: string) => {
    return repo.getRegistrationsByEvent(event);
};

export const cancelRegistration = async (id: string) => {
    return repo.deleteRegistration(id);
};