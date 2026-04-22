import { db } from "../../../../config/firebaseConfig";
import { Event } from "../models/eventModel";

const collection = db.collection("events");

export const createEvent = async (event: Event): Promise<Event> => {
    const doc = await collection.add(event);
    return { id: doc.id, ...event };
};

export const getAllEvents = async (): Promise<Event[]> => {
    const snapshot = await collection.get();
    return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    })) as Event[];
};

export const getEventByName = async (eventName: string): Promise<Event | null> => {
    const snapshot = await collection
        .where("event", "==", eventName)
        .limit(1)
        .get();
    if (snapshot.empty) return null;
    const doc = snapshot.docs[0];
    return {
        id: doc.id,
        ...doc.data()
    } as Event;
};

export const getEventById = async (id: string): Promise<Event | null> => {
    const doc = await collection.doc(id).get();
    return doc.exists ? ({ id: doc.id, ...doc.data() } as Event) : null;
};

export const updateEvent = async (id: string, data: Partial<Event>) => {
    await collection.doc(id).update(data);
    return getEventById(id);
};

export const deleteEvent = async (id: string) => {
    await collection.doc(id).delete();
};