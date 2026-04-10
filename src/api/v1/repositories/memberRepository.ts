import { db } from "../../../../config/firebaseConfig";
import { Member } from "../../../../models/memberModel";

const collection = db.collection("members");

export const createMember = async (member: Member): Promise<Member> => {
    const doc = await collection.add(member);
    return { id: doc.id, ...member };
};

export const getAllMembers = async (): Promise<Member[]> => {
    const snapshot = await collection.get();
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Member[];
};

export const getMemberById = async (id: string): Promise<Member | null> => {
    const doc = await collection.doc(id).get();
    return doc.exists ? ({ id: doc.id, ...doc.data() } as Member) : null;
};

export const updateMember = async (id: string, data: Partial<Member>) => {
    await collection.doc(id).update(data);
    return getMemberById(id);
};

export const deleteMember = async (id: string) => {
    await collection.doc(id).delete();
};