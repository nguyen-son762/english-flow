import type { User } from "@supabase/supabase-js";
import type { Request } from "express";
import type { UserProfile } from "@english-flow/shared";

export type AuthenticatedRequest = Request & {
  auth: {
    profile: UserProfile;
    user: User;
  };
};
