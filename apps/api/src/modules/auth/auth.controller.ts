import { Controller, Get, Req, UseGuards } from "@nestjs/common";
import { Roles } from "../../common/decorators/roles.decorator";
import { RolesGuard } from "../../common/guards/roles.guard";
import { SupabaseAuthGuard } from "../../common/guards/supabase-auth.guard";
import type { AuthenticatedRequest } from "../../common/types/authenticated-request";

@Controller("auth")
@UseGuards(SupabaseAuthGuard)
export class AuthController {
  @Get("me")
  me(@Req() request: AuthenticatedRequest) {
    return {
      profile: request.auth.profile,
      user: {
        email: request.auth.user.email,
        id: request.auth.user.id
      }
    };
  }

  @Get("admin/me")
  @Roles("admin")
  @UseGuards(RolesGuard)
  adminMe(@Req() request: AuthenticatedRequest) {
    return {
      profile: request.auth.profile,
      user: {
        email: request.auth.user.email,
        id: request.auth.user.id
      }
    };
  }
}
