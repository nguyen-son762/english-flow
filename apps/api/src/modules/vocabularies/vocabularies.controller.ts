import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, UseGuards } from "@nestjs/common";
import { Roles } from "../../common/decorators/roles.decorator";
import { RolesGuard } from "../../common/guards/roles.guard";
import { SupabaseAuthGuard } from "../../common/guards/supabase-auth.guard";
import type { AuthenticatedRequest } from "../../common/types/authenticated-request";
import { CreateVocabularyDto } from "./dto/create-vocabulary.dto";
import { UpdateVocabularyDto } from "./dto/update-vocabulary.dto";
import { VocabulariesService } from "./vocabularies.service";

@Controller()
export class VocabulariesController {
  constructor(private readonly vocabulariesService: VocabulariesService) {}

  @Get("vocabularies")
  listActiveVocabularies(@Query("topicId") topicId?: string) {
    return this.vocabulariesService.listActiveVocabularies(topicId);
  }

  @Get("vocabularies/:id")
  getActiveVocabulary(@Param("id") id: string) {
    return this.vocabulariesService.getActiveVocabulary(id);
  }

  @Get("admin/vocabularies")
  @Roles("admin")
  @UseGuards(SupabaseAuthGuard, RolesGuard)
  listAdminVocabularies() {
    return this.vocabulariesService.listAdminVocabularies();
  }

  @Post("admin/vocabularies")
  @Roles("admin")
  @UseGuards(SupabaseAuthGuard, RolesGuard)
  createVocabulary(@Body() body: CreateVocabularyDto, @Req() request: AuthenticatedRequest) {
    return this.vocabulariesService.createVocabulary(body, request.auth.user.id);
  }

  @Patch("admin/vocabularies/:id")
  @Roles("admin")
  @UseGuards(SupabaseAuthGuard, RolesGuard)
  updateVocabulary(
    @Param("id") id: string,
    @Body() body: UpdateVocabularyDto,
    @Req() request: AuthenticatedRequest
  ) {
    return this.vocabulariesService.updateVocabulary(id, body, request.auth.user.id);
  }

  @Delete("admin/vocabularies/:id")
  @Roles("admin")
  @UseGuards(SupabaseAuthGuard, RolesGuard)
  hideVocabulary(@Param("id") id: string, @Req() request: AuthenticatedRequest) {
    return this.vocabulariesService.hideVocabulary(id, request.auth.user.id);
  }
}
