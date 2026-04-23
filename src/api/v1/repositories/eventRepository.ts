import { db } from "../../../../config/firebaseConfig";
import { Event } from "../models/eventModel";

const COLLECTION = "events";

export const createEvent = async (data: Event) => {
    const doc = await db.collection(COLLECTION).add(data);
    return {
        id: doc.id,
        ...data,
    };
};

export const getAllEvents = async () => {
    const snapshot = await db.collection(COLLECTION).get();
    return snapshot.docs.map(doc => ({
        id: doc.id,
        ...(doc.data() as Event),
    }));
};

export const getEventById = async (id: string) => {
    const doc = await db.collection(COLLECTION).doc(id).get();
    return doc.exists
        ? ({ id: doc.id, ...doc.data() } as Event)
        : null;
};

export const updateEvent = async (id: string, data: Partial<Event>) => {
    await db.collection(COLLECTION).doc(id).update(data);
    return getEventById(id);
};

export const deleteEvent = async (id: string) => {
    await db.collection(COLLECTION).doc(id).delete();
};