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
