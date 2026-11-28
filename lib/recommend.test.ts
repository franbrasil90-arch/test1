import { test } from "node:test";
import assert from "node:assert/strict";
import { parseProfile, recommend } from "./recommend.ts";
import type { Profile } from "./recommend.ts";

const base: Profile = {
  city: "sao-paulo",
  vehicle: "moto",
  license: "A",
  hours: "30a45",
  using: [],
  goal: "principal",
};

test("full-time moto courier gets 3 apps, all moto-compatible", () => {
  const r = recommend(base);
  assert.equal(r.picks.length, 3);
  for (const p of r.picks) assert.ok(p.platform.vehicles.includes("moto"));
});

test("part-timer gets 2 apps", () => {
  assert.equal(recommend({ ...base, hours: "ate15", goal: "extra" }).picks.length, 2);
});

test("apps already in use are excluded and reduce the combo", () => {
  const r = recommend({ ...base, using: ["ifood"] });
  assert.ok(r.picks.every((p) => p.platform.slug !== "ifood"));
  assert.equal(r.alreadyUsing.length, 1);
  assert.equal(r.picks.length, 2);
});

test("bike riders never see car-only apps", () => {
  const r = recommend({ ...base, vehicle: "bike", license: "nenhuma" });
  assert.ok(r.picks.length > 0);
  for (const p of r.picks) assert.ok(p.platform.vehicles.includes("bike"));
});

test("moto without CNH A gets no picks and a license warning", () => {
  const r = recommend({ ...base, license: "B" });
  assert.equal(r.picks.length, 0);
  assert.ok(r.blockedByLicense.length > 0);
});

test("unknown city still returns picks (without bonus data)", () => {
  const r = recommend({ ...base, city: "outra" });
  assert.equal(r.picks.length, 3);
  assert.ok(r.picks.every((p) => p.program === undefined));
});

test("parseProfile validates and defaults bike license", () => {
  const p = parseProfile({ cidade: "sao-paulo", veiculo: "bike", horas: "ate15", objetivo: "extra", usa: "ifood,xyz" });
  assert.ok(p);
  assert.equal(p!.license, "nenhuma");
  assert.deepEqual(p!.using, ["ifood"]);
  assert.equal(parseProfile({ cidade: "sao-paulo" }), null);
});

test("each pick gets its own reason", () => {
  const r = recommend({ ...base, using: ["ifood"] });
  const reasons = r.picks.map((p) => p.reason);
  assert.equal(new Set(reasons).size, reasons.length);
});
