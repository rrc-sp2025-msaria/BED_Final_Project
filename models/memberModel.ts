export interface Member {
  id?: string;
  name: string;
  email: string;
  role: "admin" | "leader" | "member";
  createdAt: Date;
}