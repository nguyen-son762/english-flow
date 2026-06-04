import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  ServiceUnavailableException,
  UnauthorizedException
} from "@nestjs/common";
import type { User } from "@supabase/supabase-js";
import type { UserProfile, UserRole, UserStatus } from "@english-flow/shared";
import { SupabaseService } from "../../infrastructure/supabase/supabase.service";
import type { AuthenticatedRequest } from "../types/authenticated-request";

function profileFromUser(user: User): UserProfile {
  const appRole = user.app_metadata?.role;
  const appStatus = user.app_metadata?.status;
  const role: UserRole = appRole === "admin" ? "admin" : "learner";
  const status: UserStatus = appStatus === "locked" ? "locked" : "active";
  const email = user.email ?? "";
  const name = typeof user.user_metadata?.name === "string" ? user.user_metadata.name : email;
  const avatarUrl = typeof user.user_metadata?.avatar_url === "string" ? user.user_metadata.avatar_url : null;

  return {
    avatarUrl,
    email,
    id: user.id,
    name,
    role,
    status
  };
}

@Injectable()
export class SupabaseAuthGuard implements CanActivate {
  constructor(private readonly supabase: SupabaseService) {}

  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const authHeader = request.headers.authorization;

    if (!authHeader) {
      throw new UnauthorizedException("Missing bearer token.");
    }

    const [scheme, token] = authHeader.split(" ");

    if (scheme?.toLowerCase() !== "bearer" || !token) {
      throw new UnauthorizedException("Invalid bearer token.");
    }

    if (!this.supabase.adminClient) {
      throw new ServiceUnavailableException("Supabase admin client is not configured.");
    }

    const {
      data: { user },
      error
    } = await this.supabase.adminClient.auth.getUser(token);

    if (error || !user) {
      throw new UnauthorizedException("Invalid bearer token.");
    }

    const profile = profileFromUser(user as User);

    if (profile.status === "locked") {
      throw new ForbiddenException("User account is locked.");
    }

    request.auth = {
      profile,
      user: user as User
    };

    return true;
  }
}
