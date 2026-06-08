import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, UseGuards } from "@nestjs/common";
import { SupabaseAuthGuard } from "../../common/guards/supabase-auth.guard";
import type { AuthenticatedRequest } from "../../common/types/authenticated-request";
import { CreateNotebookItemDto } from "./dto/create-notebook-item.dto";
import { ListNotebookItemsDto } from "./dto/list-notebook-items.dto";
import { UpdateNotebookItemDto } from "./dto/update-notebook-item.dto";
import { NotebookItemsService } from "./notebook-items.service";

@Controller("notebook")
@UseGuards(SupabaseAuthGuard)
export class NotebookItemsController {
  constructor(private readonly notebookItemsService: NotebookItemsService) {}

  @Get()
  listItems(@Query() query: ListNotebookItemsDto, @Req() request: AuthenticatedRequest) {
    return this.notebookItemsService.listItems({
      query,
      user: request.auth.user
    });
  }

  @Post()
  createItem(@Body() body: CreateNotebookItemDto, @Req() request: AuthenticatedRequest) {
    return this.notebookItemsService.createItem({
      body,
      user: request.auth.user
    });
  }

  @Get(":id")
  getItem(@Param("id") id: string, @Req() request: AuthenticatedRequest) {
    return this.notebookItemsService.getItem({
      id,
      user: request.auth.user
    });
  }

  @Patch(":id")
  updateItem(
    @Param("id") id: string,
    @Body() body: UpdateNotebookItemDto,
    @Req() request: AuthenticatedRequest
  ) {
    return this.notebookItemsService.updateItem({
      body,
      id,
      user: request.auth.user
    });
  }

  @Delete(":id")
  deleteItem(@Param("id") id: string, @Req() request: AuthenticatedRequest) {
    return this.notebookItemsService.deleteItem({
      id,
      user: request.auth.user
    });
  }
}
