export interface AppEnv {
  supabaseUrl: string;
  supabaseAnonKey: string;
  apiBaseUrl: string;
  isSupabaseConfigured: boolean;
}

const rawSupabaseUrl = (import.meta.env.VITE_SUPABASE_URL ?? "").trim();
const rawSupabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY ?? "").trim();
const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000")
  .trim()
  .replace(/\/+$/, "");

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

const isPlaceholderUrl =
  !rawSupabaseUrl ||
  rawSupabaseUrl.includes("your-project-id") ||
  !isValidHttpUrl(rawSupabaseUrl);

const isPlaceholderKey =
  !rawSupabaseAnonKey || rawSupabaseAnonKey === "your-supabase-anon-key";

export const env: AppEnv = {
  supabaseUrl: rawSupabaseUrl,
  supabaseAnonKey: rawSupabaseAnonKey,
  apiBaseUrl,
  isSupabaseConfigured: !isPlaceholderUrl && !isPlaceholderKey,
};
