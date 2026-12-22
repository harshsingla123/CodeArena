import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const scryptAsync = promisify(scrypt);

export const isValidPassword = (password) =>
  typeof password === "string" && password.length >= 6 && password.length <= 128;

export async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const key = await scryptAsync(password, salt, 64);
  return `${salt}:${key.toString("hex")}`;
}

export async function verifyPassword(password, stored) {
  if (!isValidPassword(password) || !stored) return false;
  const [salt, key] = stored.split(":");
  return timingSafeEqual(await scryptAsync(password, salt, 64), Buffer.from(key, "hex"));
}

const MAX_TRIES = 5;
const BLOCK_MS = 60_000;
// shortcut: tries are kept in this process's memory, move to MongoDB/Redis when running more than one server
const tries = new Map();

// Counts a try and returns false if the key is blocked. Call it before verifying, so parallel requests can't skip the limit.
export function takeTry(key, now = Date.now()) {
  for (const [k, entry] of tries) if (entry.expiresAt <= now) tries.delete(k);
  const count = tries.get(key)?.count ?? 0;
  if (count >= MAX_TRIES) return false;
  tries.set(key, { count: count + 1, expiresAt: now + BLOCK_MS });
  return true;
}

export const clearTries = (key) => tries.delete(key);
