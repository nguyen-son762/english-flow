import type { Vocabulary, VocabularyMutationInput } from "@english-flow/shared";
import { apiRequest } from "@/lib/api-client";
import { redirectWithParams } from "@/lib/auth";
import { routes } from "@/lib/routes";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export async function listAdminVocabularies() {
  const token = await getApiAccessToken();

  return apiRequest<Vocabulary[]>("/admin/vocabularies", { token });
}

export async function createAdminVocabulary(input: VocabularyMutationInput) {
  const token = await getApiAccessToken();

  return apiRequest<Vocabulary>("/admin/vocabularies", {
    body: input,
    method: "POST",
    token
  });
}

export async function updateAdminVocabulary(id: string, input: VocabularyMutationInput) {
  const token = await getApiAccessToken();

  return apiRequest<Vocabulary>(`/admin/vocabularies/${id}`, {
    body: input,
    method: "PATCH",
    token
  });
}

export async function hideAdminVocabulary(id: string) {
  const token = await getApiAccessToken();

  return apiRequest<Vocabulary>(`/admin/vocabularies/${id}`, {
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
    redirectWithParams(routes.login, { next: routes.adminVocabularies });
  }

  return session.access_token;
}
