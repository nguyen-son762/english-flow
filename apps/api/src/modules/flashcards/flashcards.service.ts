import { Injectable } from "@nestjs/common";
import { Prisma } from "@prisma/client";
import type { FlashcardDueItem, Vocabulary } from "@english-flow/shared";
import { PrismaService } from "../../infrastructure/prisma/prisma.service";

type DueInput = {
  userId: string;
};

type VocabularyWithTopic = Prisma.VocabularyGetPayload<{ include: { topic: true } }>;
type ScheduleWithVocabulary = Prisma.FlashcardScheduleGetPayload<{
  include: { vocabulary: { include: { topic: true } } };
}>;

@Injectable()
export class FlashcardsService {
  constructor(private readonly prisma: PrismaService) {}

  async listDue(input: DueInput): Promise<FlashcardDueItem[]> {
    const now = new Date();

    await this.ensureInitialSchedules({ now, userId: input.userId });

    const schedules = await this.prisma.flashcardSchedule.findMany({
      include: { vocabulary: { include: { topic: true } } },
      orderBy: [{ nextReviewAt: "asc" }, { updatedAt: "asc" }],
      where: {
        nextReviewAt: { lte: now },
        userId: input.userId,
        vocabulary: {
          isActive: true,
          topic: { isActive: true }
        }
      }
    });

    return schedules.map(mapDueItem);
  }

  private async ensureInitialSchedules(input: { now: Date; userId: string }): Promise<void> {
    const missingStates = await this.prisma.userVocabulary.findMany({
      select: { vocabularyId: true },
      where: {
        userId: input.userId,
        vocabulary: {
          flashcardSchedules: {
            none: { userId: input.userId }
          },
          isActive: true,
          topic: { isActive: true }
        }
      }
    });

    if (!missingStates.length) {
      return;
    }

    await this.prisma.flashcardSchedule.createMany({
      data: missingStates.map((state) => ({
        easeLevel: 0,
        intervalDays: 1,
        nextReviewAt: input.now,
        userId: input.userId,
        vocabularyId: state.vocabularyId
      })),
      skipDuplicates: true
    });
  }
}

function mapDueItem(schedule: ScheduleWithVocabulary): FlashcardDueItem {
  return {
    easeLevel: schedule.easeLevel,
    intervalDays: schedule.intervalDays,
    nextReviewAt: schedule.nextReviewAt.toISOString(),
    scheduleId: schedule.id,
    userId: schedule.userId,
    vocabulary: mapVocabulary(schedule.vocabulary),
    vocabularyId: schedule.vocabularyId
  };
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
