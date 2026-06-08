import { IsObject, IsString } from "class-validator";

export class SubmitReadingQuizDto {
  @IsObject()
  @IsString({ each: true })
  answers!: Record<string, string>;
}
