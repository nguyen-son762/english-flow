import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { Prisma, type NotebookItem, type UserVocabulary, type Vocabulary } from "@prisma/client";
import type { User } from "@supabase/supabase-js";
import { isUUID } from "class-validator";
import type { UserVocabularyState, UserVocabularyStatus } from "@english-flow/shared";
import { PrismaService } from "../../infrastructure/prisma/prisma.service";

type SaveVocabularyInput = {
  user: User;
  vocabularyId: string;
};

type UpdateStatusInput = SaveVocabularyInput & {
  status: UserVocabularyStatus;
};

type ListStatesInput = {
  topicId?: string;
  user: User;
};

@Injectable()
export class UserVocabulariesService {
  constructor(private readonly prisma: PrismaService) {}

  async listStates(input: ListStatesInput): Promise<UserVocabularyState[]> {
    if (input.topicId && !isUUID(input.topicId)) {
      throw new BadRequestException("Invalid topic id.");
    }

    const states = await this.prisma.userVocabulary.findMany({
      orderBy: { updatedAt: "desc" },
      where: {
        userId: input.user.id,
        vocabulary: {
          isActive: true,
          topic: {
            isActive: true,
            ...(input.topicId ? { id: input.topicId } : {})
          }
        }
      }
    });
    const vocabularyIds = states.map((state) => state.vocabularyId);
    const notebookItems = vocabularyIds.length
      ? await this.prisma.notebookItem.findMany({
          select: {
            id: true,
            sourceId: true
          },
          where: {
            deletedAt: null,
            sourceId: { in: vocabularyIds },
            sourceType: "vocabulary",
            userId: input.user.id
          }
        })
      : [];
    const notebookItemByVocabularyId = new Map(
      notebookItems
        .filter((item) => item.sourceId)
        .map((item) => [item.sourceId as string, item.id])
    );

    return states.map((state) =>
      mapState({
        notebookItemId: notebookItemByVocabularyId.get(state.vocabularyId) ?? null,
        state
      })
    );
  }

  async getState(input: SaveVocabularyInput): Promise<UserVocabularyState | null> {
    const { user, vocabularyId } = input;

    this.ensureVocabularyId(vocabularyId);

    const state = await this.prisma.userVocabulary.findUnique({
      where: {
        userId_vocabularyId: {
          userId: user.id,
          vocabularyId
        }
      }
    });

    if (!state) {
      return null;
    }

    const notebookItem = await this.findNotebookItem({
      userId: user.id,
      vocabularyId
    });

    return mapState({
      notebookItemId: notebookItem?.id ?? null,
      state
    });
  }

  async saveVocabulary(input: SaveVocabularyInput): Promise<UserVocabularyState> {
    const { user, vocabularyId } = input;

    this.ensureVocabularyId(vocabularyId);

    try {
      const result = await this.prisma.$transaction(async (tx) => {
        const vocabulary = await tx.vocabulary.findFirst({
          include: { topic: true },
          where: {
            id: vocabularyId,
            isActive: true,
            topic: { isActive: true }
          }
        });

        if (!vocabulary) {
          throw new NotFoundException("Vocabulary not found.");
        }

        await ensureUserProfile(tx, user);

        const state = await tx.userVocabulary.upsert({
          create: {
            isBookmarked: true,
            status: "learning",
            userId: user.id,
            vocabularyId
          },
          update: {
            isBookmarked: true
          },
          where: {
            userId_vocabularyId: {
              userId: user.id,
              vocabularyId
            }
          }
        });

        const notebookItem = await upsertNotebookItem({
          tx,
          userId: user.id,
          vocabulary
        });

        return {
          notebookItemId: notebookItem.id,
          state
        };
      });

      return mapState(result);
    } catch (error) {
      throw mapSaveError(error);
    }
  }

  async updateStatus(input: UpdateStatusInput): Promise<UserVocabularyState> {
    const { status, user, vocabularyId } = input;

    this.ensureVocabularyId(vocabularyId);

    const currentState = await this.prisma.userVocabulary.findUnique({
      where: {
        userId_vocabularyId: {
          userId: user.id,
          vocabularyId
        }
      }
    });

    if (!currentState) {
      throw new NotFoundException("User vocabulary not found.");
    }

    const state = await this.prisma.userVocabulary.update({
      data: {
        learnedAt: status === "remembered" && !currentState.learnedAt ? new Date() : undefined,
        status
      },
      where: {
        userId_vocabularyId: {
          userId: user.id,
          vocabularyId
        }
      }
    });

    const notebookItem = await this.findNotebookItem({
      userId: user.id,
      vocabularyId
    });

    return mapState({
      notebookItemId: notebookItem?.id ?? null,
      state
    });
  }

  private ensureVocabularyId(vocabularyId: string): void {
    if (!isUUID(vocabularyId)) {
      throw new BadRequestException("Invalid vocabulary id.");
    }
  }

  private async findNotebookItem(input: { userId: string; vocabularyId: string }): Promise<NotebookItem | null> {
    return this.prisma.notebookItem.findFirst({
      where: {
        deletedAt: null,
        sourceId: input.vocabularyId,
        sourceType: "vocabulary",
        userId: input.userId
      }
    });
  }
}

async function ensureUserProfile(tx: Prisma.TransactionClient, user: User): Promise<void> {
  const email = user.email ?? `${user.id}@supabase.local`;
  const name = typeof user.user_metadata?.name === "string" ? user.user_metadata.name : email;
  const avatarUrl = typeof user.user_metadata?.avatar_url === "string" ? user.user_metadata.avatar_url : null;

  await tx.userProfile.upsert({
    create: {
      avatarUrl,
      email,
      id: user.id,
      name,
      role: "learner",
      status: "active"
    },
    update: {
      avatarUrl,
      email,
      name
    },
    where: { id: user.id }
  });
}

async function upsertNotebookItem(input: {
  tx: Prisma.TransactionClient;
  userId: string;
  vocabulary: Vocabulary;
}): Promise<NotebookItem> {
  const existing = await input.tx.notebookItem.findFirst({
    where: {
      sourceId: input.vocabulary.id,
      sourceType: "vocabulary",
      userId: input.userId
    }
  });

  const data = {
    content: input.vocabulary.word,
    deletedAt: null,
    example: input.vocabulary.exampleSentence,
    meaning: input.vocabulary.meaningVi,
    sourceId: input.vocabulary.id,
    sourceType: "vocabulary" as const,
    type: "word" as const,
    userId: input.userId
  };

  if (existing) {
    return input.tx.notebookItem.update({
      data,
      where: { id: existing.id }
    });
  }

  return input.tx.notebookItem.create({ data });
}

function mapState(input: { notebookItemId: string | null; state: UserVocabulary }): UserVocabularyState {
  return {
    id: input.state.id,
    isBookmarked: input.state.isBookmarked,
    isSaved: input.state.isBookmarked,
    notebookItemId: input.notebookItemId,
    savedAt: input.state.createdAt.toISOString(),
    status: input.state.status,
    updatedAt: input.state.updatedAt.toISOString(),
    userId: input.state.userId,
    vocabularyId: input.state.vocabularyId
  };
}

function mapSaveError(error: unknown): never {
  if (error instanceof BadRequestException || error instanceof NotFoundException) {
    throw error;
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2003") {
      throw new NotFoundException("Vocabulary not found.");
    }
  }

  throw error;
}
