import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Instagram,
  Mail,
  Phone,
  Search,
  Send,
} from "lucide-react";
import { apiFetch } from "@/lib/api-client";
import { BRAND_CONTACT, SUPPORT_FAQS, SUPPORT_TOPICS } from "@/lib/data";
import { useStore } from "@/context/store-context";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

/**
 * Direct Phone, Email, and Instagram contact channel cards.
 */
export function DirectContactCards() {
  return (
    <section
      aria-label="Direct Contact and Social Channels"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      <a
        href={BRAND_CONTACT.phoneHref}
        className="group flex flex-col justify-between rounded-xl border border-[#4d4635]/60 bg-[#1c1b1b] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f2ca50]/70 hover:shadow-[0_8px_24px_-6px_rgba(212,175,55,0.2)]"
      >
        <div className="space-y-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d4af37]/40 bg-[#d4af37]/15 text-[#f2ca50]">
            <Phone className="h-5 w-5" strokeWidth={1.75} />
          </div>
          <div>
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#f2ca50]">
              CALL CONCIERGE
            </p>
            <h2 className="mt-1 font-serif text-[20px] font-medium text-[#e5e2e1]">
              {BRAND_CONTACT.phoneDisplay}
            </h2>
            <p className="mt-1 text-[12px] leading-[18px] text-[#d0c5af]">
              Direct studio line for bespoke bookings, urgent dispatch, and bridal styling.
            </p>
          </div>
        </div>
        <span className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.06em] uppercase text-[#f2ca50] group-hover:translate-x-0.5 transition-transform">
          <span>Tap to Call</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </span>
      </a>

      <a
        href={BRAND_CONTACT.emailHref}
        className="group flex flex-col justify-between rounded-xl border border-[#4d4635]/60 bg-[#1c1b1b] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f2ca50]/70 hover:shadow-[0_8px_24px_-6px_rgba(212,175,55,0.2)]"
      >
        <div className="space-y-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d4af37]/40 bg-[#d4af37]/15 text-[#f2ca50]">
            <Mail className="h-5 w-5" strokeWidth={1.75} />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#f2ca50]">
              EMAIL ATELIER
            </p>
            <h2 className="mt-1 truncate font-serif text-[19px] sm:text-[20px] font-medium text-[#e5e2e1]">
              {BRAND_CONTACT.email}
            </h2>
            <p className="mt-1 text-[12px] leading-[18px] text-[#d0c5af]">
              Send custom design references, wholesale requests, or order support queries.
            </p>
          </div>
        </div>
        <span className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.06em] uppercase text-[#f2ca50] group-hover:translate-x-0.5 transition-transform">
          <span>Send Email</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </span>
      </a>

      <a
        href={BRAND_CONTACT.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group sm:col-span-2 lg:col-span-1 flex flex-col justify-between rounded-xl border border-[#d4af37]/45 bg-gradient-to-br from-[#201f1f] via-[#1c1b1b] to-[#131313] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f2ca50] hover:shadow-[0_8px_24px_-6px_rgba(212,175,55,0.22)]"
      >
        <div className="space-y-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#f2ca50]/50 bg-[#d4af37]/20 text-[#f2ca50]">
            <Instagram className="h-5 w-5" strokeWidth={1.75} />
          </div>
          <div>
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#f2ca50]">
              INSTAGRAM COMMUNITY
            </p>
            <h2 className="mt-1 font-serif text-[20px] font-medium text-[#e5e2e1]">
              {BRAND_CONTACT.instagramHandle}
            </h2>
            <p className="mt-1 text-[12px] leading-[18px] text-[#d0c5af]">
              Explore daily studio pours, Kundan bridal reveals, and DM for custom commissions.
            </p>
          </div>
        </div>
        <span className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.06em] uppercase text-[#f2ca50] group-hover:translate-x-0.5 transition-transform">
          <span>Follow on Instagram</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </span>
      </a>
    </section>
  );
}

/**
 * Support & concierge inquiry form backed by Supabase `support_inquiries`.
 */
export function AtelierInquiryForm({
  heading = "Send a Concierge Message",
  subheading = "Share your request and our studio team will respond within 24 hours.",
}) {
  const { isAuthenticated, profile, showToast } = useStore();
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [topic, setTopic] = useState(SUPPORT_TOPICS[0]);
  const [message, setMessage] = useState("");
  const [submittedTicket, setSubmittedTicket] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isAuthenticated) {
      setName((prev) => prev || profile.fullName);
      setContact((prev) => prev || profile.email);
    }
  }, [isAuthenticated, profile.fullName, profile.email]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (!contact.trim()) {
      setError("Please enter an email address or phone number.");
      return;
    }
    if (message.trim().length < 10) {
      setError("Please enter a short message (at least 10 characters).");
      return;
    }

    setSubmitting(true);
    try {
      const res = await apiFetch("/api/support", {
        method: "POST",
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          topic,
          message: message.trim(),
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.ok || !data.ticketId) {
        setError(data.error ?? "Unable to submit your inquiry right now.");
        return;
      }

      setSubmittedTicket(data.ticketId);
      setMessage("");
      showToast(`Support inquiry ${data.ticketId} saved`);
    } catch {
      setError("Network error while sending message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="rounded-2xl border border-[#4d4635]/60 bg-[#1c1b1b]/90 p-5 sm:p-7 space-y-5">
      <div>
        <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#f2ca50]">
          ATELIER DESK
        </span>
        <h2 className="mt-1 font-serif text-[24px] leading-[32px] font-medium text-[#e5e2e1]">
          {heading}
        </h2>
        <p className="mt-1 text-[13px] leading-[19px] text-[#d0c5af]">
          {subheading}
        </p>
      </div>

      {submittedTicket && (
        <div className="flex items-start gap-3 rounded-xl border border-[#d4af37]/45 bg-[#5d4200]/30 p-4 text-[13px]">
          <CheckCircle2 className="h-5 w-5 text-[#f2ca50] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold text-[#f2ca50]">
              Inquiry {submittedTicket} Received
            </p>
            <p className="text-[#d0c5af]">
              Thank you, {name}. For immediate assistance, you can also reach us at{" "}
              <a
                href={BRAND_CONTACT.emailHref}
                className="text-[#f2ca50] underline underline-offset-2"
              >
                {BRAND_CONTACT.email}
              </a>{" "}
              or{" "}
              <a
                href={BRAND_CONTACT.phoneHref}
                className="text-[#f2ca50] underline underline-offset-2"
              >
                {BRAND_CONTACT.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-[#ffb4ab]/40 bg-[#93000a]/25 px-3.5 py-2.5 text-[12px] text-[#ffb4ab]"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="inquiry-name"
              className="mb-1 block text-[11px] font-medium tracking-widest uppercase text-[#d0c5af]"
            >
              YOUR NAME
            </label>
            <Input
              id="inquiry-name"
              type="text"
              placeholder="Ananya Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <label
              htmlFor="inquiry-contact"
              className="mb-1 block text-[11px] font-medium tracking-widest uppercase text-[#d0c5af]"
            >
              EMAIL OR PHONE
            </label>
            <Input
              id="inquiry-contact"
              type="text"
              placeholder="you@example.com or +91 ..."
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              required
            />
          </div>
        </div>

        <div>
          <span className="mb-1.5 block text-[11px] font-medium tracking-widest uppercase text-[#d0c5af]">
            TOPIC
          </span>
          <div className="flex flex-wrap gap-2">
            {SUPPORT_TOPICS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTopic(item)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-[11px] font-medium transition-all cursor-pointer",
                  topic === item
                    ? "bg-[#d4af37] text-[#131313] font-semibold"
                    : "border border-[#4d4635]/60 bg-[#131313] text-[#d0c5af] hover:border-[#d4af37]/50 hover:text-[#f2ca50]"
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="inquiry-message"
            className="mb-1 block text-[11px] font-medium tracking-widest uppercase text-[#d0c5af]"
          >
            HOW CAN WE HELP?
          </label>
          <Textarea
            id="inquiry-message"
            rows={4}
            placeholder="Share order ID, custom resin colors, or question..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#f2ca50] via-[#d4af37] to-[#c9a45c] px-6 py-3.5 text-[13px] font-semibold tracking-[0.08em] uppercase text-[#241a00] shadow-lg hover:brightness-110 active:scale-[0.98] disabled:opacity-70 transition-all duration-200 cursor-pointer"
        >
          <Send className="h-4 w-4" />
          <span>{submitting ? "SENDING..." : "SEND MESSAGE"}</span>
        </button>
      </form>
    </section>
  );
}

/**
 * Searchable FAQ accordion powered by `SUPPORT_FAQS` in `src/lib/site-config.js`.
 */
export function SupportFaqAccordion() {
  const [faqQuery, setFaqQuery] = useState("");
  const [openId, setOpenId] = useState(SUPPORT_FAQS[0].id);

  const normalized = faqQuery.trim().toLowerCase();
  const filteredFaqs = SUPPORT_FAQS.filter(
    (faq) =>
      !normalized ||
      faq.question.toLowerCase().includes(normalized) ||
      faq.answer.toLowerCase().includes(normalized) ||
      faq.category.toLowerCase().includes(normalized)
  );

  return (
    <section className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#f2ca50]">
            KNOWLEDGE BASE
          </span>
          <h2 className="mt-0.5 font-serif text-[24px] leading-[32px] font-medium text-[#e5e2e1]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-[#4d4635]/60 bg-[#1c1b1b] px-3 py-2 sm:w-64 focus-within:border-[#d4af37]">
          <Search className="h-4 w-4 text-[#d4af37] shrink-0" />
          <input
            type="text"
            value={faqQuery}
            onChange={(e) => setFaqQuery(e.target.value)}
            placeholder="Search help topics..."
            aria-label="Search help topics"
            className="w-full bg-transparent text-[13px] text-[#e5e2e1] placeholder:text-[#99907c] focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-2.5">
        {filteredFaqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className="rounded-xl border border-[#4d4635]/60 bg-[#1c1b1b]/90 overflow-hidden transition-colors hover:border-[#f2ca50]/45"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                className="flex w-full items-center justify-between gap-4 px-4 sm:px-5 py-4 text-left cursor-pointer"
              >
                <div className="space-y-1">
                  <span className="text-[10px] font-semibold tracking-[0.12em] uppercase text-[#f2ca50]">
                    {faq.category}
                  </span>
                  <p className="text-[14px] sm:text-[15px] font-medium text-[#e5e2e1]">
                    {faq.question}
                  </p>
                </div>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 shrink-0 text-[#d4af37] transition-transform duration-200",
                    isOpen && "rotate-180"
                  )}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <p className="border-t border-[#4d4635]/35 px-4 sm:px-5 py-3.5 text-[13px] leading-[20px] text-[#d0c5af]">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        {filteredFaqs.length === 0 && (
          <div className="rounded-xl border border-[#4d4635]/40 bg-[#1c1b1b] p-6 text-center text-[13px] text-[#d0c5af]">
            No help topics matched &ldquo;{faqQuery}&rdquo;. Try contacting us directly at{" "}
            <a href={BRAND_CONTACT.emailHref} className="text-[#f2ca50] underline">
              {BRAND_CONTACT.email}
            </a>
            .
          </div>
        )}
      </div>
    </section>
  );
}
