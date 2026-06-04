export type UserRole = "learner" | "admin";
export type UserStatus = "active" | "locked";

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  status: UserStatus;
  avatarUrl?: string | null;
}
