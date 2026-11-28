import { test } from "node:test";
import assert from "node:assert/strict";
import { MemoryUsageStore, parseSlug, pickCode } from "./codes.ts";
import type { ReferralCode } from "../data/catalog.ts";

const mk = (id: string, cap: number, active = true): ReferralCode => ({
  id,
  platform: "ifood",
  city: "sao-paulo",
  ambassador: "x",
  url: `https://example.com/${id}`,
  cap,
  active,
});

test("100 clicks spread across codes and never exceed a cap", async () => {
  const codes = [mk("a", 30), mk("b", 40), mk("c", 50), mk("off", 999, false)];
  const store = new MemoryUsageStore();
  let served = 0;
  for (let i = 0; i < 100; i++) {
    const c = await pickCode(codes, "ifood", "sao-paulo", store);
    if (!c) break;
    await store.increment(c.id);
    served++;
  }
  assert.equal(served, 100);
  assert.ok((await store.uses("a")) <= 30);
  assert.ok((await store.uses("b")) <= 40);
  assert.ok((await store.uses("c")) <= 50);
  assert.equal(await store.uses("off"), 0);
});

test("returns null when every code is capped", async () => {
  const codes = [mk("a", 1)];
  const store = new MemoryUsageStore();
  await store.increment("a");
  assert.equal(await pickCode(codes, "ifood", "sao-paulo", store), null);
});

test("parseSlug handles platform names with digits and hyphenated cities", () => {
  assert.deepEqual(parseSlug("99food-rio-de-janeiro", ["ifood", "99food"]), {
    platform: "99food",
    city: "rio-de-janeiro",
  });
  assert.equal(parseSlug("unknown-sp", ["ifood"]), null);
  assert.equal(parseSlug("ifood-", ["ifood"]), null);
});
