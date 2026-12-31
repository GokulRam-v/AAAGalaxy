import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api-client";
import { createClient } from "@/lib/supabase/client";

/**
 * Simple diagnostic view at /test to verify Supabase table counts, auth status, and Express API health.
 */
export default function TestPage() {
  const [state, setState] = useState({
    loading: true,
    errors: {},
  });

  useEffect(() => {
    const run = async () => {
      const supabase = createClient();
      const [productsRes, collectionsRes, rewardsRes, userRes, apiHealth] =
        await Promise.all([
          supabase.from("products").select("id", { count: "exact", head: true }),
          supabase
            .from("collections")
            .select("id", { count: "exact", head: true }),
          supabase
            .from("loyalty_rewards")
            .select("id", { count: "exact", head: true }),
          supabase.auth.getUser(),
          apiFetch("/api/health")
            .then(async (res) => ({
              ok: res.ok,
              status: res.status,
              body: await res.json().catch(() => null),
            }))
            .catch((err) => ({
              ok: false,
              error: err instanceof Error ? err.message : "Backend unreachable",
            })),
        ]);

      const errors = {};
      if (productsRes.error) errors.products = productsRes.error.message;
      if (collectionsRes.error)
        errors.collections = collectionsRes.error.message;
      if (rewardsRes.error) errors.loyalty_rewards = rewardsRes.error.message;
      if (userRes.error && userRes.error.name !== "AuthSessionMissingError") {
        errors.auth = userRes.error.message;
      }
      if (!apiHealth.ok) {
        errors.backend = apiHealth.error || `HTTP ${apiHealth.status}`;
      }

      setState({
        loading: false,
        productsCount: productsRes.count ?? 0,
        collectionsCount: collectionsRes.count ?? 0,
        rewardsCount: rewardsRes.count ?? 0,
        signedInEmail: userRes.data.user?.email ?? null,
        backendHealth: apiHealth.body ?? null,
        errors,
      });
    };

    void run();
  }, []);

  return (
    <main className="min-h-screen bg-[#131313] text-[#e5e2e1] p-6">
      <div className="mx-auto max-w-xl rounded-xl border border-[#4d4635] bg-[#1c1b1b] p-6 space-y-3">
        <h1 className="font-serif text-xl text-[#f2ca50]">
          AAA Galaxy — Connection Check
        </h1>
        <pre className="overflow-x-auto rounded-lg bg-[#0e0e0e] p-4 text-xs text-[#d0c5af]">
          {JSON.stringify(state, null, 2)}
        </pre>
      </div>
    </main>
  );
}
