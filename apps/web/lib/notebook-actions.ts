"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { ApiRequestError } from "@/lib/api-client";
import {
  createNotebookItem,
  deleteNotebookItem,
  updateNotebookItem
} from "@/lib/notebook";
import {
  notebookItemTypes,
  type NotebookItemType
} from "@/lib/notebook-types";
import { routes } from "@/lib/routes";

export async function createNotebookItemAction(returnTo: string, formData: FormData) {
  const redirectPath = safeLocalPath(returnTo);
  const input = notebookInputFromForm(formData);

  if (!input.ok) {
    redirectWithMergedParams(redirectPath, { error: input.error });
  }

  try {
    await createNotebookItem(input.value);
  } catch (error) {
    redirectWithMergedParams(redirectPath, { error: notebookMutationErrorCode(error) });
  }

  revalidatePath(routes.notebook);
  redirectWithMergedParams(redirectPath, { message: "notebook_created" });
}

export async function updateNotebookItemAction(itemId: string, returnTo: string, formData: FormData) {
  const redirectPath = safeLocalPath(returnTo);
  const input = notebookInputFromForm(formData);

  if (!input.ok) {
    redirectWithMergedParams(redirectPath, { error: input.error });
  }

  try {
    await updateNotebookItem(itemId, input.value);
  } catch (error) {
    redirectWithMergedParams(redirectPath, { error: notebookMutationErrorCode(error) });
  }

  revalidatePath(routes.notebook);
  redirectWithMergedParams(redirectPath, { message: "notebook_updated" });
}

export async function deleteNotebookItemAction(itemId: string, returnTo: string) {
  const redirectPath = safeLocalPath(returnTo);

  try {
    await deleteNotebookItem(itemId);
  } catch (error) {
    redirectWithMergedParams(redirectPath, { error: notebookMutationErrorCode(error) });
  }

  revalidatePath(routes.notebook);
  redirectWithMergedParams(redirectPath, { message: "notebook_deleted" });
}

function notebookInputFromForm(formData: FormData):
  | {
      ok: true;
      value: {
        content: string;
        example: string | null;
        meaning: string | null;
        note: string | null;
        tags: string[];
        type: NotebookItemType;
      };
    }
  | { error: string; ok: false } {
  const type = formData.get("type");
  const content = textValue(formData.get("content"));

  if (!isNotebookItemType(type)) {
    return { error: "notebook_type_invalid", ok: false };
  }

  if (!content) {
    return { error: "notebook_content_required", ok: false };
  }

  return {
    ok: true,
    value: {
      content,
      example: nullableTextValue(formData.get("example")),
      meaning: nullableTextValue(formData.get("meaning")),
      note: nullableTextValue(formData.get("note")),
      tags: tagsValue(formData.get("tags")),
      type
    }
  };
}

function notebookMutationErrorCode(error: unknown) {
  if (error instanceof ApiRequestError) {
    if (error.status === 401 || error.status === 403) {
      return "notebook_forbidden";
    }

    if (error.status === 404) {
      return "notebook_api_missing";
    }

    if (error.status === 400 || error.status === 409) {
      return "notebook_validation_failed";
    }
  }

  return "notebook_action_failed";
}

function isNotebookItemType(value: FormDataEntryValue | null): value is NotebookItemType {
  return typeof value === "string" && notebookItemTypes.includes(value as NotebookItemType);
}

function nullableTextValue(value: FormDataEntryValue | null) {
  return textValue(value) || null;
}

function textValue(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

function tagsValue(value: FormDataEntryValue | null) {
  if (typeof value !== "string") {
    return [];
  }

  return Array.from(
    new Set(
      value
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean)
    )
  );
}

function safeLocalPath(value: string) {
  if (!value.startsWith("/") || value.startsWith("//")) {
    return routes.notebook;
  }

  return value;
}

function redirectWithMergedParams(path: string, params: Record<string, string>): never {
  const url = new URL(path, "http://localhost");

  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(key, value);
  });

  redirect(`${url.pathname}${url.search}`);
}
