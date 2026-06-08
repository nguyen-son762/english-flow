import type { TopicSummary } from "@english-flow/shared";
import { apiRequest } from "@/lib/api-client";

export async function listActiveTopics() {
  return apiRequest<TopicSummary[]>("/topics");
}
