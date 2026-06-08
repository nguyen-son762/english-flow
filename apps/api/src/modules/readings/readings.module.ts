import { Module } from "@nestjs/common";
import { RolesGuard } from "../../common/guards/roles.guard";
import { SupabaseAuthGuard } from "../../common/guards/supabase-auth.guard";
import { PrismaModule } from "../../infrastructure/prisma/prisma.module";
import { SupabaseModule } from "../../infrastructure/supabase/supabase.module";
import { ReadingsController } from "./readings.controller";
import { ReadingsService } from "./readings.service";

@Module({
  controllers: [ReadingsController],
  imports: [PrismaModule, SupabaseModule],
  providers: [ReadingsService, RolesGuard, SupabaseAuthGuard]
})
export class ReadingsModule {}
