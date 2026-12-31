import { Router } from "express";
import { getRequestUser } from "../lib/supabase.js";

const router = Router();

router.post("/redeem", async (req, res) => {
  const { user, supabase } = await getRequestUser(req);
  if (!user) {
    return res.status(401).json({
      ok: false,
      error: "Please sign in to redeem loyalty rewards.",
    });
  }

  const body = req.body ?? {};
  const rewardSlug =
    typeof body.rewardId === "string" ? body.rewardId.trim() : "";
  if (!rewardSlug) {
    return res
      .status(400)
      .json({ ok: false, error: "Missing reward identifier." });
  }

  const { data, error } = await supabase.rpc("redeem_loyalty_reward", {
    p_reward_slug: rewardSlug,
  });

  if (error) {
    const msg = error.message || "Unable to redeem reward.";
    const needsSql =
      msg.includes("Could not find the function") ||
      msg.includes("does not exist");
    return res.status(400).json({
      ok: false,
      error: needsSql
        ? "Database loyalty RPC is missing. Run frontend/supabase/02_seed_and_rpcs.sql in Supabase SQL Editor."
        : msg,
    });
  }

  return res.json({ ok: true, ...(data ?? {}) });
});

export default router;
