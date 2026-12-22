export type UserRole = "user" | "moderator";

export type User = {
  id: string;
  email: string;
  role: UserRole;
};