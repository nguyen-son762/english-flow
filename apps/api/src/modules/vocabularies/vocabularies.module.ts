import { Module } from "@nestjs/common";
import { PrismaModule } from "../../infrastructure/prisma/prisma.module";
import { VocabulariesController } from "./vocabularies.controller";
import { VocabulariesService } from "./vocabularies.service";

@Module({
  controllers: [VocabulariesController],
  imports: [PrismaModule],
  providers: [VocabulariesService]
})
export class VocabulariesModule {}
