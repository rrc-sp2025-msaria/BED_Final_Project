import * as repo from "../repositories/memberRepository";
import { Member } from "../models/memberModel";

export const createMember = async (data: Member) => {
    return repo.createMember(data);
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