import type { UserVocabularyState, UserVocabularyStatus } from "@english-flow/shared";
import { apiRequest } from "@/lib/api-client";
import { redirectWithParams } from "@/lib/auth";
import { routes } from "@/lib/routes";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export async function listUserVocabularyStates(topicId?: string) {
  const token = await getApiAccessToken();
  const searchParams = new URLSearchParams();

  if (topicId) {
    searchParams.set("topicId", topicId);
  }

  const query = searchParams.toString();

  return apiRequest<UserVocabularyState[]>(`/user-vocabularies${query ? `?${query}` : ""}`, { token });
}

export async function getUserVocabularyState(vocabularyId: string) {
  const token = await getApiAccessToken();

  return apiRequest<UserVocabularyState | null>(`/user-vocabularies/${vocabularyId}`, { token });
}

export async function saveUserVocabulary(vocabularyId: string) {
  const token = await getApiAccessToken();

  return apiRequest<UserVocabularyState>(`/user-vocabularies/${vocabularyId}/save`, {
    method: "POST",
    token
  });
}

export async function updateUserVocabularyStatus(vocabularyId: string, status: UserVocabularyStatus) {
  const token = await getApiAccessToken();

  return apiRequest<UserVocabularyState>(`/user-vocabularies/${vocabularyId}/status`, {
    body: { status },
    method: "PATCH",
    token
  });
}

async function getApiAccessToken() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { session }
  } = await supabase.auth.getSession();

  if (!session?.access_token) {
    redirectWithParams(routes.login, { next: routes.vocabulary });
  }

  return session.access_token;
}
