import { Transform } from "class-transformer";
import { ArrayMaxSize, IsArray, IsIn, IsOptional, IsString, MaxLength, MinLength } from "class-validator";
import type { NotebookItemType } from "@english-flow/shared";
import { normalizeTags, trimNullableString, trimRequiredString } from "./notebook-dto-helpers";

const NOTEBOOK_ITEM_TYPES = ["word", "sentence", "expression", "note"] as const satisfies readonly NotebookItemType[];

export class UpdateNotebookItemDto {
  @IsOptional()
  @IsIn(NOTEBOOK_ITEM_TYPES)
  type?: NotebookItemType;

  @Transform(trimRequiredString)
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(1000)
  content?: string;

  @Transform(trimNullableString)
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  meaning?: string | null;

  @Transform(trimNullableString)
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  example?: string | null;

  @Transform(normalizeTags)
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(20)
  @IsString({ each: true })
  @MaxLength(50, { each: true })
  tags?: string[];

  @Transform(trimNullableString)
  @IsOptional()
  @IsString()
  @MaxLength(4000)
  note?: string | null;
}
