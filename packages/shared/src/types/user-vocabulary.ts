import type { Vocabulary } from "./vocabulary";

export type UserVocabularyStatus = "new" | "learning" | "remembered" | "review";

export type UserVocabularyState = {
  id: string;
  userId: string;
  vocabularyId: string;
  status: UserVocabularyStatus;
  isSaved: boolean;
  isBookmarked: boolean;
  notebookItemId: string | null;
  savedAt: string;
  updatedAt: string;
  vocabulary?: Vocabulary;
};
