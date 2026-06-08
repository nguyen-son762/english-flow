import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { join } from "node:path";
import { HealthModule } from "./modules/health/health.module";
import { PrismaModule } from "./infrastructure/prisma/prisma.module";
import { SupabaseModule } from "./infrastructure/supabase/supabase.module";
import { AuthModule } from "./modules/auth/auth.module";
import { FlashcardsModule } from "./modules/flashcards/flashcards.module";
import { NotebookItemsModule } from "./modules/notebook-items/notebook-items.module";
import { ReadingsModule } from "./modules/readings/readings.module";
import { TopicsModule } from "./modules/topics/topics.module";
import { UserVocabulariesModule } from "./modules/user-vocabularies/user-vocabularies.module";
import { VocabulariesModule } from "./modules/vocabularies/vocabularies.module";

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
    FlashcardsModule,
    HealthModule,
    NotebookItemsModule,
    ReadingsModule,
    TopicsModule,
    UserVocabulariesModule,
    VocabulariesModule
  ]
})
export class AppModule {}
