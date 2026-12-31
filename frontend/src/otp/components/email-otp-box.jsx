import React, { useEffect, useRef } from "react";
import { Loader2, MailCheck, RefreshCw } from "lucide-react";

/**
 * Reusable 6-digit OTP input box with paste support and resend countdown.
 */
export function EmailOtpBox({
  digits,
  onDigitsChange,
  maskedEmail,
  expiresInSeconds = 600,
  resendCooldown,
  sending = false,
  verifying = false,
  disabled = false,
  autoFocus = false,
  focusTrigger,
  ariaPrefix = "Email",
  onResend,
  onVerifyClick,
  verifyButtonLabel = "VERIFY CODE",
}) {
  const inputRefs = useRef([]);

  useEffect(() => {
    if (!autoFocus && focusTrigger === undefined) return;
    const timer = window.setTimeout(() => {
      inputRefs.current[0]?.focus();
    }, 60);
    return () => window.clearTimeout(timer);
  }, [autoFocus, focusTrigger]);

  const applyDigitsFromIndex = (startIdx, raw) => {
    const cleaned = raw.replace(/\D/g, "");
    if (!cleaned) {
      const next = [...digits];
      next[startIdx] = "";
      onDigitsChange(next);
      return;
    }

    const next = [...digits];
    const chars = cleaned.slice(0, 6 - startIdx).split("");
    chars.forEach((char, offset) => {
      next[startIdx + offset] = char;
    });
    onDigitsChange(next);

    const targetIdx = Math.min(5, startIdx + chars.length);
    inputRefs.current[targetIdx]?.focus();
  };

  const handleChange = (idx, val) => {
    if (disabled || verifying) return;
    if (val.length > 1) {
      applyDigitsFromIndex(idx, val);
      return;
    }
    const digit = val.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[idx] = digit;
    onDigitsChange(next);
    if (digit && idx < 5) {
      inputRefs.current[idx + 1]?.focus();
    }
  };

  const handlePaste = (idx, e) => {
    if (disabled || verifying) return;
    const pasted = e.clipboardData.getData("text");
    const cleaned = pasted.replace(/\D/g, "");
    if (!cleaned) return;
    e.preventDefault();
    const startAt = cleaned.length >= 6 ? 0 : idx;
    applyDigitsFromIndex(startAt, cleaned);
  };

  const handleKeyDown = (idx, e) => {
    if (e.key === "Backspace" && !digits[idx] && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    } else if (e.key === "ArrowLeft" && idx > 0) {
      e.preventDefault();
      inputRefs.current[idx - 1]?.focus();
    } else if (e.key === "ArrowRight" && idx < 5) {
      e.preventDefault();
      inputRefs.current[idx + 1]?.focus();
    }
  };

  const expiryMinutes = Math.max(1, Math.round(expiresInSeconds / 60));
  const codeComplete = digits.every((d) => /^\d$/.test(d));

  return (
    <div className="space-y-3 rounded-lg border border-[#d4af37]/30 bg-[#131313]/75 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-medium tracking-widest uppercase text-[#d0c5af]">
          ENTER 6-DIGIT EMAIL OTP
        </span>
        <button
          type="button"
          onClick={onResend}
          disabled={sending || verifying || resendCooldown > 0}
          className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-wider uppercase text-[#f2ca50] hover:underline disabled:text-[#99907c] disabled:no-underline disabled:cursor-not-allowed cursor-pointer"
        >
          {sending ? (
            <>
              <Loader2 className="h-3 w-3 animate-spin" />
              <span>Sending...</span>
            </>
          ) : resendCooldown > 0 ? (
            <span>Resend in {resendCooldown}s</span>
          ) : (
            <>
              <RefreshCw className="h-3 w-3" />
              <span>Resend OTP</span>
            </>
          )}
        </button>
      </div>

      {maskedEmail && (
        <p className="text-[11px] leading-[16px] text-[#99907c]">
          Code sent to <span className="text-[#d0c5af]">{maskedEmail}</span>{" "}
          &bull; valid for {expiryMinutes} min
        </p>
      )}

      <div className="grid grid-cols-6 gap-1.5 sm:gap-2">
        {digits.map((digit, idx) => (
          <input
            key={idx}
            ref={(el) => {
              inputRefs.current[idx] = el;
            }}
            type="text"
            inputMode="numeric"
            autoComplete={idx === 0 ? "one-time-code" : "off"}
            maxLength={6}
            pattern="[0-9]*"
            disabled={disabled || verifying}
            aria-label={`${ariaPrefix} OTP digit ${idx + 1}`}
            value={digit}
            onChange={(e) => handleChange(idx, e.target.value)}
            onPaste={(e) => handlePaste(idx, e)}
            onKeyDown={(e) => handleKeyDown(idx, e)}
            className="h-10 sm:h-11 w-full rounded-lg border border-[#4d4635]/60 bg-[#1c1b1b] text-center text-[15px] sm:text-[16px] font-semibold text-[#e5e2e1] focus:border-[#d4af37] focus:outline-none focus:ring-1 focus:ring-[#d4af37]/40 disabled:opacity-60 transition-all"
          />
        ))}
      </div>

      {onVerifyClick && (
        <button
          type="button"
          onClick={onVerifyClick}
          disabled={disabled || verifying || sending || !codeComplete}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#d4af37]/50 bg-[#d4af37]/15 py-2.5 text-[12px] font-semibold tracking-[0.08em] uppercase text-[#f2ca50] hover:bg-[#d4af37] hover:text-[#131313] disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer"
        >
          {verifying ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>VERIFYING...</span>
            </>
          ) : (
            <>
              <MailCheck className="h-3.5 w-3.5" />
              <span>{verifyButtonLabel}</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}
