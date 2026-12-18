export interface SupabaseConfig {
  url: string;
  anonKey: string;
}

/**
 * Returns validated Supabase public credentials from environment variables,
 * or null when not yet configured so the app never crashes at boot.
 */
export function getSupabaseConfig(): SupabaseConfig | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!url || !anonKey) {
    return null;
  }

  if (!url.startsWith("https://") && !url.startsWith("http://")) {
    return null;
  }

  return { url, anonKey };
}

export function isSupabaseConfigured(): boolean {
  return getSupabaseConfig() !== null;
}
