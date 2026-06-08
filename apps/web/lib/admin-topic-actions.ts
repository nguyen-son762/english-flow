"use server";

import type { TopicMutationInput } from "@english-flow/shared";
import { revalidatePath } from "next/cache";
import { redirectWithParams } from "@/lib/auth";
import { ApiRequestError } from "@/lib/api-client";
import { createAdminTopic, hideAdminTopic, updateAdminTopic } from "@/lib/admin-topics";
import { routes } from "@/lib/routes";

export async function createTopicAction(formData: FormData) {
  const input = parseTopicForm(formData);

  if ("error" in input) {
    redirectWithParams(routes.adminTopics, { error: input.error });
  }

  try {
    await createAdminTopic(input);
  } catch (error) {
    redirectWithParams(routes.adminTopics, { error: topicErrorCode(error) });
  }

  revalidatePath(routes.adminTopics);
  redirectWithParams(routes.adminTopics, { message: "topic_created" });
}

export async function updateTopicAction(id: string, formData: FormData) {
  const input = parseTopicForm(formData);

  if ("error" in input) {
    redirectWithParams(routes.adminTopics, { error: input.error });
  }

  try {
    await updateAdminTopic(id, input);
  } catch (error) {
    redirectWithParams(routes.adminTopics, { error: topicErrorCode(error) });
  }

  revalidatePath(routes.adminTopics);
  redirectWithParams(routes.adminTopics, { message: "topic_updated" });
}

export async function hideTopicAction(id: string) {
  try {
    await hideAdminTopic(id);
  } catch (error) {
    redirectWithParams(routes.adminTopics, { error: topicErrorCode(error) });
  }

  revalidatePath(routes.adminTopics);
  redirectWithParams(routes.adminTopics, { message: "topic_hidden" });
}

function parseTopicForm(formData: FormData): TopicMutationInput | { error: string } {
  const name = textValue(formData, "name");
  const slug = textValue(formData, "slug");
  const description = nullableTextValue(formData, "description");
  const imageUrl = nullableTextValue(formData, "imageUrl");
  const sortOrder = numberValue(formData, "sortOrder");

  if (!name || name.length < 2) {
    return { error: "topic_name_required" };
  }

  if (slug && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return { error: "topic_slug_invalid" };
  }

  if (sortOrder === null) {
    return { error: "topic_sort_order_invalid" };
  }

  return {
    description,
    imageUrl,
    isActive: formData.get("isActive") === "on",
    name,
    slug: slug || undefined,
    sortOrder
  };
}

function textValue(formData: FormData, key: string) {
  const value = formData.get(key);

  if (typeof value !== "string") {
    return undefined;
  }

  const trimmed = value.trim();

  return trimmed.length ? trimmed : undefined;
}

function nullableTextValue(formData: FormData, key: string) {
  const value = formData.get(key);

  if (typeof value !== "string") {
    return undefined;
  }

  const trimmed = value.trim();

  return trimmed.length ? trimmed : null;
}

function numberValue(formData: FormData, key: string) {
  const value = formData.get(key);

  if (typeof value !== "string" || !value.trim()) {
    return 0;
  }

  const parsed = Number(value);

  if (!Number.isInteger(parsed) || parsed < 0 || parsed > 100000) {
    return null;
  }

  return parsed;
}

function topicErrorCode(error: unknown) {
  if (error instanceof ApiRequestError) {
    if (error.status === 409) {
      return "topic_slug_duplicate";
    }

    if (error.status === 401 || error.status === 403) {
      return "topic_forbidden";
    }

    if (error.status === 404) {
      return "topic_not_found";
    }
  }

  return "topic_save_failed";
}
