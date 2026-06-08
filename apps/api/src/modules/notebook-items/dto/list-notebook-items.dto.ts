import { Transform } from "class-transformer";
import { IsDateString, IsIn, IsOptional, IsString, IsUUID, MaxLength } from "class-validator";
import type { NotebookItemType, NotebookSourceType } from "@english-flow/shared";
import { trimOptionalString } from "./notebook-dto-helpers";

const NOTEBOOK_ITEM_TYPES = ["word", "sentence", "expression", "note"] as const satisfies readonly NotebookItemType[];
const NOTEBOOK_SOURCE_TYPES = ["vocabulary", "reading", "listening", "manual"] as const satisfies readonly NotebookSourceType[];

export class ListNotebookItemsDto {
  @Transform(trimOptionalString)
  @IsOptional()
  @IsString()
  @MaxLength(200)
  q?: string;

  @IsOptional()
  @IsIn(NOTEBOOK_ITEM_TYPES)
  type?: NotebookItemType;

  @IsOptional()
  @IsIn(NOTEBOOK_SOURCE_TYPES)
  sourceType?: NotebookSourceType;

  @IsOptional()
  @IsUUID()
  sourceId?: string;

  @Transform(trimOptionalString)
  @IsOptional()
  @IsString()
  @MaxLength(50)
  tag?: string;

  @IsOptional()
  @IsDateString()
  createdFrom?: string;

  @IsOptional()
  @IsDateString()
  createdTo?: string;
}
