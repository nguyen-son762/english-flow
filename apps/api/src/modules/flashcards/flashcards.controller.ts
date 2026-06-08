import { Controller, Get, Req, UseGuards } from "@nestjs/common";
import { SupabaseAuthGuard } from "../../common/guards/supabase-auth.guard";
import type { AuthenticatedRequest } from "../../common/types/authenticated-request";
import { FlashcardsService } from "./flashcards.service";

@Controller("flashcards")
@UseGuards(SupabaseAuthGuard)
export class FlashcardsController {
  constructor(private readonly flashcardsService: FlashcardsService) {}

  @Get("due")
  listDue(@Req() request: AuthenticatedRequest) {
    return this.flashcardsService.listDue({ userId: request.auth.user.id });
  }
}
