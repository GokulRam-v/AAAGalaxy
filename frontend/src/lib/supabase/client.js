import { createClient as createSupabaseClient } from "@supabase/supabase-js";

let browserClient = null;

/**
 * Returns the singleton browser Supabase client configured for Vite React.
 */
export function createClient() {
  if (browserClient) return browserClient;

  const url =
    import.meta.env.VITE_SUPABASE_URL ||
    import.meta.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    import.meta.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  browserClient = createSupabaseClient(url, key);
  return browserClient;
}
