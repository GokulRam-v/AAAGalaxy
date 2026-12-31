import { Router } from "express";
import { getRequestUser } from "../lib/supabase.js";

const router = Router();

router.post("/", async (req, res) => {
  const body = req.body ?? {};
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const contact = typeof body.contact === "string" ? body.contact.trim() : "";
  const topic = typeof body.topic === "string" ? body.topic.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2) {
    return res
      .status(400)
      .json({ ok: false, error: "Please enter your name." });
  }
  if (contact.length < 3) {
    return res.status(400).json({
      ok: false,
      error: "Please enter an email address or phone number.",
    });
  }
  if (!topic) {
    return res
      .status(400)
      .json({ ok: false, error: "Please select a support topic." });
  }
  if (message.length < 10) {
    return res.status(400).json({
      ok: false,
      error: "Please enter a short message (at least 10 characters).",
    });
  }

  const { user, supabase } = await getRequestUser(req);
  const ticketId = `#SUP-${Math.floor(1000 + Math.random() * 8999)}`;

  const { error } = await supabase.from("support_inquiries").insert({
    ticket_id: ticketId,
    user_id: user?.id ?? null,
    name,
    contact,
    topic,
    message,
    status: "open",
  });

  if (error) {
    return res.status(500).json({
      ok: false,
      error: error.message || "Unable to submit inquiry.",
    });
  }

  return res.status(201).json({ ok: true, ticketId });
});

export default router;
