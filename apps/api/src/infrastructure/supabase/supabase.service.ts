import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

@Injectable()
export class SupabaseService {
  readonly adminClient: SupabaseClient | null;

  constructor(config: ConfigService) {
    const url = config.get<string>("SUPABASE_URL") ?? config.get<string>("NEXT_PUBLIC_SUPABASE_URL");
    const key =
      config.get<string>("SUPABASE_SECRET_KEY") ??
      config.get<string>("SUPABASE_SERVICE_ROLE_KEY") ??
      config.get<string>("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY") ??
      config.get<string>("SUPABASE_ANON_KEY");

    this.adminClient = url && key && !key.includes("replace-with") ? createClient(url, key) : null;
  }
}
