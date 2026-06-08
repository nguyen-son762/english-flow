import type { Difficulty } from "./vocabulary";

export type ReadingTopic = {
  id: string;
  name: string;
  slug: string;
  isActive: boolean;
};

export type ReadingProgressSummary = {
  completedAt: string | null;
  score: number | null;
  totalQuestions: number | null;
};

export type ReadingArticle = {
  id: string;
  topicId: string | null;
  title: string;
  slug: string;
  summary: string | null;
  content: string;
  translation: string | null;
  difficulty: Difficulty;
  articleType: string | null;
  estimatedReadingMinutes: number;
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
  topic: ReadingTopic | null;
  progress?: ReadingProgressSummary | null;
};

export type ReadingQuestion = {
  id: string;
  articleId: string;
  prompt: string;
  options: string[];
  correctAnswer?: string;
  explanation?: string | null;
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

export type ReadingQuizQuestion = Omit<ReadingQuestion, "correctAnswer">;

export type ReadingListResponse = {
  items: ReadingArticle[];
  page: number;
  pageSize: number;
  total: number;
};

export type ReadingMutationInput = {
  topicId?: string | null;
  title: string;
  slug?: string;
  summary?: string | null;
  content: string;
  translation?: string | null;
  difficulty?: Difficulty;
  articleType?: string | null;
  estimatedReadingMinutes?: number;
  isActive?: boolean;
  sortOrder?: number;
};

export type ReadingQuestionMutationInput = {
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation?: string | null;
  isActive?: boolean;
  sortOrder?: number;
};

export type ReadingNotebookInput = {
  content: string;
  meaning?: string | null;
  example?: string | null;
  note?: string | null;
};

export type ReadingQuizSubmitInput = {
  answers: Record<string, string>;
};

export type ReadingQuizResult = {
  articleId: string;
  score: number;
  totalQuestions: number;
  completedAt: string;
  results: {
    questionId: string;
    isCorrect: boolean;
    correctAnswer: string;
    selectedAnswer: string | null;
    explanation: string | null;
  }[];
};
