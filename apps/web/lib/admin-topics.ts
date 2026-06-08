import type { Topic, TopicMutationInput } from "@english-flow/shared";
import { apiRequest } from "@/lib/api-client";
import { redirectWithParams } from "@/lib/auth";
import { routes } from "@/lib/routes";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export async function listAdminTopics() {
  const token = await getApiAccessToken();

  return apiRequest<Topic[]>("/admin/topics", { token });
}

export async function createAdminTopic(input: TopicMutationInput) {
  const token = await getApiAccessToken();

  return apiRequest<Topic>("/admin/topics", {
    body: input,
    method: "POST",
    token
  });
}

export async function updateAdminTopic(id: string, input: TopicMutationInput) {
  const token = await getApiAccessToken();

  return apiRequest<Topic>(`/admin/topics/${id}`, {
    body: input,
    method: "PATCH",
    token
  });
}

export async function hideAdminTopic(id: string) {
  const token = await getApiAccessToken();

  return apiRequest<Topic>(`/admin/topics/${id}`, {
    method: "DELETE",
    token
  });
}

async function getApiAccessToken() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { session }
  } = await supabase.auth.getSession();

  if (!session?.access_token) {
    redirectWithParams(routes.login, { next: routes.adminTopics });
  }

  return session.access_token;
}
