export interface ContactInput {
  name: string;
  email: string;
  message: string;
  website?: string; // Honeypot field
}

export interface ValidationResult {
  valid: boolean;
  sanitized?: {
    name: string;
    email: string;
    message: string;
  };
  errors?: Partial<Record<"name" | "email" | "message", string>>;
  isSpam?: boolean;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Strips ASCII control characters (preserving tabs/newlines) and collapses unsafe tag brackets.
 */
export function sanitizeText(input: string): string {
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .trim();
}

export function validateContactPayload(payload: unknown): ValidationResult {
  if (!payload || typeof payload !== "object") {
    return {
      valid: false,
      errors: { message: "Invalid request payload." },
    };
  }

  const raw = payload as Record<string, unknown>;
  const honeypot = typeof raw.website === "string" ? raw.website.trim() : "";
  if (honeypot.length > 0) {
    return { valid: true, isSpam: true };
  }

  const name = typeof raw.name === "string" ? sanitizeText(raw.name) : "";
  const email = typeof raw.email === "string" ? sanitizeText(raw.email).toLowerCase() : "";
  const message = typeof raw.message === "string" ? sanitizeText(raw.message) : "";

  const errors: Partial<Record<"name" | "email" | "message", string>> = {};

  if (name.length < 2 || name.length > 100) {
    errors.name = "Please enter a name between 2 and 100 characters.";
  }
  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    errors.email = "Please enter a valid email address.";
  }
  if (message.length < 10 || message.length > 5000) {
    errors.message = "Please enter a message between 10 and 5,000 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    sanitized: { name, email, message },
  };
}

// Sliding-window rate limiter & duplicate-submission guard (per runtime instance)
const rateBuckets = new Map<string, number[]>();
const recentSubmissions = new Map<string, number>();

export function checkRateLimit(
  key: string,
  limit = 5,
  windowMs = 60_000,
  now = Date.now()
): { allowed: boolean; retryAfterSeconds: number } {
  const timestamps = (rateBuckets.get(key) ?? []).filter((t) => now - t < windowMs);
  if (timestamps.length >= limit) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
    rateBuckets.set(key, timestamps);
    return { allowed: false, retryAfterSeconds };
  }
  timestamps.push(now);
  rateBuckets.set(key, timestamps);
  return { allowed: true, retryAfterSeconds: 0 };
}

export function isDuplicateSubmission(
  signature: string,
  ttlMs = 30_000,
  now = Date.now()
): boolean {
  for (const [k, ts] of recentSubmissions.entries()) {
    if (now - ts >= ttlMs) recentSubmissions.delete(k);
  }
  const prev = recentSubmissions.get(signature);
  if (prev !== undefined && now - prev < ttlMs) {
    return true;
  }
  recentSubmissions.set(signature, now);
  return false;
}

export function resetRateLimiterForTests(): void {
  rateBuckets.clear();
  recentSubmissions.clear();
}
