import { Transform } from "class-transformer";
import { IsOptional, IsString, MaxLength, MinLength } from "class-validator";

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

export class SaveReadingNoteDto {
  @Transform(trimString)
  @IsString()
  @MinLength(1)
  @MaxLength(4000)
  content!: string;

  @Transform(trimNullableString)
  @IsOptional()
  @IsString()
  @MaxLength(4000)
  meaning?: string | null;

  @Transform(trimNullableString)
  @IsOptional()
  @IsString()
  @MaxLength(4000)
  example?: string | null;

  @Transform(trimNullableString)
  @IsOptional()
  @IsString()
  @MaxLength(4000)
  note?: string | null;
}
