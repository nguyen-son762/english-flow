import { Module } from "@nestjs/common";
import { PrismaModule } from "../../infrastructure/prisma/prisma.module";
import { TopicsController } from "./topics.controller";
import { TopicsService } from "./topics.service";

@Module({
  controllers: [TopicsController],
  imports: [PrismaModule],
  providers: [TopicsService]
})
export class TopicsModule {}
