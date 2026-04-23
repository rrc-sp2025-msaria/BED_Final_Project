import { db } from "../../../../config/firebaseConfig";
import { Member } from "../models/memberModel";

const getCollection = () => db.collection("members");

export const createMember = async (member: Member) => {
    const doc = await getCollection().add(member);
    return { id: doc.id, ...member, };
};

export const getAllMembers = async (): Promise<Member[]> => {
    const snapshot = await getCollection().get();
    return snapshot.docs.map(doc => ({
        id: doc.id,
        ...(doc.data() as Member),
    }));
};

export const getMemberById = async (id: string) => {
    const doc = await getCollection().doc(id).get();
    return doc.exists ? ({ id: doc.id, ...doc.data() } as Member) : null;
};

export const updateMember = async (id: string, data: Partial<Member>) => {
    await getCollection().doc(id).update(data);
    return getMemberById(id);
};

export const deleteMember = async (id: string) => {
    await getCollection().doc(id).delete();
};