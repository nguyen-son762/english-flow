export const difficultyValues = ["beginner", "intermediate", "advanced"] as const;

export type Difficulty = (typeof difficultyValues)[number];

export type VocabularyTopic = {
  id: string;
  name: string;
  slug: string;
  isActive: boolean;
};

export type Vocabulary = {
  id: string;
  topicId: string;
  word: string;
  pronunciation: string | null;
  partOfSpeech: string | null;
  meaningVi: string;
  meaningEn: string | null;
  exampleSentence: string | null;
  exampleTranslation: string | null;
  audioUrl: string | null;
  imageUrl: string | null;
  difficulty: Difficulty;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  topic: VocabularyTopic;
};

export type VocabularyMutationInput = {
  topicId: string;
  word: string;
  meaningVi: string;
  pronunciation?: string | null;
  partOfSpeech?: string | null;
  meaningEn?: string | null;
  exampleSentence?: string | null;
  exampleTranslation?: string | null;
  audioUrl?: string | null;
  imageUrl?: string | null;
  difficulty?: Difficulty;
  isActive?: boolean;
};
