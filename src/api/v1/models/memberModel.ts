export interface Member {
  id?: string;
  name: string;
  email: string;
  uid?: string;
  role: "admin" | "leader" | "member";
}