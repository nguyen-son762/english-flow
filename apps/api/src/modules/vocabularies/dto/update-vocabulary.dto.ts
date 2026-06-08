import { Transform } from "class-transformer";
import { Difficulty } from "@prisma/client";
import { IsBoolean, IsEnum, IsOptional, IsString, IsUUID, MaxLength, MinLength } from "class-validator";

function trimOptionalString({ value }: { value: unknown }) {
  if (typeof value !== "string") {
    return value;
  }

  const trimmed = value.trim();

  return trimmed.length ? trimmed : undefined;
}

function trimNullableString({ value }: { value: unknown }) {
  if (typeof value !== "string") {
    return value;
  }

  const trimmed = value.trim();

  return trimmed.length ? trimmed : null;
}

export class UpdateVocabularyDto {
  @Transform(trimOptionalString)
  @IsOptional()
  @IsUUID()
  topicId?: string;

  @Transform(trimOptionalString)
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(255)
  word?: string;

  @Transform(trimNullableString)
  @IsOptional()
  @IsString()
  @MaxLength(255)
  pronunciation?: string | null;

  @Transform(trimNullableString)
  @IsOptional()
  @IsString()
  @MaxLength(50)
  partOfSpeech?: string | null;

  @Transform(trimOptionalString)
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(4000)
  meaningVi?: string;

  @Transform(trimNullableString)
  @IsOptional()
  @IsString()
  @MaxLength(4000)
  meaningEn?: string | null;

  @Transform(trimNullableString)
  @IsOptional()
  @IsString()
  @MaxLength(4000)
  exampleSentence?: string | null;

  @Transform(trimNullableString)
  @IsOptional()
  @IsString()
  @MaxLength(4000)
  exampleTranslation?: string | null;

  @Transform(trimNullableString)
  @IsOptional()
  @IsString()
  @MaxLength(2048)
  audioUrl?: string | null;

  @Transform(trimNullableString)
  @IsOptional()
  @IsString()
  @MaxLength(2048)
  imageUrl?: string | null;

  @IsOptional()
  @IsEnum(Difficulty)
  difficulty?: Difficulty;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
