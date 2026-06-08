import type { User } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import type { UserProfile, UserRole, UserStatus } from "@english-flow/shared";
import { routes } from "@/lib/routes";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export type AuthContext = {
  profile: UserProfile;
  user: User;
};

export function safeNextPath(
  value: FormDataEntryValue | string | null | undefined,
) {
  const next = typeof value === "string" ? value : "";

  if (!next.startsWith("/") || next.startsWith("//")) {
    return routes.dashboard;
  }

  return next;
}

export function redirectWithParams(
  path: string,
  params: Record<string, string>,
): never {
  const searchParams = new URLSearchParams(params);
  redirect(`${path}?${searchParams.toString()}`);
}

export function profileFromUser(user: User): UserProfile {
  const appRole = user.app_metadata?.role;
  const appStatus = user.app_metadata?.status;
  const role: UserRole = appRole === "admin" ? "admin" : "learner";
  const status: UserStatus = appStatus === "locked" ? "locked" : "active";
  const email = user.email ?? "";
  const name =
    typeof user.user_metadata?.name === "string"
      ? user.user_metadata.name
      : email;
  const avatarUrl =
    typeof user.user_metadata?.avatar_url === "string"
      ? user.user_metadata.avatar_url
      : null;
  return {
    avatarUrl,
    id: user.id,
    email,
    name,
    role,
    status,
  };
}

export async function getUserProfile(user: User) {
  return profileFromUser(user);
}

export async function getCurrentUserContext(): Promise<AuthContext | null> {
  let supabase;

  try {
    supabase = await createSupabaseServerClient();
  } catch {
    return null;
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  if (error || !user) {
    return null;
  }

  const profile = profileFromUser(user);

  return { profile, user };
}

export async function requireUser(): Promise<AuthContext> {
  const context = await getCurrentUserContext();

  if (!context) {
    redirectWithParams(routes.login, { next: routes.dashboard });
  }

  if (context.profile.status === "locked") {
    redirectWithParams(routes.login, { error: "account_locked" });
  }

  return context;
}

export async function requireRole(role: UserRole): Promise<AuthContext> {
  const context = await requireUser();

  if (context.profile.role !== role) {
    redirectWithParams(routes.dashboard, { error: "forbidden" });
  }

  return context;
}
