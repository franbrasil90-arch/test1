import { NextResponse, type NextRequest } from "next/server";
import { getPlatform, platforms, referralCodes } from "@/data/catalog.ts";
import { MemoryUsageStore, parseSlug, pickCode } from "@/lib/codes.ts";

// In-memory for the MVP: counts reset per server instance. Replace with a
// Supabase-backed UsageStore once the database exists.
const store = new MemoryUsageStore();

export async function GET(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const parsed = parseSlug(slug, platforms.map((p) => p.slug));
  if (!parsed) return NextResponse.redirect(new URL("/quiz", req.url), 302);

  const platform = getPlatform(parsed.platform)!;
  const code = await pickCode(referralCodes, parsed.platform, parsed.city, store);
  if (code) await store.increment(code.id);

  const sid = req.cookies.get("cc_sid")?.value ?? crypto.randomUUID();

  // Structured log line; becomes an insert into `events` with the database.
  console.log(
    JSON.stringify({
      type: "signup_click",
      at: new Date().toISOString(),
      sid,
      platform: parsed.platform,
      city: parsed.city,
      code: code?.id ?? null,
      utm: req.cookies.get("cc_utm")?.value ?? null,
    }),
  );

  const res = NextResponse.redirect(code?.url ?? platform.officialUrl, 302);
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("X-Robots-Tag", "noindex");
  res.cookies.set("cc_sid", sid, { maxAge: 60 * 60 * 24 * 90, sameSite: "lax", httpOnly: true, path: "/" });
  return res;
}
