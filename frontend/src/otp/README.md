# AAA Galaxy Email OTP Service

Dedicated module for generating, hashing, sending (via Gmail SMTP + Google App Password), and verifying 6-digit email OTPs across:
- **Login** (`purpose: "login"` in `/login` and `/signin`)
- **Forgot / Reset Password** (`purpose: "forgot-password"` in `/forgot-password`)
- **Sign Up Email Verification** (`purpose: "signup"` in `/signup`)

## Setup (Google App Password)

1. Enable **2-Step Verification** on the Google account you want to send emails from.
2. Go to **Google Account -> Security -> App passwords** and create a new App Password (16 characters).
3. Open `frontend/.env.local` and set:
   ```env
   GMAIL_USER=aaagalaxy777@gmail.com
   GMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx
   ```
   *(Spaces in the 16-character Google App Password are stripped automatically.)*
4. Restart the Next.js server (`npm run dev` inside `frontend`).

## Module Structure

- `config.ts` — Reads and validates Gmail SMTP & OTP policy env vars (`GMAIL_USER`, `GMAIL_APP_PASSWORD`, expiry, cooldown, max attempts).
- `store.ts` — Cryptographic 6-digit OTP generator (`crypto.randomInt`), HMAC-SHA256 hashing, timing-safe comparison, signed challenge tokens, cooldown & rate limiting.
- `templates.ts` — Luxury AAA Galaxy HTML + plain-text email templates per purpose (`login`, `forgot-password`, `signup`).
- `mailer.ts` — `nodemailer` Gmail SMTP (`smtp.gmail.com:465`) sender and credential verifier.
- `service.ts` — Orchestrates `sendEmailOtp`, `verifyEmailOtp`, and `getOtpServiceStatus`.
- `server.ts` — Server-only barrel exports (used by `/api/otp/*` route handlers).
- `client.ts` — Browser-safe client SDK (`requestEmailOtp`, `confirmEmailOtp`, `fetchOtpStatus`).
- `components/email-otp-box.tsx` — Reusable 6-digit OTP input widget with paste support and resend countdown.

## API Endpoints

- `POST /api/otp/send` — `{ email, purpose, recipientName? }`
- `POST /api/otp/verify` — `{ email, purpose, otp, challengeToken? }`
- `GET /api/otp/status` — Returns non-secret config readiness (`?checkSmtp=true` tests Gmail SMTP login).
