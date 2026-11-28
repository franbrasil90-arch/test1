/**
 * Catalog of delivery platforms, cities and referral programs.
 *
 * IMPORTANT: everything below is SAMPLE DATA used to build and test the site.
 * Bonus amounts, approval times and requirements must be replaced with the
 * verified referral inventory (strategy doc, task 0.4) before any real traffic.
 * While SAMPLE_DATA is true the UI shows a "dados de exemplo" badge.
 */

export const SAMPLE_DATA = true;
export const DATA_UPDATED_AT = "2026-11-28";

export type Vehicle = "moto" | "bike" | "carro";
export type License = "A" | "B" | "AB" | "nenhuma";

export interface City {
  slug: string;
  name: string;
  uf: string;
}

export interface Platform {
  slug: string;
  name: string;
  /** Short, honest positioning line shown on result cards. */
  pitch: string;
  vehicles: Vehicle[];
  /** Typical approval time in days [min, max]. */
  approvalDays: [number, number];
  /** Relative order volume 1-3 used by the ranking. */
  demand: 1 | 2 | 3;
  /** Official sign-up page, used when no referral code is available. */
  officialUrl: string;
  requirements: string[];
  /** Tile colour from our own palette (never the platform's brand colour). */
  tone: "lime" | "sand" | "sky" | "coral" | "lilac" | "mint";
}

export interface ReferralProgram {
  platform: string;
  city: string;
  /** New-courier bonus shown to the user, in BRL. 0 = no active campaign. */
  courierBonus: number;
  /** Human-readable condition, e.g. "após 20 entregas em 30 dias". */
  condition: string;
  hot?: boolean;
}

export interface ReferralCode {
  id: string;
  platform: string;
  city: string;
  ambassador: string;
  url: string;
  cap: number;
  active: boolean;
}

export const cities: City[] = [
  { slug: "sao-paulo", name: "São Paulo", uf: "SP" },
  { slug: "rio-de-janeiro", name: "Rio de Janeiro", uf: "RJ" },
  { slug: "belo-horizonte", name: "Belo Horizonte", uf: "MG" },
];

const baseDocs = [
  "Ter 18 anos ou mais",
  "CPF regular",
  "Celular com internet",
  "Conta bancária ou chave Pix no seu nome",
];

export const platforms: Platform[] = [
  {
    slug: "ifood",
    name: "iFood",
    pitch: "O que mais tem pedido. Bom pra ter sempre ligado.",
    vehicles: ["moto", "bike", "carro"],
    approvalDays: [2, 7],
    demand: 3,
    officialUrl: "https://entregador.ifood.com.br/",
    requirements: [...baseDocs, "Moto ou carro: CNH válida e documento do veículo"],
    tone: "coral",
  },
  {
    slug: "99food",
    name: "99Food",
    pitch: "Chegando forte e pagando bônus pra quem entra agora.",
    vehicles: ["moto", "bike"],
    approvalDays: [2, 5],
    demand: 2,
    officialUrl: "https://99app.com/",
    requirements: [...baseDocs, "Moto: CNH categoria A e documento da moto"],
    tone: "sand",
  },
  {
    slug: "keeta",
    name: "Keeta",
    pitch: "App novo em expansão. A aprovação pode demorar, então cadastre cedo.",
    vehicles: ["moto", "bike"],
    approvalDays: [10, 30],
    demand: 2,
    officialUrl: "https://www.keeta.com/",
    requirements: [...baseDocs, "Moto: CNH categoria A e documento da moto"],
    tone: "lime",
  },
  {
    slug: "rappi",
    name: "Rappi",
    pitch: "Bom pra completar horário de almoço e jantar.",
    vehicles: ["moto", "bike"],
    approvalDays: [3, 10],
    demand: 1,
    officialUrl: "https://www.rappi.com.br/",
    requirements: [...baseDocs, "Moto: CNH categoria A e documento da moto"],
    tone: "lilac",
  },
  {
    slug: "lalamove",
    name: "Lalamove",
    pitch: "Entregas maiores e fretes. Combina com carro e moto.",
    vehicles: ["moto", "carro"],
    approvalDays: [2, 7],
    demand: 1,
    officialUrl: "https://www.lalamove.com/pt-br/",
    requirements: [...baseDocs, "CNH válida (A ou B) e documento do veículo"],
    tone: "sky",
  },
  {
    slug: "loggi",
    name: "Loggi",
    pitch: "Pacotes com rota definida. Bom pra quem gosta de previsibilidade.",
    vehicles: ["moto", "carro"],
    approvalDays: [3, 10],
    demand: 1,
    officialUrl: "https://www.loggi.com/",
    requirements: [...baseDocs, "CNH válida (A ou B) e documento do veículo"],
    tone: "mint",
  },
];

/** SAMPLE bonuses — replace with the verified inventory. */
export const programs: ReferralProgram[] = [
  { platform: "99food", city: "sao-paulo", courierBonus: 600, condition: "após 30 entregas em 21 dias", hot: true },
  { platform: "keeta", city: "sao-paulo", courierBonus: 500, condition: "após 40 entregas em 30 dias", hot: true },
  { platform: "ifood", city: "sao-paulo", courierBonus: 150, condition: "após 20 entregas em 14 dias" },
  { platform: "rappi", city: "sao-paulo", courierBonus: 0, condition: "sem campanha ativa" },
  { platform: "lalamove", city: "sao-paulo", courierBonus: 100, condition: "após 10 entregas em 14 dias" },
  { platform: "loggi", city: "sao-paulo", courierBonus: 0, condition: "sem campanha ativa" },

  { platform: "99food", city: "rio-de-janeiro", courierBonus: 400, condition: "após 30 entregas em 21 dias", hot: true },
  { platform: "keeta", city: "rio-de-janeiro", courierBonus: 450, condition: "após 40 entregas em 30 dias" },
  { platform: "ifood", city: "rio-de-janeiro", courierBonus: 100, condition: "após 20 entregas em 14 dias" },
  { platform: "rappi", city: "rio-de-janeiro", courierBonus: 80, condition: "após 15 entregas em 14 dias" },
  { platform: "lalamove", city: "rio-de-janeiro", courierBonus: 0, condition: "sem campanha ativa" },
  { platform: "loggi", city: "rio-de-janeiro", courierBonus: 0, condition: "sem campanha ativa" },

  { platform: "99food", city: "belo-horizonte", courierBonus: 350, condition: "após 25 entregas em 21 dias" },
  { platform: "keeta", city: "belo-horizonte", courierBonus: 500, condition: "após 40 entregas em 30 dias", hot: true },
  { platform: "ifood", city: "belo-horizonte", courierBonus: 120, condition: "após 20 entregas em 14 dias" },
  { platform: "rappi", city: "belo-horizonte", courierBonus: 0, condition: "sem campanha ativa" },
  { platform: "lalamove", city: "belo-horizonte", courierBonus: 80, condition: "após 10 entregas em 14 dias" },
  { platform: "loggi", city: "belo-horizonte", courierBonus: 0, condition: "sem campanha ativa" },
];

/**
 * SAMPLE referral codes. Real codes come from ambassadors (task 0.5).
 * Placeholder URLs point at each platform's official page.
 */
export const referralCodes: ReferralCode[] = programs.flatMap((p) => {
  const platform = platforms.find((x) => x.slug === p.platform)!;
  return [1, 2].map((n) => ({
    id: `${p.platform}-${p.city}-${n}`,
    platform: p.platform,
    city: p.city,
    ambassador: `embaixador-${n}`,
    url: platform.officialUrl,
    cap: 50,
    active: true,
  }));
});

export function getCity(slug: string | undefined): City | undefined {
  return cities.find((c) => c.slug === slug);
}

export function getPlatform(slug: string): Platform | undefined {
  return platforms.find((p) => p.slug === slug);
}

export function getProgram(platform: string, city: string): ReferralProgram | undefined {
  return programs.find((p) => p.platform === platform && p.city === city);
}
