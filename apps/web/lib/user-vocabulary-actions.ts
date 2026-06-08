"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { UserVocabularyStatus } from "@english-flow/shared";
import { ApiRequestError } from "@/lib/api-client";
import { routes } from "@/lib/routes";
import { saveUserVocabulary, updateUserVocabularyStatus } from "@/lib/user-vocabularies";

const userVocabularyStatuses: UserVocabularyStatus[] = ["new", "learning", "remembered", "review"];

export async function saveVocabularyAction(vocabularyId: string, returnTo: string) {
  const redirectPath = safeLocalPath(returnTo);

  try {
    await saveUserVocabulary(vocabularyId);
  } catch (error) {
    redirectWithMergedParams(redirectPath, { error: vocabularySaveErrorCode(error) });
  }

  revalidatePath(routes.vocabulary);
  revalidatePath(pathnameOnly(redirectPath));
  redirectWithMergedParams(redirectPath, { message: "vocabulary_saved" });
}

export async function updateVocabularyStatusAction(vocabularyId: string, returnTo: string, formData: FormData) {
  const redirectPath = safeLocalPath(returnTo);
  const status = formData.get("status");

  if (!isUserVocabularyStatus(status)) {
    redirectWithMergedParams(redirectPath, { error: "vocabulary_status_invalid" });
  }

  try {
    await updateUserVocabularyStatus(vocabularyId, status);
  } catch (error) {
    redirectWithMergedParams(redirectPath, { error: vocabularyStatusErrorCode(error) });
  }

  revalidatePath(routes.vocabulary);
  revalidatePath(pathnameOnly(redirectPath));
  redirectWithMergedParams(redirectPath, { message: "vocabulary_status_updated" });
}

function vocabularySaveErrorCode(error: unknown) {
  if (error instanceof ApiRequestError) {
    if (error.status === 401 || error.status === 403) {
      return "vocabulary_forbidden";
    }

    if (error.status === 404) {
      return "vocabulary_not_found";
    }
  }

  return "vocabulary_save_failed";
}

function vocabularyStatusErrorCode(error: unknown) {
  if (error instanceof ApiRequestError) {
    if (error.status === 401 || error.status === 403) {
      return "vocabulary_forbidden";
    }

    if (error.status === 404) {
      return "vocabulary_status_endpoint_missing";
    }

    if (error.status === 400) {
      return "vocabulary_status_invalid";
    }
  }

  return "vocabulary_status_update_failed";
}

function isUserVocabularyStatus(value: FormDataEntryValue | null): value is UserVocabularyStatus {
  return typeof value === "string" && userVocabularyStatuses.includes(value as UserVocabularyStatus);
}

function safeLocalPath(value: string) {
  if (!value.startsWith("/") || value.startsWith("//")) {
    return routes.vocabulary;
  }

  return value;
}

function pathnameOnly(value: string) {
  try {
    return new URL(value, "http://localhost").pathname;
  } catch {
    return routes.vocabulary;
  }
}

function redirectWithMergedParams(path: string, params: Record<string, string>): never {
  const url = new URL(path, "http://localhost");

  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(key, value);
  });

  redirect(`${url.pathname}${url.search}`);
}
