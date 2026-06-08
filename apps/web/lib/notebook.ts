import { apiRequest } from "@/lib/api-client";
import { redirectWithParams } from "@/lib/auth";
import type { NotebookItem, NotebookListFilters, NotebookMutationInput } from "@/lib/notebook-types";
import { routes } from "@/lib/routes";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export async function listNotebookItems(filters: NotebookListFilters = {}) {
  const token = await getApiAccessToken();
  const searchParams = new URLSearchParams();

  appendParam(searchParams, "q", filters.q);
  appendParam(searchParams, "tag", filters.tag);
  appendParam(searchParams, "createdFrom", filters.createdFrom);
  appendParam(searchParams, "createdTo", filters.createdTo);

  if (filters.type && filters.type !== "all") {
    searchParams.set("type", filters.type);
  }

  if (filters.sourceType && filters.sourceType !== "all") {
    searchParams.set("sourceType", filters.sourceType);
  }

  const query = searchParams.toString();

  return apiRequest<NotebookItem[]>(`/notebook${query ? `?${query}` : ""}`, { token });
}

export async function createNotebookItem(input: NotebookMutationInput) {
  const token = await getApiAccessToken();

  return apiRequest<NotebookItem>("/notebook", {
    body: input,
    method: "POST",
    token
  });
}

export async function updateNotebookItem(itemId: string, input: NotebookMutationInput) {
  const token = await getApiAccessToken();

  return apiRequest<NotebookItem>(`/notebook/${itemId}`, {
    body: input,
    method: "PATCH",
    token
  });
}

export async function deleteNotebookItem(itemId: string) {
  const token = await getApiAccessToken();

  return apiRequest<{ deleted: boolean; id: string }>(`/notebook/${itemId}`, {
    method: "DELETE",
    token
  });
}

function appendParam(searchParams: URLSearchParams, key: string, value: string | undefined) {
  const normalized = value?.trim();

  if (normalized) {
    searchParams.set(key, normalized);
  }
}

async function getApiAccessToken() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { session }
  } = await supabase.auth.getSession();

  if (!session?.access_token) {
    redirectWithParams(routes.login, { next: routes.notebook });
  }

  return session.access_token;
}
