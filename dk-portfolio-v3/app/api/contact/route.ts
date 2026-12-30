import { NextRequest, NextResponse } from "next/server";
import {
  checkRateLimit,
  isDuplicateSubmission,
  validateContactPayload,
} from "@/lib/contact-validation";

const MAX_BODY_BYTES = 16 * 1024; // 16 KB cap

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function isAllowedOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // Non-browser clients / same-origin without Origin header
  try {
    const originHost = new URL(origin).host;
    const requestHost = request.headers.get("host");
    return Boolean(requestHost && originHost === requestHost);
  } catch {
    return false;
  }
}

async function postWithRetry(endpoint: string, payload: Record<string, string>): Promise<Response> {
  let lastError: unknown;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(8000),
      });
      if (response.status < 500 || attempt === 1) {
        return response;
      }
    } catch (err) {
      lastError = err;
      if (attempt === 1) throw err;
    }
  }
  throw lastError instanceof Error ? lastError : new Error("Upstream request failed");
}

export async function POST(request: NextRequest) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json({ error: "Forbidden origin." }, { status: 403 });
  }

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json(
      { error: "Content-Type must be application/json." },
      { status: 415 }
    );
  }

  const contentLength = Number(request.headers.get("content-length") || "0");
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Payload too large." }, { status: 413 });
  }

  const clientIp = getClientIp(request);
  const rate = checkRateLimit(clientIp, 5, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait before trying again." },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  let body: unknown;
  try {
    const rawText = await request.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Payload too large." }, { status: 413 });
    }
    body = JSON.parse(rawText);
  } catch {
    return NextResponse.json({ error: "Malformed JSON body." }, { status: 400 });
  }

  const validation = validateContactPayload(body);
  if (!validation.valid) {
    return NextResponse.json(
      { error: "Please check your form entries.", errors: validation.errors },
      { status: 400 }
    );
  }

  if (validation.isSpam || !validation.sanitized) {
    return NextResponse.json({ ok: true });
  }

  const dedupKey = `${clientIp}:${validation.sanitized.email}:${validation.sanitized.message.slice(0, 64)}`;
  if (isDuplicateSubmission(dedupKey)) {
    return NextResponse.json(
      { error: "Duplicate message detected. Please wait a moment before sending again." },
      { status: 409 }
    );
  }

  const endpoint =
    process.env.FORMSPREE_URL || process.env.NEXT_PUBLIC_FORMSPREE_URL || "";
  if (!endpoint) {
    return NextResponse.json(
      { error: "Contact service is not configured yet. Please email directly." },
      { status: 503 }
    );
  }

  try {
    const upstream = await postWithRetry(endpoint, validation.sanitized);
    if (!upstream.ok) {
      return NextResponse.json(
        { error: "Message delivery failed. Please try again or reach out by email." },
        { status: 502 }
      );
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Message service timed out. Please try again shortly." },
      { status: 504 }
    );
  }
}
