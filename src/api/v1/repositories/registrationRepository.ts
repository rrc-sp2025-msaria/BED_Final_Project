import { db } from "../../../../config/firebaseConfig";
import { Registration } from "../models/registrationModel";

const COLLECTION = "registrations";

export const createRegistration = async (data: Registration) => {
    const doc = await db.collection(COLLECTION).add(data);
    return {
        id: doc.id,
        ...data,
    };
};

export const getAllRegistrations = async () => {
    const snapshot = await db.collection(COLLECTION).get();

    return snapshot.docs.map(doc => ({
        id: doc.id,
        ...(doc.data() as Registration),
    }));
};

export const findRegistration = async (name: string, event: string) => {
    const snapshot = await db
        .collection(COLLECTION)
        .where("name", "==", name)
        .where("event", "==", event)
        .get();
    return !snapshot.empty;
};

export const getRegistrationsByEvent = async (event: string) => {
    const snapshot = await db
        .collection(COLLECTION)
        .where("event", "==", event)
        .get();
    return snapshot.docs.map(doc => ({
        id: doc.id,
        ...(doc.data() as Registration),
    }));
};

export const deleteRegistration = async (id: string) => {
    await db.collection(COLLECTION).doc(id).delete();
};