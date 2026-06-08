import { Module } from "@nestjs/common";
import { PrismaModule } from "../../infrastructure/prisma/prisma.module";
import { SupabaseModule } from "../../infrastructure/supabase/supabase.module";
import { SupabaseAuthGuard } from "../../common/guards/supabase-auth.guard";
import { UserVocabulariesController } from "./user-vocabularies.controller";
import { UserVocabulariesService } from "./user-vocabularies.service";

@Module({
  controllers: [UserVocabulariesController],
  imports: [PrismaModule, SupabaseModule],
  providers: [SupabaseAuthGuard, UserVocabulariesService]
})
export class UserVocabulariesModule {}
