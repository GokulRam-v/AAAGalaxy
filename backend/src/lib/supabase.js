import { createClient } from "@supabase/supabase-js";

function getSupabaseEnv() {
  const url =
    process.env.SUPABASE_URL ||
    process.env.VITE_SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    throw new Error(
      "Missing SUPABASE_URL or SUPABASE_PUBLISHABLE_KEY in environment."
    );
  }

  return { url, key };
}

/**
 * Public Supabase client without user session.
 */
export function createAnonClient() {
  const { url, key } = getSupabaseEnv();
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

/**
 * User-scoped Supabase client forwarding the Bearer token from the Express request.
 */
export function createUserClient(req) {
  const { url, key } = getSupabaseEnv();
  const authHeader = req.headers.authorization || "";

  return createClient(url, key, {
    global: authHeader ? { headers: { Authorization: authHeader } } : undefined,
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

/**
 * Extracts and verifies the authenticated Supabase user from the Bearer token.
 */
export async function getRequestUser(req) {
  const authHeader = req.headers.authorization || "";
  if (!authHeader.startsWith("Bearer ")) {
    return { user: null, supabase: createAnonClient() };
  }
  const token = authHeader.slice(7).trim();
  if (!token) {
    return { user: null, supabase: createAnonClient() };
  }

  const supabase = createUserClient(req);
  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data?.user) {
    return { user: null, supabase };
  }
  return { user: data.user, supabase };
}

/**
 * Admin Supabase client using SUPABASE_SERVICE_ROLE_KEY (server-only).
 * Returns null if the key is not configured.
 */
export function createAdminClient() {
  const url =
    process.env.SUPABASE_URL ||
    process.env.VITE_SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !serviceRoleKey) {
    return null;
  }

  return createClient(url, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
