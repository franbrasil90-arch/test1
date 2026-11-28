import {
  getProgram,
  platforms as allPlatforms,
} from "../data/catalog.ts";
import type { License, Platform, ReferralProgram, Vehicle } from "../data/catalog.ts";

export type Hours = "ate15" | "15a30" | "30a45" | "45mais";
export type Goal = "extra" | "principal" | "decidindo";

export interface Profile {
  city: string; // city slug or "outra"
  vehicle: Vehicle;
  license: License;
  hours: Hours;
  using: string[]; // platform slugs already in use
  goal: Goal;
}

export interface Recommendation {
  platform: Platform;
  program?: ReferralProgram;
  score: number;
  reason: string;
}

export interface Result {
  picks: Recommendation[];
  alreadyUsing: Platform[];
  blockedByLicense: Platform[];
}

function licenseAllows(vehicle: Vehicle, license: License): boolean {
  if (vehicle === "bike") return true;
  if (vehicle === "moto") return license === "A" || license === "AB";
  return license === "B" || license === "AB";
}

function approvalScore(p: Platform): number {
  // Faster approval => higher score (0..1).
  const avg = (p.approvalDays[0] + p.approvalDays[1]) / 2;
  return Math.max(0, 1 - avg / 30);
}

function reasonFor(p: Platform, program: ReferralProgram | undefined, profile: Profile, used: Set<string>): string {
  const hotBonus = !!program && program.courierBonus > 0 && !!program.hot;
  if (hotBonus && p.approvalDays[0] >= 10) {
    return "Bônus alto, mas a aprovação demora: cadastre hoje pra não perder a campanha.";
  }
  if (hotBonus && !used.has("hot")) {
    used.add("hot");
    return "Está com um dos maiores bônus da sua cidade nesta semana.";
  }
  if (p.demand === 3) {
    return profile.goal === "principal"
      ? "Tem o maior volume de pedidos: é a base pra quem vive do corre."
      : "Tem o maior volume de pedidos: o celular toca mais.";
  }
  if (p.approvalDays[1] <= 7) return "Aprovação rápida: dá pra começar já nos próximos dias.";
  if (p.approvalDays[0] >= 10) return "A aprovação demora, então vale deixar o cadastro rodando desde já.";
  return "Completa bem os horários em que os outros apps ficam parados.";
}

/** How many apps to suggest, based on weekly hours. */
export function comboSize(hours: Hours): number {
  return hours === "ate15" ? 2 : 3;
}

export function recommend(profile: Profile, platforms: Platform[] = allPlatforms): Result {
  const forVehicle = platforms.filter((p) => p.vehicles.includes(profile.vehicle));
  const licensed = licenseAllows(profile.vehicle, profile.license);

  const blockedByLicense = licensed ? [] : forVehicle;
  const alreadyUsing = forVehicle.filter((p) => profile.using.includes(p.slug));

  const candidates = licensed
    ? forVehicle.filter((p) => !profile.using.includes(p.slug))
    : [];

  const maxBonus = Math.max(
    1,
    ...candidates.map((p) => getProgram(p.slug, profile.city)?.courierBonus ?? 0),
  );

  const fullTime = profile.goal === "principal" || profile.hours === "30a45" || profile.hours === "45mais";

  const scored = candidates.map((p) => {
    const program = getProgram(p.slug, profile.city);
    const bonus = (program?.courierBonus ?? 0) / maxBonus;
    const demand = p.demand / 3;
    const speed = approvalScore(p);
    // Full-timers care more about steady volume; part-timers about a quick start.
    const score = fullTime
      ? 0.4 * bonus + 0.4 * demand + 0.2 * speed
      : 0.4 * bonus + 0.25 * demand + 0.35 * speed;
    return { platform: p, program, score, reason: "" };
  });

  scored.sort((a, b) => b.score - a.score || a.platform.name.localeCompare(b.platform.name));
  const used = new Set<string>();
  for (const r of scored) r.reason = reasonFor(r.platform, r.program, profile, used);

  // Someone already on other apps only needs to complete the combo.
  const wanted = Math.max(1, comboSize(profile.hours) - alreadyUsing.length);

  return { picks: scored.slice(0, wanted), alreadyUsing, blockedByLicense };
}

const VEHICLES: Vehicle[] = ["moto", "bike", "carro"];
const LICENSES: License[] = ["A", "B", "AB", "nenhuma"];
const HOURS: Hours[] = ["ate15", "15a30", "30a45", "45mais"];
const GOALS: Goal[] = ["extra", "principal", "decidindo"];

/** Parses URL search params into a Profile, or returns null if incomplete. */
export function parseProfile(params: Record<string, string | string[] | undefined>): Profile | null {
  const one = (k: string) => {
    const v = params[k];
    return Array.isArray(v) ? v[0] : v;
  };
  const city = one("cidade");
  const vehicle = one("veiculo") as Vehicle | undefined;
  const license = (one("cnh") ?? (vehicle === "bike" ? "nenhuma" : undefined)) as License | undefined;
  const hours = one("horas") as Hours | undefined;
  const goal = one("objetivo") as Goal | undefined;
  const usingRaw = one("usa") ?? "";

  if (!city || !vehicle || !VEHICLES.includes(vehicle)) return null;
  if (!license || !LICENSES.includes(license)) return null;
  if (!hours || !HOURS.includes(hours)) return null;
  if (!goal || !GOALS.includes(goal)) return null;

  const known = new Set(allPlatforms.map((p) => p.slug));
  const using = usingRaw.split(",").filter((s) => known.has(s));

  return { city, vehicle, license, hours, using, goal };
}
