import type { Vocabulary } from "./vocabulary";

export type FlashcardDueItem = {
  scheduleId: string;
  userId: string;
  vocabularyId: string;
  nextReviewAt: string;
  intervalDays: number;
  easeLevel: number;
  vocabulary: Vocabulary;
};
