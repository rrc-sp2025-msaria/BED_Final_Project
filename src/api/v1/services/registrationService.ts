import * as repo from "../repositories/registrationRepository";
import { Registration } from "../models/registrationModel";

export const register = async (data: Registration) => {
    const exists = await repo.findRegistration(data.name, data.event);
    if (exists) throw new Error("Already registered");

    return repo.createRegistration({
        ...data,
        registeredAt: new Date().toISOString(),
    });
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