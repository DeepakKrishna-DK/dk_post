import test from "node:test";
import assert from "node:assert/strict";
import {
  sanitizeText,
  validateContactPayload,
  checkRateLimit,
  isDuplicateSubmission,
  resetRateLimiterForTests,
} from "../lib/contact-validation.ts";
import { ADDITIONAL_CERTS, CERTS, EXPERIENCE, PAPERS, PERSONAL_INFO, PROJECTS, SITE_URL } from "../lib/data.ts";
import { getAllPosts, getPostBySlug } from "../lib/mdx.ts";

test("sanitizeText strips control chars and angle brackets", () => {
  const dirty = "Hello\u0000 <script>alert(1)</script>\nWorld";
  assert.equal(sanitizeText(dirty), "Hello scriptalert(1)/script\nWorld");
});

test("validateContactPayload accepts valid submission and normalizes email", () => {
  const res = validateContactPayload({
    name: "Alice Researcher",
    email: "  Alice@Example.COM ",
    message: "Interested in collaborating on security tooling.",
  });
  assert.equal(res.valid, true);
  assert.equal(res.sanitized?.email, "alice@example.com");
  assert.equal(res.sanitized?.name, "Alice Researcher");
});

test("validateContactPayload rejects invalid email and short message", () => {
  const res = validateContactPayload({
    name: "A",
    email: "not-an-email",
    message: "hi",
  });
  assert.equal(res.valid, false);
  assert.ok(res.errors?.name);
  assert.ok(res.errors?.email);
  assert.ok(res.errors?.message);
});

test("validateContactPayload flags honeypot spam", () => {
  const res = validateContactPayload({
    name: "Bot",
    email: "bot@example.com",
    message: "Spam message content here",
    website: "https://spam.example",
  });
  assert.equal(res.valid, true);
  assert.equal(res.isSpam, true);
});

test("checkRateLimit enforces sliding window limit", () => {
  resetRateLimiterForTests();
  const base = 1_700_000_000_000;
  for (let i = 0; i < 5; i++) {
    assert.equal(checkRateLimit("1.2.3.4", 5, 60_000, base + i * 100).allowed, true);
  }
  const blocked = checkRateLimit("1.2.3.4", 5, 60_000, base + 1000);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSeconds > 0);
  assert.equal(checkRateLimit("1.2.3.4", 5, 60_000, base + 61_000).allowed, true);
});

test("isDuplicateSubmission blocks identical rapid submissions", () => {
  resetRateLimiterForTests();
  const now = 1_700_000_000_000;
  assert.equal(isDuplicateSubmission("sig-1", 30_000, now), false);
  assert.equal(isDuplicateSubmission("sig-1", 30_000, now + 5_000), true);
  assert.equal(isDuplicateSubmission("sig-1", 30_000, now + 35_000), false);
});

test("portfolio data integrity checks pass", () => {
  assert.ok(SITE_URL.startsWith("https://"));
  assert.ok(PERSONAL_INFO.resumeUrl.startsWith("https://"));
  assert.ok(EXPERIENCE.length >= 4);
  assert.ok(PROJECTS.length >= 5);
  assert.ok(PAPERS.length >= 3);
  assert.equal(CERTS.length, 6);
  assert.equal(ADDITIONAL_CERTS.length, 4);

  const slugs = new Set(PROJECTS.map((p) => p.slug));
  assert.equal(slugs.size, PROJECTS.length);
  for (const paper of PAPERS) {
    assert.ok(paper.citations?.mla && paper.citations?.apa);
  }
});

test("MDX blog loader reads all markdown posts", () => {
  const posts = getAllPosts();
  assert.ok(posts.length >= 3);
  for (const post of posts) {
    assert.ok(post.slug);
    assert.ok(post.meta.title);
    const loaded = getPostBySlug(post.slug);
    assert.ok(loaded);
  }
});
