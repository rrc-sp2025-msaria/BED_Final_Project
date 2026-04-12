export interface AuthorizationOptions {
    hasRole: Array<"admin" | "leader" | "member">;
    allowSameUser?: boolean;
}