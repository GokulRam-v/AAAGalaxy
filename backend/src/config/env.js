import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const backendRoot = path.resolve(__dirname, "../..");
const frontendRoot = path.resolve(backendRoot, "../frontend");

// Load env files in priority order without overwriting already-set shell variables
for (const envPath of [
  path.join(backendRoot, ".env.local"),
  path.join(backendRoot, ".env"),
  path.join(frontendRoot, ".env.local"),
  path.join(frontendRoot, ".env"),
]) {
  if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath });
  }
}

export const SERVER_PORT = Number(process.env.PORT || 5000);
export const CLIENT_ORIGIN =
  process.env.CLIENT_ORIGIN || "http://localhost:3000";

/**
 * Returns normalized origins allowed by CORS in local dev and Vercel deployments.
 */
export function getAllowedOrigins() {
  const configured = CLIENT_ORIGIN.split(",")
    .map((origin) => origin.trim().replace(/\/$/, ""))
    .filter(Boolean);

  for (const host of [
    process.env.VERCEL_URL,
    process.env.VERCEL_BRANCH_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
  ]) {
    const trimmed = host?.trim();
    if (trimmed) {
      configured.push(
        `https://${trimmed.replace(/^https?:\/\//, "").replace(/\/$/, "")}`
      );
    }
  }

  return new Set(configured);
}
