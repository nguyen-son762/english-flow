import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, UseGuards } from "@nestjs/common";
import { Roles } from "../../common/decorators/roles.decorator";
import { RolesGuard } from "../../common/guards/roles.guard";
import { SupabaseAuthGuard } from "../../common/guards/supabase-auth.guard";
import type { AuthenticatedRequest } from "../../common/types/authenticated-request";
import { CreateReadingArticleDto } from "./dto/create-reading-article.dto";
import { CreateReadingQuestionDto } from "./dto/create-reading-question.dto";
import { SaveReadingNoteDto } from "./dto/save-reading-note.dto";
import { SubmitReadingQuizDto } from "./dto/submit-reading-quiz.dto";
import { UpdateReadingArticleDto } from "./dto/update-reading-article.dto";
import { UpdateReadingQuestionDto } from "./dto/update-reading-question.dto";
import { ReadingsService } from "./readings.service";

@Controller()
export class ReadingsController {
  constructor(private readonly readingsService: ReadingsService) {}

  @Get("readings")
  @UseGuards(SupabaseAuthGuard)
  listReadings(
    @Query("topicId") topicId: string | undefined,
    @Query("difficulty") difficulty: string | undefined,
    @Query("type") type: string | undefined,
    @Query("completed") completed: string | undefined,
    @Query("page") page: string | undefined,
    @Query("pageSize") pageSize: string | undefined,
    @Req() request: AuthenticatedRequest
  ) {
    return this.readingsService.listReadings({
      completed,
      difficulty,
      page,
      pageSize,
      topicId,
      type,
      user: request.auth.user
    });
  }

  @Get("readings/:id")
  @UseGuards(SupabaseAuthGuard)
  getReading(@Param("id") id: string, @Req() request: AuthenticatedRequest) {
    return this.readingsService.getReading(id, request.auth.user);
  }

  @Get("readings/:id/quiz")
  @UseGuards(SupabaseAuthGuard)
  getReadingQuiz(@Param("id") id: string) {
    return this.readingsService.getReadingQuiz(id);
  }

  @Post("readings/:id/notebook")
  @UseGuards(SupabaseAuthGuard)
  saveReadingNote(
    @Param("id") id: string,
    @Body() body: SaveReadingNoteDto,
    @Req() request: AuthenticatedRequest
  ) {
    return this.readingsService.saveReadingNote(id, body, request.auth.user);
  }

  @Post("readings/:id/complete")
  @UseGuards(SupabaseAuthGuard)
  completeReading(@Param("id") id: string, @Req() request: AuthenticatedRequest) {
    return this.readingsService.completeReading(id, request.auth.user);
  }

  @Post("readings/:id/submit-quiz")
  @UseGuards(SupabaseAuthGuard)
  submitQuiz(
    @Param("id") id: string,
    @Body() body: SubmitReadingQuizDto,
    @Req() request: AuthenticatedRequest
  ) {
    return this.readingsService.submitQuiz(id, body, request.auth.user);
  }

  @Get("admin/readings")
  @Roles("admin")
  @UseGuards(SupabaseAuthGuard, RolesGuard)
  listAdminReadings() {
    return this.readingsService.listAdminReadings();
  }

  @Post("admin/readings")
  @Roles("admin")
  @UseGuards(SupabaseAuthGuard, RolesGuard)
  createReading(@Body() body: CreateReadingArticleDto, @Req() request: AuthenticatedRequest) {
    return this.readingsService.createReading(body, request.auth.user.id);
  }

  @Patch("admin/readings/:id")
  @Roles("admin")
  @UseGuards(SupabaseAuthGuard, RolesGuard)
  updateReading(
    @Param("id") id: string,
    @Body() body: UpdateReadingArticleDto,
    @Req() request: AuthenticatedRequest
  ) {
    return this.readingsService.updateReading(id, body, request.auth.user.id);
  }

  @Delete("admin/readings/:id")
  @Roles("admin")
  @UseGuards(SupabaseAuthGuard, RolesGuard)
  hideReading(@Param("id") id: string, @Req() request: AuthenticatedRequest) {
    return this.readingsService.hideReading(id, request.auth.user.id);
  }

  @Get("admin/readings/:id/questions")
  @Roles("admin")
  @UseGuards(SupabaseAuthGuard, RolesGuard)
  listAdminQuestions(@Param("id") id: string) {
    return this.readingsService.listAdminQuestions(id);
  }

  @Post("admin/readings/:id/questions")
  @Roles("admin")
  @UseGuards(SupabaseAuthGuard, RolesGuard)
  createQuestion(
    @Param("id") id: string,
    @Body() body: CreateReadingQuestionDto,
    @Req() request: AuthenticatedRequest
  ) {
    return this.readingsService.createQuestion(id, body, request.auth.user.id);
  }

  @Patch("admin/reading-questions/:id")
  @Roles("admin")
  @UseGuards(SupabaseAuthGuard, RolesGuard)
  updateQuestion(
    @Param("id") id: string,
    @Body() body: UpdateReadingQuestionDto,
    @Req() request: AuthenticatedRequest
  ) {
    return this.readingsService.updateQuestion(id, body, request.auth.user.id);
  }

  @Delete("admin/reading-questions/:id")
  @Roles("admin")
  @UseGuards(SupabaseAuthGuard, RolesGuard)
  hideQuestion(@Param("id") id: string, @Req() request: AuthenticatedRequest) {
    return this.readingsService.hideQuestion(id, request.auth.user.id);
  }
}
