import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { Prisma, type NotebookItem as PrismaNotebookItem } from "@prisma/client";
import type { User } from "@supabase/supabase-js";
import { isUUID } from "class-validator";
import type { NotebookItem } from "@english-flow/shared";
import { PrismaService } from "../../infrastructure/prisma/prisma.service";
import type { CreateNotebookItemDto } from "./dto/create-notebook-item.dto";
import type { ListNotebookItemsDto } from "./dto/list-notebook-items.dto";
import type { UpdateNotebookItemDto } from "./dto/update-notebook-item.dto";

type UserInput = {
  user: User;
};

type ListItemsInput = UserInput & {
  query: ListNotebookItemsDto;
};

type ItemIdInput = UserInput & {
  id: string;
};

type CreateItemInput = UserInput & {
  body: CreateNotebookItemDto;
};

type UpdateItemInput = ItemIdInput & {
  body: UpdateNotebookItemDto;
};

@Injectable()
export class NotebookItemsService {
  constructor(private readonly prisma: PrismaService) {}

  async listItems(input: ListItemsInput): Promise<NotebookItem[]> {
    const where = buildNotebookWhere(input.user.id, input.query);
    const items = await this.prisma.notebookItem.findMany({
      orderBy: { createdAt: "desc" },
      where
    });

    return items.map(mapNotebookItem);
  }

  async getItem(input: ItemIdInput): Promise<NotebookItem> {
    ensureItemId(input.id);

    const item = await this.prisma.notebookItem.findFirst({
      where: {
        deletedAt: null,
        id: input.id,
        userId: input.user.id
      }
    });

    if (!item) {
      throw new NotFoundException("Notebook item not found.");
    }

    return mapNotebookItem(item);
  }

  async createItem(input: CreateItemInput): Promise<NotebookItem> {
    await ensureUserProfile(this.prisma, input.user);

    const item = await this.prisma.notebookItem.create({
      data: {
        content: input.body.content,
        example: nullableText(input.body.example),
        meaning: nullableText(input.body.meaning),
        note: nullableText(input.body.note),
        sourceId: null,
        sourceType: "manual",
        tags: input.body.tags ?? undefined,
        type: input.body.type,
        userId: input.user.id
      }
    });

    logNotebookMutation("create", input.user.id, item.id);

    return mapNotebookItem(item);
  }

  async updateItem(input: UpdateItemInput): Promise<NotebookItem> {
    ensureItemId(input.id);

    const currentItem = await this.prisma.notebookItem.findFirst({
      where: {
        deletedAt: null,
        id: input.id,
        userId: input.user.id
      }
    });

    if (!currentItem) {
      throw new NotFoundException("Notebook item not found.");
    }

    if (currentItem.sourceType !== "manual" && (input.body.content !== undefined || input.body.type !== undefined)) {
      throw new BadRequestException("Source-backed notebook items cannot change type or content.");
    }

    const item = await this.prisma.notebookItem.update({
      data: buildNotebookUpdateData(input.body),
      where: { id: currentItem.id }
    });

    logNotebookMutation("update", input.user.id, item.id);

    return mapNotebookItem(item);
  }

  async deleteItem(input: ItemIdInput): Promise<NotebookItem> {
    ensureItemId(input.id);

    const currentItem = await this.prisma.notebookItem.findFirst({
      where: {
        deletedAt: null,
        id: input.id,
        userId: input.user.id
      }
    });

    if (!currentItem) {
      throw new NotFoundException("Notebook item not found.");
    }

    const item = await this.prisma.notebookItem.update({
      data: { deletedAt: new Date() },
      where: { id: currentItem.id }
    });

    logNotebookMutation("delete", input.user.id, item.id);

    return mapNotebookItem(item);
  }
}

function buildNotebookWhere(userId: string, query: ListNotebookItemsDto): Prisma.NotebookItemWhereInput {
  const where: Prisma.NotebookItemWhereInput = {
    deletedAt: null,
    userId
  };

  if (query.type) {
    where.type = query.type;
  }

  if (query.sourceType) {
    where.sourceType = query.sourceType;
  }

  if (query.sourceId) {
    where.sourceId = query.sourceId;
  }

  if (query.tag) {
    where.tags = { array_contains: [query.tag] };
  }

  if (query.createdFrom || query.createdTo) {
    where.createdAt = buildCreatedAtFilter(query);
  }

  if (query.q) {
    where.OR = [
      { content: { contains: query.q, mode: "insensitive" } },
      { meaning: { contains: query.q, mode: "insensitive" } },
      { note: { contains: query.q, mode: "insensitive" } }
    ];
  }

  return where;
}

function buildCreatedAtFilter(query: ListNotebookItemsDto): Prisma.DateTimeFilter<"NotebookItem"> {
  const createdAt: Prisma.DateTimeFilter<"NotebookItem"> = {};

  if (query.createdFrom) {
    createdAt.gte = new Date(query.createdFrom);
  }

  if (query.createdTo) {
    createdAt.lte = endOfDate(query.createdTo);
  }

  if (createdAt.gte && createdAt.lte && createdAt.gte > createdAt.lte) {
    throw new BadRequestException("createdFrom must be before createdTo.");
  }

  return createdAt;
}

function buildNotebookUpdateData(body: UpdateNotebookItemDto): Prisma.NotebookItemUpdateInput {
  const data: Prisma.NotebookItemUpdateInput = {};

  if (body.type !== undefined) {
    data.type = body.type;
  }

  if (body.content !== undefined) {
    data.content = body.content;
  }

  if (body.meaning !== undefined) {
    data.meaning = nullableText(body.meaning);
  }

  if (body.example !== undefined) {
    data.example = nullableText(body.example);
  }

  if (body.note !== undefined) {
    data.note = nullableText(body.note);
  }

  if (body.tags !== undefined) {
    data.tags = body.tags;
  }

  return data;
}

async function ensureUserProfile(prisma: PrismaService, user: User): Promise<void> {
  const email = user.email ?? `${user.id}@supabase.local`;
  const name = typeof user.user_metadata?.name === "string" ? user.user_metadata.name : email;
  const avatarUrl = typeof user.user_metadata?.avatar_url === "string" ? user.user_metadata.avatar_url : null;

  await prisma.userProfile.upsert({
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

function ensureItemId(id: string): void {
  if (!isUUID(id)) {
    throw new BadRequestException("Invalid notebook item id.");
  }
}

function endOfDate(value: string): Date {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return new Date(value);
  }

  return new Date(`${value}T23:59:59.999Z`);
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

function mapNotebookItem(item: PrismaNotebookItem): NotebookItem {
  return {
    content: item.content,
    createdAt: item.createdAt.toISOString(),
    deletedAt: item.deletedAt?.toISOString() ?? null,
    example: item.example,
    id: item.id,
    meaning: item.meaning,
    note: item.note,
    sourceId: item.sourceId,
    sourceType: item.sourceType,
    tags: mapTags(item.tags),
    type: item.type,
    updatedAt: item.updatedAt.toISOString(),
    userId: item.userId
  };
}

function mapTags(value: Prisma.JsonValue): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((tag): tag is string => typeof tag === "string");
}

function logNotebookMutation(action: "create" | "delete" | "update", userId: string, itemId: string): void {
  console.info("learner.notebook.mutation", { action, itemId, userId });
}
