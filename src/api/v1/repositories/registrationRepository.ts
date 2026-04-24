import { db } from "../../../../config/firebaseConfig";
import { Registration } from "../models/registrationModel";

const COLLECTION = "registrations";

// Create
export const createRegistration = async (data: Registration) => {
    const doc = await db.collection(COLLECTION).add(data);
    return { id: doc.id, ...data };
};

// Get all
export const getAllRegistrations = async (): Promise<Registration[]> => {
    const snapshot = await db.collection(COLLECTION).get();
    return snapshot.docs.map(doc => ({
        id: doc.id, ...(doc.data() as Registration),
    }));
};

// Find duplicates
export const findRegistration = async (
    name: string,
    eventId: string
) => {
    const snapshot = await db
        .collection(COLLECTION)
        .where("name", "==", name)
        .where("eventId", "==", eventId)
        .get();
    return !snapshot.empty;
};

// Get event by id
export const getRegistrationsByEventId = async (
    eventId: string
): Promise<Registration[]> => {
    const snapshot = await db
        .collection(COLLECTION)
        .where("eventId", "==", eventId)
        .get();
    return snapshot.docs.map(doc => ({
        id: doc.id, ...(doc.data() as Registration),
    }));
};

// Delete
export const deleteRegistration = async (id: string) => {
    await db.collection(COLLECTION).doc(id).delete();
};