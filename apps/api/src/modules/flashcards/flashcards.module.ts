import { Module } from "@nestjs/common";
import { SupabaseAuthGuard } from "../../common/guards/supabase-auth.guard";
import { PrismaModule } from "../../infrastructure/prisma/prisma.module";
import { SupabaseModule } from "../../infrastructure/supabase/supabase.module";
import { FlashcardsController } from "./flashcards.controller";
import { FlashcardsService } from "./flashcards.service";

@Module({
  controllers: [FlashcardsController],
  imports: [PrismaModule, SupabaseModule],
  providers: [FlashcardsService, SupabaseAuthGuard]
})
export class FlashcardsModule {}
