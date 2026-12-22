import { revalidateTag } from "next/cache";
import { timingSafeEqual } from "node:crypto";

/** Versiert Hub calls this after publishing, so changes appear without waiting for the cache to expire. */
export async function POST(req: Request) {
  const secret = process.env.SITE_REVALIDATE_SECRET ?? "";
  const got = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (secret.length < 24 || got.length !== secret.length || !timingSafeEqual(Buffer.from(got), Buffer.from(secret)))
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  let tags: unknown;
  try {
    tags = ((await req.json()) as { tags?: unknown }).tags;
  } catch {
    return Response.json({ error: "Bad request" }, { status: 400 });
  }
  const list = (Array.isArray(tags) ? tags : []).filter((t): t is string => typeof t === "string" && /^site(:[a-z0-9:-]{1,120})?$/.test(t)).slice(0, 20);
  for (const t of list) revalidateTag(t, "max");
  return Response.json({ ok: true, revalidated: list });
}
