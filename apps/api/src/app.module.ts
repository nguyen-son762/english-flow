import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { join } from "node:path";
import { HealthModule } from "./modules/health/health.module";
import { PrismaModule } from "./infrastructure/prisma/prisma.module";
import { SupabaseModule } from "./infrastructure/supabase/supabase.module";
import { AuthModule } from "./modules/auth/auth.module";

const workspaceRoot = join(process.cwd(), "../..");

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: [
        join(workspaceRoot, ".env.local"),
        join(workspaceRoot, ".env"),
        ".env.local",
        ".env"
      ],
      isGlobal: true
    }),
    PrismaModule,
    SupabaseModule,
    AuthModule,
    HealthModule
  ]
})
export class AppModule {}
