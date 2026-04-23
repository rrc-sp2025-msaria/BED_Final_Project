export type Role = "member" | "admin" | "leader";

export interface Member {
    id?: string;      // Firestore/API id
    uid?: string;     // Firebase Auth uid
    name: string;
    email: string;
    role: Role;
}