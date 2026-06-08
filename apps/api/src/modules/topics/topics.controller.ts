import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards } from "@nestjs/common";
import { Roles } from "../../common/decorators/roles.decorator";
import { RolesGuard } from "../../common/guards/roles.guard";
import { SupabaseAuthGuard } from "../../common/guards/supabase-auth.guard";
import type { AuthenticatedRequest } from "../../common/types/authenticated-request";
import { CreateTopicDto } from "./dto/create-topic.dto";
import { UpdateTopicDto } from "./dto/update-topic.dto";
import { TopicsService } from "./topics.service";

@Controller()
export class TopicsController {
  constructor(private readonly topicsService: TopicsService) {}

  @Get("topics")
  listActiveTopics() {
    return this.topicsService.listActiveTopics();
  }

  @Get("topics/:id")
  getActiveTopic(@Param("id") id: string) {
    return this.topicsService.getActiveTopic(id);
  }

  @Get("admin/topics")
  @Roles("admin")
  @UseGuards(SupabaseAuthGuard, RolesGuard)
  listAdminTopics() {
    return this.topicsService.listAdminTopics();
  }

  @Post("admin/topics")
  @Roles("admin")
  @UseGuards(SupabaseAuthGuard, RolesGuard)
  createTopic(@Body() body: CreateTopicDto, @Req() request: AuthenticatedRequest) {
    return this.topicsService.createTopic(body, request.auth.user.id);
  }

  @Patch("admin/topics/:id")
  @Roles("admin")
  @UseGuards(SupabaseAuthGuard, RolesGuard)
  updateTopic(
    @Param("id") id: string,
    @Body() body: UpdateTopicDto,
    @Req() request: AuthenticatedRequest
  ) {
    return this.topicsService.updateTopic(id, body, request.auth.user.id);
  }

  @Delete("admin/topics/:id")
  @Roles("admin")
  @UseGuards(SupabaseAuthGuard, RolesGuard)
  hideTopic(@Param("id") id: string, @Req() request: AuthenticatedRequest) {
    return this.topicsService.hideTopic(id, request.auth.user.id);
  }
}
