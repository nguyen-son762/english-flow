import { IsIn } from "class-validator";
import type { UserVocabularyStatus } from "@english-flow/shared";

const USER_VOCABULARY_STATUSES = ["new", "learning", "remembered", "review"] as const satisfies readonly UserVocabularyStatus[];

export class UpdateUserVocabularyStatusDto {
  @IsIn(USER_VOCABULARY_STATUSES)
  status!: UserVocabularyStatus;
}
