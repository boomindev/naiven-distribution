"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseConfig } from "./config";

let cachedClient: SupabaseClient | null = null;

/**
 * Returns a singleton Supabase browser client, or null if env vars are not configured.
 */
export function createClient(): SupabaseClient | null {
  if (cachedClient) {
    return cachedClient;
  }

  const config = getSupabaseConfig();
  if (!config) {
    return null;
  }

  cachedClient = createBrowserClient(config.url, config.anonKey);
  return cachedClient;
}
