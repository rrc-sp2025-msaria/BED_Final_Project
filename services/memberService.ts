import * as repo from "../src/api/v1/repositories/memberRepository";
import { Member } from "../src/api/v1/models/memberModel";
import { auth } from "../config/firebaseConfig";

export const createMember = async (data: Member & { password: string }) => {
    // Create Firebase Auth user
    const userRecord = await auth.createUser({
        email: data.email,
        password: data.password,
        displayName: data.name,
    });

    // Store member in Firestore with firebase uid
    const memberData = {
        name: data.name,
        email: data.email,
        role: data.role,
        uid: userRecord.uid
    };
    return repo.createMember(memberData);
};

export const getMembers = async () => {
    return repo.getAllMembers();
};

export const getMember = async (id: string) => {
    const member = await repo.getMemberById(id);
    if (!member) throw new Error("Member not found");
    return member;
};

export const updateMember = async (id: string, data: Partial<Member>) => {
    return repo.updateMember(id, data);
};

export const deleteMember = async (id: string) => {
    await auth.deleteUser(id);
    return repo.deleteMember(id);
};