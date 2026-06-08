import type { Vocabulary } from "@english-flow/shared";
import { apiRequest } from "@/lib/api-client";

export async function listActiveVocabularies(topicId?: string) {
  const searchParams = new URLSearchParams();

  if (topicId) {
    searchParams.set("topicId", topicId);
  }

  const query = searchParams.toString();

  return apiRequest<Vocabulary[]>(`/vocabularies${query ? `?${query}` : ""}`);
}
