export type NotebookItemType = "expression" | "note" | "sentence" | "word";
export type NotebookSourceType = "listening" | "manual" | "reading" | "vocabulary";

export type NotebookItem = {
  id: string;
  userId: string;
  type: NotebookItemType;
  content: string;
  meaning: string | null;
  example: string | null;
  sourceType: NotebookSourceType;
  sourceId: string | null;
  tags: string[];
  note: string | null;
  createdAt: string;
  updatedAt: string;
};

export type NotebookListFilters = {
  createdFrom?: string;
  createdTo?: string;
  q?: string;
  sourceType?: NotebookSourceType | "all";
  tag?: string;
  type?: NotebookItemType | "all";
};

export type NotebookMutationInput = {
  content: string;
  example?: string | null;
  meaning?: string | null;
  note?: string | null;
  tags?: string[];
  type: NotebookItemType;
};

export const notebookItemTypes: NotebookItemType[] = ["word", "sentence", "expression", "note"];
export const notebookSourceTypes: NotebookSourceType[] = ["manual", "vocabulary", "reading", "listening"];
