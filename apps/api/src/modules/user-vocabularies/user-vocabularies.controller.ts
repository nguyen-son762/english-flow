import { Body, Controller, Get, Param, Patch, Post, Query, Req, UseGuards } from "@nestjs/common";
import { SupabaseAuthGuard } from "../../common/guards/supabase-auth.guard";
import type { AuthenticatedRequest } from "../../common/types/authenticated-request";
import { UpdateUserVocabularyStatusDto } from "./dto/update-user-vocabulary-status.dto";
import { UserVocabulariesService } from "./user-vocabularies.service";

@Controller("user-vocabularies")
@UseGuards(SupabaseAuthGuard)
export class UserVocabulariesController {
  constructor(private readonly userVocabulariesService: UserVocabulariesService) {}

  @Get()
  listStates(@Query("topicId") topicId: string | undefined, @Req() request: AuthenticatedRequest) {
    return this.userVocabulariesService.listStates({
      topicId,
      user: request.auth.user
    });
  }

  @Get(":vocabularyId")
  getState(@Param("vocabularyId") vocabularyId: string, @Req() request: AuthenticatedRequest) {
    return this.userVocabulariesService.getState({
      user: request.auth.user,
      vocabularyId
    });
  }

  @Post(":vocabularyId/save")
  saveVocabulary(@Param("vocabularyId") vocabularyId: string, @Req() request: AuthenticatedRequest) {
    return this.userVocabulariesService.saveVocabulary({
      user: request.auth.user,
      vocabularyId
    });
  }

  @Patch(":vocabularyId/status")
  updateStatus(
    @Param("vocabularyId") vocabularyId: string,
    @Body() body: UpdateUserVocabularyStatusDto,
    @Req() request: AuthenticatedRequest
  ) {
    return this.userVocabulariesService.updateStatus({
      status: body.status,
      user: request.auth.user,
      vocabularyId
    });
  }
}
