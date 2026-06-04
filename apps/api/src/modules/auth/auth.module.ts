import { Module } from "@nestjs/common";
import { SupabaseAuthGuard } from "../../common/guards/supabase-auth.guard";
import { RolesGuard } from "../../common/guards/roles.guard";
import { SupabaseModule } from "../../infrastructure/supabase/supabase.module";
import { AuthController } from "./auth.controller";

@Module({
  controllers: [AuthController],
  imports: [SupabaseModule],
  providers: [RolesGuard, SupabaseAuthGuard]
})
export class AuthModule {}
