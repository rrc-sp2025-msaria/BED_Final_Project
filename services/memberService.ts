import * as repo from "../src/api/v1/repositories/memberRepository";
import { Member } from "../src/api/v1/models/memberModel";
import { auth } from "../config/firebaseConfig";
import { CreateMemberInput } from "src/api/v1/types/expressTypes";

export const createMember = async (data: CreateMemberInput) => {
    let userRecord;
    try {
        // Try to create Firebase user
        userRecord = await auth.createUser({
            email: data.email,
            password: data.password,
            displayName: data.name,
        });
    } catch (err: any) {
        // If user already exists fetch instead
        if (err.code === "email-already-exists") {
            userRecord = await auth.getUserByEmail(data.email);
        } else {
            throw err;
        }
    }
    const memberData = {
        name: data.name,
        email: data.email,
        role: data.role as "admin" | "leader" | "member"
    };
    // Use UID as document ID (critical)
    await repo.createMember(memberData);
    return {
        id: userRecord.uid,
        ...memberData
    };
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
    return repo.deleteMember(id);
};