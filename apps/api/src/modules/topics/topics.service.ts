import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { Prisma, type Topic as PrismaTopic } from "@prisma/client";
import type { Topic } from "@english-flow/shared";
import { PrismaService } from "../../infrastructure/prisma/prisma.service";
import type { CreateTopicDto } from "./dto/create-topic.dto";
import type { UpdateTopicDto } from "./dto/update-topic.dto";

type TopicWithVocabularyCount = Prisma.TopicGetPayload<{
  include: {
    _count: {
      select: {
        vocabularies: true;
      };
    };
  };
}>;

@Injectable()
export class TopicsService {
  constructor(private readonly prisma: PrismaService) {}

  async listActiveTopics() {
    const topics = await this.prisma.topic.findMany({
      include: {
        _count: {
          select: {
            vocabularies: { where: { isActive: true } }
          }
        }
      },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      where: { isActive: true }
    });

    return topics.map(mapTopicSummary);
  }

  async getActiveTopic(id: string) {
    const topic = await this.prisma.topic.findFirst({
      where: { id, isActive: true }
    });

    if (!topic) {
      throw new NotFoundException("Topic not found.");
    }

    return mapTopic(topic);
  }

  async listAdminTopics() {
    const topics = await this.prisma.topic.findMany({
      orderBy: [{ isActive: "desc" }, { sortOrder: "asc" }, { name: "asc" }]
    });

    return topics.map(mapTopic);
  }

  async createTopic(dto: CreateTopicDto, adminId: string) {
    try {
      const topic = await this.prisma.topic.create({
        data: {
          description: nullableText(dto.description),
          imageUrl: nullableText(dto.imageUrl),
          isActive: dto.isActive ?? true,
          name: dto.name,
          slug: dto.slug ?? slugify(dto.name),
          sortOrder: dto.sortOrder ?? 0
        }
      });

      this.logMutation("create", topic.id, adminId);

      return mapTopic(topic);
    } catch (error) {
      throw mapPrismaTopicError(error);
    }
  }

  async updateTopic(id: string, dto: UpdateTopicDto, adminId: string) {
    const data: Prisma.TopicUpdateInput = {};

    if (dto.name !== undefined) {
      data.name = dto.name;
    }

    if (dto.slug !== undefined) {
      data.slug = dto.slug;
    }

    if (dto.description !== undefined) {
      data.description = nullableText(dto.description);
    }

    if (dto.imageUrl !== undefined) {
      data.imageUrl = nullableText(dto.imageUrl);
    }

    if (dto.isActive !== undefined) {
      data.isActive = dto.isActive;
    }

    if (dto.sortOrder !== undefined) {
      data.sortOrder = dto.sortOrder;
    }

    try {
      const topic = await this.prisma.topic.update({
        data,
        where: { id }
      });

      this.logMutation("update", topic.id, adminId);

      return mapTopic(topic);
    } catch (error) {
      throw mapPrismaTopicError(error);
    }
  }

  async hideTopic(id: string, adminId: string) {
    try {
      const topic = await this.prisma.topic.update({
        data: { isActive: false },
        where: { id }
      });

      this.logMutation("hide", topic.id, adminId);

      return mapTopic(topic);
    } catch (error) {
      throw mapPrismaTopicError(error);
    }
  }

  private logMutation(action: "create" | "hide" | "update", topicId: string, adminId: string) {
    console.info("admin.topic.mutation", { action, adminId, topicId });
  }
}

function mapTopic(topic: PrismaTopic): Topic {
  return {
    createdAt: topic.createdAt.toISOString(),
    description: topic.description,
    id: topic.id,
    imageUrl: topic.imageUrl,
    isActive: topic.isActive,
    name: topic.name,
    slug: topic.slug,
    sortOrder: topic.sortOrder,
    updatedAt: topic.updatedAt.toISOString()
  };
}

function mapTopicSummary(topic: TopicWithVocabularyCount) {
  return {
    ...mapTopic(topic),
    activeVocabularyCount: topic._count.vocabularies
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

function slugify(value: string) {
  const slug = value
    .normalize("NFD")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return slug || "topic";
}

function mapPrismaTopicError(error: unknown): never {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") {
      throw new ConflictException("Topic slug already exists.");
    }

    if (error.code === "P2025") {
      throw new NotFoundException("Topic not found.");
    }
  }

  throw error;
}
