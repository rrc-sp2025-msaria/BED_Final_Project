import { db } from "../../../../config/firebaseConfig";
import { Event } from "../models/eventModel";

const COLLECTION = "events";

// Create event
export const createEvent = async (data: Event): Promise<Event> => {
    const doc = await db.collection(COLLECTION).add(data);
    return { id: doc.id, ...data };
};

// Get all events
export const getAllEvents = async (): Promise<Event[]> => {
    const snapshot = await db.collection(COLLECTION).get();
    return snapshot.docs.map(doc => ({
        id: doc.id,
        ...(doc.data() as Event),
    }));
};

// Get event by ID
export const getEventById = async (id: string): Promise<Event | null> => {
    const doc = await db.collection(COLLECTION).doc(id).get();
    if (!doc.exists) return null;
    return {
        id: doc.id,
        ...(doc.data() as Event),
    };
};

// Get event by name
export const getEventByName = async (name: string): Promise<Event | null> => {
    const snapshot = await db
        .collection(COLLECTION)
        .where("name", "==", name)
        .limit(1)
        .get();
    if (!snapshot || snapshot.empty) return null;
    const doc = snapshot.docs[0];
    return {
        id: doc.id,
        ...(doc.data() as Event),
    };
};

// Update event
export const updateEvent = async (
    id: string,
    data: Partial<Event>
): Promise<Event | null> => {
    const ref = db.collection(COLLECTION).doc(id);
    await ref.update(data);
    return getEventById(id);
};

// Delete event
export const deleteEvent = async (id: string): Promise<void> => {
    await db.collection(COLLECTION).doc(id).delete();
};