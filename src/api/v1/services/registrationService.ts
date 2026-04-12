import * as repo from "../repositories/registrationRepository";
import { Registration } from "../models/registrationModel";

export const register = async (data: Registration) => {
    const exists = await repo.findRegistration(data.memberId, data.eventId);
    if (exists) throw new Error("Already registered");
    return repo.createRegistration({
        ...data,
        registeredAt: new Date().toISOString(),
    });
};

export const getRegistrations = async () => {
    return repo.getAllRegistrations();
};

export const cancelRegistration = async (id: string) => {
    return repo.deleteRegistration(id);
};