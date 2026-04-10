import { db } from "../../../../config/firebaseConfig";
import { Registration } from "../../../../models/registrationModel";

const collection = db.collection("registrations");

export const createRegistration = async (
    registration: Registration
): Promise<Registration> => {
    const doc = await collection.add(registration);
    return { id: doc.id, ...registration };
};

export const getAllRegistrations = async (): Promise<Registration[]> => {
    const snapshot = await collection.get();
    return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    })) as Registration[];
};

export const findRegistration = async (
    memberId: string,
    eventId: string
) => {
    const snapshot = await collection
        .where("memberId", "==", memberId)
        .where("eventId", "==", eventId)
        .get();
        return !snapshot.empty;
};

export const deleteRegistration = async (id: string) => {
    await collection.doc(id).delete();
};