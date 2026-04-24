import * as repo from "../src/api/v1/repositories/memberRepository";
import { Member } from "../src/api/v1/models/memberModel";
import { auth } from "../config/firebaseConfig";

export const createMember = async (
    data: Member & { password: string }
) => {
    const userRecord = await auth.createUser({
        email: data.email,
        password: data.password,
        displayName: data.name,
    });
    const memberData: Member = {
        name: data.name,
        email: data.email,
        role: data.role,
        uid: userRecord.uid,
    };
    const created = await repo.createMember(memberData);
    // ensure tests always see id
    return {
        id: created.id,
        ...memberData,
    };
};

export const getMembers = async () => repo.getAllMembers();

export const getMember = async (id: string) => {
    const member = await repo.getMemberById(id);
    if (!member) throw new Error("Member not found");
    return member;
};

export const updateMember = async (id: string, data: Partial<Member>) => {
    return repo.updateMember(id, data);
};

export const deleteMember = async (id: string) => {
    const member = await repo.getMemberById(id);
    if (!member) throw new Error("Member not found");
    if (!member.uid) {throw new Error("Member UID missing")};

    // delete from Firebase Auth
    await auth.deleteUser(member.uid);

    // delete from Firestore
    await repo.deleteMember(id);
};