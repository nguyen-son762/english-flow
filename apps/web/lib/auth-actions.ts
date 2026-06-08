"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { routes } from "@/lib/routes";
import { getUserProfile, redirectWithParams, safeNextPath } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase-server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function getAppUrl() {
  return process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
}

function mapSignUpError(message: string) {
  const normalized = message.toLowerCase();

  if (normalized.includes("rate limit") || normalized.includes("rate_limit")) {
    return "rate_limited";
  }

  if (
    normalized.includes("already registered") ||
    normalized.includes("already exists")
  ) {
    return "email_exists";
  }

  if (normalized.includes("redirect") || normalized.includes("url")) {
    return "redirect_not_allowed";
  }

  if (normalized.includes("email")) {
    return "invalid_email";
  }

  if (normalized.includes("password")) {
    return "weak_password";
  }

  return "signup_failed";
}

function mapPasswordUpdateError(message: string) {
  const normalized = message.toLowerCase();

  if (
    normalized.includes("session") ||
    normalized.includes("token") ||
    normalized.includes("expired")
  ) {
    return "session_missing";
  }

  if (normalized.includes("password")) {
    return "weak_password";
  }

  return "reset_failed";
}

export async function signInAction(formData: FormData) {
  const email = getString(formData, "email").toLowerCase();
  const password = getString(formData, "password");
  const next = safeNextPath(formData.get("next"));

  if (!emailPattern.test(email) || password.length < 8) {
    redirectWithParams(routes.login, { error: "invalid_credentials", next });
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    redirectWithParams(routes.login, { error: "invalid_credentials", next });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirectWithParams(routes.login, { error: "invalid_credentials", next });
  }

  const profile = await getUserProfile(user);

  if (profile.status === "locked") {
    await supabase.auth.signOut();
    redirectWithParams(routes.login, { error: "account_locked" });
  }

  revalidatePath("/", "layout");
  redirect(next);
}

export async function signUpAction(formData: FormData) {
  const name = getString(formData, "name");
  const email = getString(formData, "email").toLowerCase();
  const password = getString(formData, "password");
  const confirmPassword = getString(formData, "confirm_password");

  if (name.length < 2 || name.length > 100) {
    redirectWithParams(routes.register, { error: "invalid_name" });
  }

  if (!emailPattern.test(email)) {
    redirectWithParams(routes.register, { error: "invalid_email" });
  }

  if (password.length < 8) {
    redirectWithParams(routes.register, { error: "weak_password" });
  }

  if (password !== confirmPassword) {
    redirectWithParams(routes.register, { error: "password_mismatch" });
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        name,
      },
      emailRedirectTo: `${getAppUrl()}/auth/callback?next=${routes.dashboard}`,
    },
  });

  if (error || !data.user) {
    if (error) {
      console.error("[auth] signUp failed", {
        code: error.code,
        message: error.message,
        status: error.status,
      });
    }

    redirectWithParams(routes.register, {
      error: error ? mapSignUpError(error.message) : "signup_failed",
    });
  }

  revalidatePath("/", "layout");

  if (data.session) {
    redirect(routes.dashboard);
  }

  redirectWithParams(routes.login, { message: "check_email" });
}

export async function requestPasswordResetAction(formData: FormData) {
  const email = getString(formData, "email").toLowerCase();

  if (!emailPattern.test(email)) {
    redirectWithParams(routes.forgotPassword, { error: "invalid_email" });
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${getAppUrl()}/auth/callback?next=${routes.resetPassword}`,
  });

  if (error) {
    console.error("[auth] resetPasswordForEmail failed", {
      code: error.code,
      message: error.message,
      status: error.status,
    });

    const normalized = error.message.toLowerCase();

    if (
      normalized.includes("rate limit") ||
      normalized.includes("rate_limit")
    ) {
      redirectWithParams(routes.forgotPassword, { error: "rate_limited" });
    }

    if (normalized.includes("redirect") || normalized.includes("url")) {
      redirectWithParams(routes.forgotPassword, {
        error: "redirect_not_allowed",
      });
    }
  }

  redirectWithParams(routes.forgotPassword, { message: "reset_email_sent" });
}

export async function updatePasswordAction(formData: FormData) {
  const password = getString(formData, "password");
  const confirmPassword = getString(formData, "confirm_password");

  if (password.length < 8) {
    redirectWithParams(routes.resetPassword, { error: "weak_password" });
  }

  if (password !== confirmPassword) {
    redirectWithParams(routes.resetPassword, { error: "password_mismatch" });
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.updateUser({ password });

  if (error) {
    redirectWithParams(routes.resetPassword, {
      error: mapPasswordUpdateError(error.message),
    });
  }

  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirectWithParams(routes.login, { message: "password_updated" });
}

export async function signOutAction() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirectWithParams(routes.login, { message: "signed_out" });
}
