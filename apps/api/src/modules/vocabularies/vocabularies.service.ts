import { BadRequestException, ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { Prisma, type Difficulty } from "@prisma/client";
import { isUUID } from "class-validator";
import type { Vocabulary } from "@english-flow/shared";
import { PrismaService } from "../../infrastructure/prisma/prisma.service";
import type { CreateVocabularyDto } from "./dto/create-vocabulary.dto";
import type { UpdateVocabularyDto } from "./dto/update-vocabulary.dto";

type VocabularyWithTopic = Prisma.VocabularyGetPayload<{ include: { topic: true } }>;

@Injectable()
export class VocabulariesService {
  constructor(private readonly prisma: PrismaService) {}

  async listActiveVocabularies(topicId?: string) {
    if (topicId && !isUUID(topicId)) {
      throw new BadRequestException("Invalid topic id.");
    }

    const vocabularies = await this.prisma.vocabulary.findMany({
      include: { topic: true },
      orderBy: [{ topic: { sortOrder: "asc" } }, { word: "asc" }],
      where: {
        isActive: true,
        topic: { isActive: true },
        ...(topicId ? { topicId } : {})
      }
    });

    return vocabularies.map(mapVocabulary);
  }

  async getActiveVocabulary(id: string) {
    const vocabulary = await this.prisma.vocabulary.findFirst({
      include: { topic: true },
      where: {
        id,
        isActive: true,
        topic: { isActive: true }
      }
    });

    if (!vocabulary) {
      throw new NotFoundException("Vocabulary not found.");
    }

    return mapVocabulary(vocabulary);
  }

  async listAdminVocabularies() {
    const vocabularies = await this.prisma.vocabulary.findMany({
      include: { topic: true },
      orderBy: [{ isActive: "desc" }, { topic: { sortOrder: "asc" } }, { word: "asc" }]
    });

    return vocabularies.map(mapVocabulary);
  }

  async createVocabulary(dto: CreateVocabularyDto, adminId: string) {
    await this.ensureTopicExists(dto.topicId);

    try {
      const vocabulary = await this.prisma.vocabulary.create({
        data: {
          audioUrl: nullableText(dto.audioUrl),
          difficulty: dto.difficulty ?? "beginner",
          exampleSentence: nullableText(dto.exampleSentence),
          exampleTranslation: nullableText(dto.exampleTranslation),
          imageUrl: nullableText(dto.imageUrl),
          isActive: dto.isActive ?? true,
          meaningEn: nullableText(dto.meaningEn),
          meaningVi: dto.meaningVi,
          partOfSpeech: nullableText(dto.partOfSpeech),
          pronunciation: nullableText(dto.pronunciation),
          topicId: dto.topicId,
          word: dto.word
        },
        include: { topic: true }
      });

      this.logMutation("create", vocabulary.id, adminId);

      return mapVocabulary(vocabulary);
    } catch (error) {
      throw mapPrismaVocabularyError(error);
    }
  }

  async updateVocabulary(id: string, dto: UpdateVocabularyDto, adminId: string) {
    if (dto.topicId !== undefined) {
      await this.ensureTopicExists(dto.topicId);
    }

    const data: Prisma.VocabularyUpdateInput = buildUpdateData(dto);

    try {
      const vocabulary = await this.prisma.vocabulary.update({
        data,
        include: { topic: true },
        where: { id }
      });

      this.logMutation("update", vocabulary.id, adminId);

      return mapVocabulary(vocabulary);
    } catch (error) {
      throw mapPrismaVocabularyError(error);
    }
  }

  async hideVocabulary(id: string, adminId: string) {
    try {
      const vocabulary = await this.prisma.vocabulary.update({
        data: { isActive: false },
        include: { topic: true },
        where: { id }
      });

      this.logMutation("hide", vocabulary.id, adminId);

      return mapVocabulary(vocabulary);
    } catch (error) {
      throw mapPrismaVocabularyError(error);
    }
  }

  private async ensureTopicExists(topicId: string) {
    const topic = await this.prisma.topic.findUnique({
      select: { id: true },
      where: { id: topicId }
    });

    if (!topic) {
      throw new NotFoundException("Topic not found.");
    }
  }

  private logMutation(action: "create" | "hide" | "update", vocabularyId: string, adminId: string) {
    console.info("admin.vocabulary.mutation", { action, adminId, vocabularyId });
  }
}

function buildUpdateData(dto: UpdateVocabularyDto): Prisma.VocabularyUpdateInput {
  const data: Prisma.VocabularyUpdateInput = {};

  setIfDefined(data, "audioUrl", nullableText(dto.audioUrl));
  setIfDefined(data, "difficulty", dto.difficulty as Difficulty | undefined);
  setIfDefined(data, "exampleSentence", nullableText(dto.exampleSentence));
  setIfDefined(data, "exampleTranslation", nullableText(dto.exampleTranslation));
  setIfDefined(data, "imageUrl", nullableText(dto.imageUrl));
  setIfDefined(data, "isActive", dto.isActive);
  setIfDefined(data, "meaningEn", nullableText(dto.meaningEn));
  setIfDefined(data, "meaningVi", dto.meaningVi);
  setIfDefined(data, "partOfSpeech", nullableText(dto.partOfSpeech));
  setIfDefined(data, "pronunciation", nullableText(dto.pronunciation));
  setIfDefined(data, "topic", dto.topicId === undefined ? undefined : { connect: { id: dto.topicId } });
  setIfDefined(data, "word", dto.word);

  return data;
}

function setIfDefined<T extends keyof Prisma.VocabularyUpdateInput>(
  data: Prisma.VocabularyUpdateInput,
  key: T,
  value: Prisma.VocabularyUpdateInput[T] | undefined
) {
  if (value !== undefined) {
    data[key] = value;
  }
}

function mapVocabulary(vocabulary: VocabularyWithTopic): Vocabulary {
  return {
    audioUrl: vocabulary.audioUrl,
    createdAt: vocabulary.createdAt.toISOString(),
    difficulty: vocabulary.difficulty,
    exampleSentence: vocabulary.exampleSentence,
    exampleTranslation: vocabulary.exampleTranslation,
    id: vocabulary.id,
    imageUrl: vocabulary.imageUrl,
    isActive: vocabulary.isActive,
    meaningEn: vocabulary.meaningEn,
    meaningVi: vocabulary.meaningVi,
    partOfSpeech: vocabulary.partOfSpeech,
    pronunciation: vocabulary.pronunciation,
    topic: {
      id: vocabulary.topic.id,
      isActive: vocabulary.topic.isActive,
      name: vocabulary.topic.name,
      slug: vocabulary.topic.slug
    },
    topicId: vocabulary.topicId,
    updatedAt: vocabulary.updatedAt.toISOString(),
    word: vocabulary.word
  };
}

function nullableText(value: string | null | undefined) {
  if (value === undefined) {
    return undefined;
  }

  if (value === null) {
    return null;
  }

  const trimmed = value.trim();

  return trimmed.length ? trimmed : null;
}

function mapPrismaVocabularyError(error: unknown): never {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") {
      throw new ConflictException("Vocabulary already exists in this topic.");
    }

    if (error.code === "P2025") {
      throw new NotFoundException("Vocabulary not found.");
    }

    if (error.code === "P2003") {
      throw new NotFoundException("Topic not found.");
    }
  }

  throw error;
}
