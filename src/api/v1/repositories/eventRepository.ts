import { db } from "../../../../config/firebaseConfig";
import { Event } from "../models/eventModel";

const COLLECTION = "events";

// CREATE
export const createEvent = async (data: Event) => {
    const doc = await db.collection(COLLECTION).add(data);
    return {id: doc.id, ...data};
};

// READ ALL
export const getAllEvents = async (): Promise<Event[]> => {
    const snapshot = await db.collection(COLLECTION).get();
    return snapshot.docs.map(doc => ({
        id: doc.id,
        ...(doc.data() as Event),
    }));
};

// READ BY ID
export const getEventById = async (id: string): Promise<Event | null> => {
    const doc = await db.collection(COLLECTION).doc(id).get();
    if (!doc.exists) return null;
    return {id: doc.id, ...(doc.data() as Event)};
};

// UPDATE
export const updateEvent = async (
    id: string,
    data: Partial<Event>
): Promise<Event | null> => {
    const ref = db.collection(COLLECTION).doc(id);
    await ref.update(data);
    const updated = await ref.get();
    return updated.exists
        ? { id: updated.id, ...(updated.data() as Event) }
        : null;
};

// DELETE
export const deleteEvent = async (id: string): Promise<void> => {
    await db.collection(COLLECTION).doc(id).delete();
};