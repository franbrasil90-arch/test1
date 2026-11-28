import { NextResponse, type NextRequest } from "next/server";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

/** Keeps first-touch UTM parameters in a cookie so sign-up clicks can be attributed. */
export function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const utm: Record<string, string> = {};
  for (const k of UTM_KEYS) {
    const v = req.nextUrl.searchParams.get(k);
    if (v) utm[k] = v.slice(0, 100);
  }
  if (Object.keys(utm).length > 0 && !req.cookies.get("cc_utm")) {
    res.cookies.set("cc_utm", JSON.stringify(utm), { maxAge: 60 * 60 * 24 * 30, sameSite: "lax", path: "/" });
  }
  return res;
}

export const config = { matcher: ["/((?!_next|img|r/|icon).*)"] };
