import { BadRequestException, ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import {
  Difficulty,
  Prisma,
  type NotebookItem,
  type ReadingProgress,
  type ReadingQuestion,
  type UserProfile
} from "@prisma/client";
import type { User } from "@supabase/supabase-js";
import { isUUID } from "class-validator";
import type {
  ReadingArticle,
  ReadingListResponse,
  ReadingProgressSummary,
  ReadingQuestion as SharedReadingQuestion,
  ReadingQuizQuestion,
  ReadingQuizResult
} from "@english-flow/shared";
import { PrismaService } from "../../infrastructure/prisma/prisma.service";
import type { CreateReadingArticleDto } from "./dto/create-reading-article.dto";
import type { CreateReadingQuestionDto } from "./dto/create-reading-question.dto";
import type { SaveReadingNoteDto } from "./dto/save-reading-note.dto";
import type { SubmitReadingQuizDto } from "./dto/submit-reading-quiz.dto";
import type { UpdateReadingArticleDto } from "./dto/update-reading-article.dto";
import type { UpdateReadingQuestionDto } from "./dto/update-reading-question.dto";

type ArticleWithTopic = Prisma.ReadingArticleGetPayload<{ include: { topic: true } }>;
type ArticleWithTopicAndProgress = Prisma.ReadingArticleGetPayload<{
  include: { progress: true; topic: true };
}>;
type ProgressRecord = ReadingProgress;
type ReadingQuestionRecord = ReadingQuestion;
type ListReadingsInput = {
  completed?: string;
  difficulty?: string;
  page?: string;
  pageSize?: string;
  topicId?: string;
  type?: string;
  user: User;
};
type TransactionClient = Prisma.TransactionClient;

@Injectable()
export class ReadingsService {
  constructor(private readonly prisma: PrismaService) {}

  async listReadings(input: ListReadingsInput): Promise<ReadingListResponse> {
    const pagination = parsePagination(input.page, input.pageSize);
    const where = buildLearnerReadingWhere(input);

    const [items, total] = await Promise.all([
      this.prisma.readingArticle.findMany({
        include: {
          progress: { where: { userId: input.user.id } },
          topic: true
        },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
        skip: (pagination.page - 1) * pagination.pageSize,
        take: pagination.pageSize,
        where
      }),
      this.prisma.readingArticle.count({ where })
    ]);

    return {
      items: items.map((item) => mapArticle(item, item.progress[0] ?? null)),
      page: pagination.page,
      pageSize: pagination.pageSize,
      total
    };
  }

  async getReading(id: string, user: User): Promise<ReadingArticle> {
    assertUuid(id, "Invalid reading id.");

    const article = await this.prisma.readingArticle.findFirst({
      include: {
        progress: { where: { userId: user.id } },
        topic: true
      },
      where: {
        id,
        isActive: true
      }
    });

    if (!article) {
      throw new NotFoundException("Reading article not found.");
    }

    return mapArticle(article, article.progress[0] ?? null);
  }

  async getReadingQuiz(id: string): Promise<ReadingQuizQuestion[]> {
    await this.ensureActiveArticle(id);

    const questions = await this.prisma.readingQuestion.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      where: {
        articleId: id,
        isActive: true
      }
    });

    return questions.map(mapQuizQuestion);
  }

  async saveReadingNote(id: string, dto: SaveReadingNoteDto, user: User): Promise<NotebookItem> {
    await this.ensureActiveArticle(id);

    return this.prisma.$transaction(async (tx) => {
      await ensureUserProfile(tx, user);

      return tx.notebookItem.create({
        data: {
          content: dto.content,
          example: nullableText(dto.example),
          meaning: nullableText(dto.meaning),
          note: nullableText(dto.note),
          sourceId: id,
          sourceType: "reading",
          tags: Prisma.JsonNull,
          type: "note",
          userId: user.id
        }
      });
    });
  }

  async completeReading(id: string, user: User): Promise<ReadingProgressSummary> {
    await this.ensureActiveArticle(id);

    return this.prisma.$transaction(async (tx) => {
      await ensureUserProfile(tx, user);

      const existing = await tx.readingProgress.findUnique({
        where: { userId_articleId: { articleId: id, userId: user.id } }
      });
      const completedAt = existing?.completedAt ?? new Date();
      const progress = await tx.readingProgress.upsert({
        create: {
          articleId: id,
          completedAt,
          userId: user.id
        },
        update: { completedAt },
        where: { userId_articleId: { articleId: id, userId: user.id } }
      });

      if (!existing?.completedAt) {
        await incrementReadingCounters(tx, user.id);
      }

      return mapProgress(progress);
    });
  }

  async submitQuiz(id: string, dto: SubmitReadingQuizDto, user: User): Promise<ReadingQuizResult> {
    await this.ensureActiveArticle(id);

    const questions = await this.prisma.readingQuestion.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      where: {
        articleId: id,
        isActive: true
      }
    });

    if (!questions.length) {
      throw new BadRequestException("Reading quiz has no active questions.");
    }

    const results = questions.map((question) => {
      const selectedAnswer = dto.answers[question.id]?.trim() || null;
      const isCorrect = selectedAnswer === question.correctAnswer;

      return {
        correctAnswer: question.correctAnswer,
        explanation: question.explanation,
        isCorrect,
        questionId: question.id,
        selectedAnswer
      };
    });
    const score = results.filter((result) => result.isCorrect).length;
    const completedAt = new Date();

    await this.prisma.$transaction(async (tx) => {
      await ensureUserProfile(tx, user);
      await tx.readingProgress.upsert({
        create: {
          articleId: id,
          completedAt,
          score,
          totalQuestions: questions.length,
          userId: user.id
        },
        update: {
          completedAt,
          score,
          totalQuestions: questions.length
        },
        where: { userId_articleId: { articleId: id, userId: user.id } }
      });
    });

    return {
      articleId: id,
      completedAt: completedAt.toISOString(),
      results,
      score,
      totalQuestions: questions.length
    };
  }

  async listAdminReadings(): Promise<ReadingArticle[]> {
    const articles = await this.prisma.readingArticle.findMany({
      include: { topic: true },
      orderBy: [{ isActive: "desc" }, { sortOrder: "asc" }, { title: "asc" }]
    });

    return articles.map((article) => mapArticle(article, null));
  }

  async createReading(dto: CreateReadingArticleDto, adminId: string): Promise<ReadingArticle> {
    if (dto.topicId) {
      await this.ensureTopicExists(dto.topicId);
    }

    try {
      const article = await this.prisma.readingArticle.create({
        data: {
          articleType: nullableText(dto.articleType),
          content: dto.content,
          difficulty: dto.difficulty ?? "beginner",
          estimatedReadingMinutes: dto.estimatedReadingMinutes ?? 5,
          isActive: dto.isActive ?? true,
          slug: dto.slug ?? slugify(dto.title),
          sortOrder: dto.sortOrder ?? 0,
          summary: nullableText(dto.summary),
          title: dto.title,
          topicId: dto.topicId ?? null,
          translation: nullableText(dto.translation)
        },
        include: { topic: true }
      });

      this.logAdminMutation("create", article.id, adminId);

      return mapArticle(article, null);
    } catch (error) {
      throw mapPrismaReadingError(error);
    }
  }

  async updateReading(id: string, dto: UpdateReadingArticleDto, adminId: string): Promise<ReadingArticle> {
    assertUuid(id, "Invalid reading id.");

    if (dto.topicId) {
      await this.ensureTopicExists(dto.topicId);
    }

    try {
      const article = await this.prisma.readingArticle.update({
        data: buildArticleUpdateData(dto),
        include: { topic: true },
        where: { id }
      });

      this.logAdminMutation("update", article.id, adminId);

      return mapArticle(article, null);
    } catch (error) {
      throw mapPrismaReadingError(error);
    }
  }

  async hideReading(id: string, adminId: string): Promise<ReadingArticle> {
    assertUuid(id, "Invalid reading id.");

    try {
      const article = await this.prisma.readingArticle.update({
        data: { isActive: false },
        include: { topic: true },
        where: { id }
      });

      this.logAdminMutation("hide", article.id, adminId);

      return mapArticle(article, null);
    } catch (error) {
      throw mapPrismaReadingError(error);
    }
  }

  async listAdminQuestions(articleId: string): Promise<SharedReadingQuestion[]> {
    assertUuid(articleId, "Invalid reading id.");
    await this.ensureArticleExists(articleId);

    const questions = await this.prisma.readingQuestion.findMany({
      orderBy: [{ isActive: "desc" }, { sortOrder: "asc" }, { createdAt: "asc" }],
      where: { articleId }
    });

    return questions.map(mapAdminQuestion);
  }

  async createQuestion(
    articleId: string,
    dto: CreateReadingQuestionDto,
    adminId: string
  ): Promise<SharedReadingQuestion> {
    assertUuid(articleId, "Invalid reading id.");
    await this.ensureArticleExists(articleId);
    validateCorrectAnswer(dto.options, dto.correctAnswer);

    const question = await this.prisma.readingQuestion.create({
      data: {
        articleId,
        correctAnswer: dto.correctAnswer,
        explanation: nullableText(dto.explanation),
        isActive: dto.isActive ?? true,
        options: dto.options,
        prompt: dto.prompt,
        sortOrder: dto.sortOrder ?? 0
      }
    });

    this.logAdminQuestionMutation("create", question.id, adminId);

    return mapAdminQuestion(question);
  }

  async updateQuestion(
    questionId: string,
    dto: UpdateReadingQuestionDto,
    adminId: string
  ): Promise<SharedReadingQuestion> {
    assertUuid(questionId, "Invalid question id.");

    const existing = await this.prisma.readingQuestion.findUnique({ where: { id: questionId } });

    if (!existing) {
      throw new NotFoundException("Reading question not found.");
    }

    const nextOptions = dto.options ?? jsonToStringArray(existing.options);
    const nextCorrectAnswer = dto.correctAnswer ?? existing.correctAnswer;
    validateCorrectAnswer(nextOptions, nextCorrectAnswer);

    const question = await this.prisma.readingQuestion.update({
      data: buildQuestionUpdateData(dto),
      where: { id: questionId }
    });

    this.logAdminQuestionMutation("update", question.id, adminId);

    return mapAdminQuestion(question);
  }

  async hideQuestion(questionId: string, adminId: string): Promise<SharedReadingQuestion> {
    assertUuid(questionId, "Invalid question id.");

    try {
      const question = await this.prisma.readingQuestion.update({
        data: { isActive: false },
        where: { id: questionId }
      });

      this.logAdminQuestionMutation("hide", question.id, adminId);

      return mapAdminQuestion(question);
    } catch (error) {
      throw mapPrismaReadingError(error);
    }
  }

  private async ensureActiveArticle(id: string): Promise<ArticleWithTopic> {
    assertUuid(id, "Invalid reading id.");

    const article = await this.prisma.readingArticle.findFirst({
      include: { topic: true },
      where: { id, isActive: true }
    });

    if (!article) {
      throw new NotFoundException("Reading article not found.");
    }

    return article;
  }

  private async ensureArticleExists(id: string): Promise<void> {
    const article = await this.prisma.readingArticle.findUnique({
      select: { id: true },
      where: { id }
    });

    if (!article) {
      throw new NotFoundException("Reading article not found.");
    }
  }

  private async ensureTopicExists(topicId: string): Promise<void> {
    const topic = await this.prisma.topic.findUnique({
      select: { id: true },
      where: { id: topicId }
    });

    if (!topic) {
      throw new NotFoundException("Topic not found.");
    }
  }

  private logAdminMutation(action: "create" | "hide" | "update", readingId: string, adminId: string): void {
    console.info("admin.reading.mutation", { action, adminId, readingId });
  }

  private logAdminQuestionMutation(action: "create" | "hide" | "update", questionId: string, adminId: string): void {
    console.info("admin.reading_question.mutation", { action, adminId, questionId });
  }
}

function buildLearnerReadingWhere(input: ListReadingsInput): Prisma.ReadingArticleWhereInput {
  const where: Prisma.ReadingArticleWhereInput = { isActive: true };

  if (input.topicId) {
    assertUuid(input.topicId, "Invalid topic id.");
    where.topicId = input.topicId;
  }

  if (input.difficulty) {
    if (!Object.values(Difficulty).includes(input.difficulty as Difficulty)) {
      throw new BadRequestException("Invalid difficulty.");
    }

    where.difficulty = input.difficulty as Difficulty;
  }

  if (input.type) {
    where.articleType = input.type.trim();
  }

  if (input.completed !== undefined) {
    const completed = parseCompleted(input.completed);
    where.progress = completed
      ? { some: { completedAt: { not: null }, userId: input.user.id } }
      : { none: { completedAt: { not: null }, userId: input.user.id } };
  }

  return where;
}

function buildArticleUpdateData(dto: UpdateReadingArticleDto): Prisma.ReadingArticleUpdateInput {
  const data: Prisma.ReadingArticleUpdateInput = {};

  setArticleIfDefined(data, "articleType", nullableText(dto.articleType));
  setArticleIfDefined(data, "content", dto.content);
  setArticleIfDefined(data, "difficulty", dto.difficulty);
  setArticleIfDefined(data, "estimatedReadingMinutes", dto.estimatedReadingMinutes);
  setArticleIfDefined(data, "isActive", dto.isActive);
  setArticleIfDefined(data, "slug", dto.slug);
  setArticleIfDefined(data, "sortOrder", dto.sortOrder);
  setArticleIfDefined(data, "summary", nullableText(dto.summary));
  setArticleIfDefined(data, "title", dto.title);
  setArticleIfDefined(
    data,
    "topic",
    dto.topicId === undefined ? undefined : dto.topicId ? { connect: { id: dto.topicId } } : { disconnect: true }
  );
  setArticleIfDefined(data, "translation", nullableText(dto.translation));

  return data;
}

function buildQuestionUpdateData(dto: UpdateReadingQuestionDto): Prisma.ReadingQuestionUpdateInput {
  const data: Prisma.ReadingQuestionUpdateInput = {};

  setQuestionIfDefined(data, "correctAnswer", dto.correctAnswer);
  setQuestionIfDefined(data, "explanation", nullableText(dto.explanation));
  setQuestionIfDefined(data, "isActive", dto.isActive);
  setQuestionIfDefined(data, "options", dto.options);
  setQuestionIfDefined(data, "prompt", dto.prompt);
  setQuestionIfDefined(data, "sortOrder", dto.sortOrder);

  return data;
}

function setArticleIfDefined<T extends keyof Prisma.ReadingArticleUpdateInput>(
  data: Prisma.ReadingArticleUpdateInput,
  key: T,
  value: Prisma.ReadingArticleUpdateInput[T] | undefined
): void {
  if (value !== undefined) {
    data[key] = value;
  }
}

function setQuestionIfDefined<T extends keyof Prisma.ReadingQuestionUpdateInput>(
  data: Prisma.ReadingQuestionUpdateInput,
  key: T,
  value: Prisma.ReadingQuestionUpdateInput[T] | undefined
): void {
  if (value !== undefined) {
    data[key] = value;
  }
}

async function ensureUserProfile(tx: TransactionClient, user: User): Promise<UserProfile> {
  const email = user.email ?? `${user.id}@supabase.local`;
  const metadataName = user.user_metadata?.name;
  const name = typeof metadataName === "string" && metadataName.trim().length ? metadataName.trim() : email;
  const metadataAvatarUrl = user.user_metadata?.avatar_url;
  const avatarUrl = typeof metadataAvatarUrl === "string" && metadataAvatarUrl.trim().length ? metadataAvatarUrl : null;

  return tx.userProfile.upsert({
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

async function incrementReadingCounters(tx: TransactionClient, userId: string): Promise<void> {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  await tx.dailyProgress.upsert({
    create: {
      date: today,
      readingsCompleted: 1,
      userId
    },
    update: {
      readingsCompleted: { increment: 1 }
    },
    where: { userId_date: { date: today, userId } }
  });

  const challenge = await tx.dailyChallenge.findUnique({
    where: {
      userId_date_taskType: {
        date: today,
        taskType: "reading",
        userId
      }
    }
  });

  if (!challenge || challenge.isCompleted) {
    return;
  }

  const completedCount = Math.min(challenge.completedCount + 1, challenge.targetCount);
  await tx.dailyChallenge.update({
    data: {
      completedCount,
      isCompleted: completedCount >= challenge.targetCount
    },
    where: { id: challenge.id }
  });
}

function mapArticle(article: ArticleWithTopic | ArticleWithTopicAndProgress, progress: ProgressRecord | null): ReadingArticle {
  return {
    articleType: article.articleType,
    content: article.content,
    createdAt: article.createdAt.toISOString(),
    difficulty: article.difficulty,
    estimatedReadingMinutes: article.estimatedReadingMinutes,
    id: article.id,
    isActive: article.isActive,
    progress: progress ? mapProgress(progress) : null,
    slug: article.slug,
    sortOrder: article.sortOrder,
    summary: article.summary,
    title: article.title,
    topic: article.topic
      ? {
          id: article.topic.id,
          isActive: article.topic.isActive,
          name: article.topic.name,
          slug: article.topic.slug
        }
      : null,
    topicId: article.topicId,
    translation: article.translation,
    updatedAt: article.updatedAt.toISOString()
  };
}

function mapProgress(progress: ProgressRecord): ReadingProgressSummary {
  return {
    completedAt: progress.completedAt?.toISOString() ?? null,
    score: progress.score,
    totalQuestions: progress.totalQuestions
  };
}

function mapQuizQuestion(question: ReadingQuestionRecord): ReadingQuizQuestion {
  const { correctAnswer: _correctAnswer, ...mapped } = mapAdminQuestion(question);

  return mapped;
}

function mapAdminQuestion(question: ReadingQuestionRecord): SharedReadingQuestion {
  return {
    articleId: question.articleId,
    correctAnswer: question.correctAnswer,
    createdAt: question.createdAt.toISOString(),
    explanation: question.explanation,
    id: question.id,
    isActive: question.isActive,
    options: jsonToStringArray(question.options),
    prompt: question.prompt,
    sortOrder: question.sortOrder,
    updatedAt: question.updatedAt.toISOString()
  };
}

function jsonToStringArray(value: Prisma.JsonValue): string[] {
  if (!Array.isArray(value) || !value.every((item) => typeof item === "string")) {
    return [];
  }

  return value;
}

function nullableText(value: string | null | undefined): string | null | undefined {
  if (value === undefined) {
    return undefined;
  }

  if (value === null) {
    return null;
  }

  const trimmed = value.trim();

  return trimmed.length ? trimmed : null;
}

function parsePagination(pageValue?: string, pageSizeValue?: string): { page: number; pageSize: number } {
  const page = pageValue ? Number(pageValue) : 1;
  const pageSize = pageSizeValue ? Number(pageSizeValue) : 20;

  if (!Number.isInteger(page) || page < 1) {
    throw new BadRequestException("Invalid page.");
  }

  if (!Number.isInteger(pageSize) || pageSize < 1 || pageSize > 50) {
    throw new BadRequestException("Invalid page size.");
  }

  return { page, pageSize };
}

function parseCompleted(value: string): boolean {
  if (value === "true") {
    return true;
  }

  if (value === "false") {
    return false;
  }

  throw new BadRequestException("Invalid completed filter.");
}

function validateCorrectAnswer(options: string[], correctAnswer: string): void {
  if (!options.includes(correctAnswer)) {
    throw new BadRequestException("Correct answer must match one of the options.");
  }
}

function assertUuid(value: string, message: string): void {
  if (!isUUID(value)) {
    throw new BadRequestException(message);
  }
}

function slugify(value: string): string {
  const slug = value
    .normalize("NFD")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return slug || "reading";
}

function mapPrismaReadingError(error: unknown): never {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") {
      throw new ConflictException("Reading slug already exists.");
    }

    if (error.code === "P2025") {
      throw new NotFoundException("Reading resource not found.");
    }

    if (error.code === "P2003") {
      throw new NotFoundException("Related reading resource not found.");
    }
  }

  throw error;
}
