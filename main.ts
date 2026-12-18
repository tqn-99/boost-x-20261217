// Boost-X 20261217 — entry point
// Reads the four posted quote URLs and echoes them as JSON.
import { readFileSync } from "node:fs";

const here = new URL(".", import.meta.url);
const text = readFileSync(new URL("POSTS.json", here), "utf8");
const parsed: unknown = JSON.parse(text);

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null;
}

if (!isRecord(parsed) || !Array.isArray(parsed.posts)) {
  throw new Error("POSTS.json shape invalid");
}

const posts = parsed.posts;
if (posts.length !== 4) {
  throw new Error("expected four posts, got " + posts.length);
}

for (const p of posts) {
  if (typeof p !== "string" || !p.includes("/Anusahaa/status/")) {
    throw new Error("bad post url: " + String(p));
  }
}

console.log(JSON.stringify({ edition: "20261217", count: posts.length, posts }, null, 2));
// deterministic: same POSTS.json always prints identical bytes
