export type NotebookItemType = "word" | "sentence" | "expression" | "note";

export type NotebookSourceType = "vocabulary" | "reading" | "listening" | "manual";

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
  deletedAt: string | null;
};

export type NotebookListQuery = {
  q?: string;
  type?: NotebookItemType;
  sourceType?: NotebookSourceType;
  sourceId?: string;
  tag?: string;
  createdFrom?: string;
  createdTo?: string;
};

export type CreateNotebookItemInput = {
  type: NotebookItemType;
  content: string;
  meaning?: string | null;
  example?: string | null;
  tags?: string[];
  note?: string | null;
};

export type UpdateNotebookItemInput = Partial<CreateNotebookItemInput>;
