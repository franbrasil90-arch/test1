import type { ReferralCode } from "../data/catalog.ts";

/**
 * Usage counter for referral codes. The MVP ships with an in-memory store
 * (resets on each deploy/instance); swap for a Supabase-backed store once the
 * database exists, without touching the selection logic.
 */
export interface UsageStore {
  uses(codeId: string): Promise<number>;
  increment(codeId: string): Promise<void>;
}

export class MemoryUsageStore implements UsageStore {
  private counts = new Map<string, number>();
  async uses(codeId: string) {
    return this.counts.get(codeId) ?? 0;
  }
  async increment(codeId: string) {
    this.counts.set(codeId, (this.counts.get(codeId) ?? 0) + 1);
  }
}

/**
 * Picks the active code for platform+city with the fewest uses that is still
 * under its cap. Ties break by id so the choice is deterministic.
 */
export async function pickCode(
  codes: ReferralCode[],
  platform: string,
  city: string,
  store: UsageStore,
): Promise<ReferralCode | null> {
  const pool = codes.filter((c) => c.platform === platform && c.city === city && c.active);
  let best: { code: ReferralCode; uses: number } | null = null;
  for (const code of pool) {
    const uses = await store.uses(code.id);
    if (uses >= code.cap) continue;
    if (!best || uses < best.uses || (uses === best.uses && code.id < best.code.id)) {
      best = { code, uses };
    }
  }
  return best?.code ?? null;
}

/** Parses "/r/<platform>-<city>" slugs, e.g. "99food-sao-paulo". */
export function parseSlug(slug: string, platformSlugs: string[]): { platform: string; city: string } | null {
  for (const p of platformSlugs) {
    if (slug.startsWith(`${p}-`) && slug.length > p.length + 1) {
      return { platform: p, city: slug.slice(p.length + 1) };
    }
  }
  return null;
}
