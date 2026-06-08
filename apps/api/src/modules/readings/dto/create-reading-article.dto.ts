import { Transform } from "class-transformer";
import { Difficulty } from "@prisma/client";
import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  MaxLength,
  Min,
  MinLength
} from "class-validator";

function trimString({ value }: { value: unknown }) {
  return typeof value === "string" ? value.trim() : value;
}

function trimNullableString({ value }: { value: unknown }) {
  if (typeof value !== "string") {
    return value;
  }

  const trimmed = value.trim();

  return trimmed.length ? trimmed : null;
}

export class CreateReadingArticleDto {
  @Transform(trimNullableString)
  @IsOptional()
  @IsUUID()
  topicId?: string | null;

  @Transform(trimString)
  @IsString()
  @MinLength(1)
  @MaxLength(255)
  title!: string;

  @Transform(trimNullableString)
  @IsOptional()
  @IsString()
  @MaxLength(160)
  slug?: string | null;

  @Transform(trimNullableString)
  @IsOptional()
  @IsString()
  @MaxLength(4000)
  summary?: string | null;

  @Transform(trimString)
  @IsString()
  @MinLength(1)
  @MaxLength(30000)
  content!: string;

  @Transform(trimNullableString)
  @IsOptional()
  @IsString()
  @MaxLength(30000)
  translation?: string | null;

  @IsOptional()
  @IsEnum(Difficulty)
  difficulty?: Difficulty;

  @Transform(trimNullableString)
  @IsOptional()
  @IsString()
  @MaxLength(50)
  articleType?: string | null;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(240)
  estimatedReadingMinutes?: number;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(100000)
  sortOrder?: number;
}
