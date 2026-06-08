import { Module } from "@nestjs/common";
import { SupabaseAuthGuard } from "../../common/guards/supabase-auth.guard";
import { PrismaModule } from "../../infrastructure/prisma/prisma.module";
import { SupabaseModule } from "../../infrastructure/supabase/supabase.module";
import { NotebookItemsController } from "./notebook-items.controller";
import { NotebookItemsService } from "./notebook-items.service";

@Module({
  controllers: [NotebookItemsController],
  imports: [PrismaModule, SupabaseModule],
  providers: [NotebookItemsService, SupabaseAuthGuard]
})
export class NotebookItemsModule {}
