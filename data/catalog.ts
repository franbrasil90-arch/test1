/**
 * Catalog of delivery platforms, cities and referral programs.
 *
 * IMPORTANT: bonus amounts, approval times, requirements and referral codes
 * below are SAMPLE DATA used to build and test the site. Replace them with the
 * verified referral inventory (strategy doc, task 0.4) before real traffic.
 * While SAMPLE_DATA is true the UI shows a "dados de exemplo" label.
 *
 * Brand colours: best available values, to be confirmed against each
 * platform's official brand guidelines before launch.
 */

export const SAMPLE_DATA = true;
export const DATA_UPDATED_AT = "2026-11-28";

export type Vehicle = "moto" | "bike" | "carro";
export type License = "A" | "B" | "AB" | "nenhuma";

export interface City {
  slug: string;
  name: string;
  uf: string;
  image: string;
  imageAlt: string;
  intro: string;
  tip: string;
}

export interface Platform {
  slug: string;
  name: string;
  /** Official brand colour and the text colour used on top of it. */
  brand: string;
  onBrand: string;
  /** Short, honest positioning line shown on result cards. */
  pitch: string;
  about: string;
  goodFor: string[];
  watchOut: string[];
  vehicles: Vehicle[];
  /** Typical approval time in days [min, max]. */
  approvalDays: [number, number];
  /** Relative order volume 1-3 used by the ranking. */
  demand: 1 | 2 | 3;
  kind: "comida" | "pacotes";
  /** Official sign-up page, used when no referral code is available. */
  officialUrl: string;
  requirements: string[];
}

export interface ReferralProgram {
  platform: string;
  city: string;
  /** New-courier bonus shown to the user, in BRL. 0 = no active campaign. */
  courierBonus: number;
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
  {
    slug: "sao-paulo",
    name: "São Paulo",
    uf: "SP",
    image: "sp-moto",
    imageAlt: "Entregador de moto sorrindo numa avenida de São Paulo no fim da tarde",
    intro:
      "A maior praça de entregas do país. Tem pedido o dia inteiro, mas também tem muita gente rodando: quem combina dois ou três apps fica menos tempo parado.",
    tip: "Almoço no centro expandido e jantar nos bairros residenciais costumam ser os horários mais disputados.",
  },
  {
    slug: "rio-de-janeiro",
    name: "Rio de Janeiro",
    uf: "RJ",
    image: "rio-bike",
    imageAlt: "Entregadora de bicicleta na ciclovia da orla de Copacabana pela manhã",
    intro:
      "Cidade boa pra começar de bike: orla plana, ciclovias longas e muito pedido na Zona Sul. De moto, a Zona Norte e a Barra abrem mais opções.",
    tip: "Com bike, foque em regiões planas e em raios curtos de entrega pra fazer mais pedidos por hora.",
  },
  {
    slug: "belo-horizonte",
    name: "Belo Horizonte",
    uf: "MG",
    image: "bh-moto",
    imageAlt: "Entregador de moto subindo uma rua de Belo Horizonte ao anoitecer",
    intro:
      "Praça em crescimento, com apps novos abrindo vagas e pagando bônus pra quem entra. As ladeiras fazem a moto valer mais que a bike na maior parte da cidade.",
    tip: "Os apps que estão chegando agora costumam ter menos concorrência nas primeiras semanas.",
  },
];

const baseDocs = [
  "Ter 18 anos ou mais",
  "CPF regular",
  "Celular com internet e GPS",
  "Conta bancária ou chave Pix no seu nome",
];

export const platforms: Platform[] = [
  {
    slug: "ifood",
    name: "iFood",
    brand: "#EA1D2C",
    onBrand: "#FFFFFF",
    pitch: "O que mais tem pedido. Bom pra ter sempre ligado.",
    about:
      "O maior app de delivery de comida do Brasil. É o app com mais pedidos na maioria das cidades, o que ajuda quem quer manter o celular tocando.",
    goodFor: ["Volume de pedidos o dia todo", "Aceita moto, bike e carro", "Bom como app principal do combo"],
    watchOut: ["Muita gente rodando nos horários de pico", "Regras e taxas mudam por região"],
    vehicles: ["moto", "bike", "carro"],
    approvalDays: [2, 7],
    demand: 3,
    kind: "comida",
    officialUrl: "https://entregador.ifood.com.br/",
    requirements: [...baseDocs, "Moto ou carro: CNH válida e documento do veículo (CRLV)"],
  },
  {
    slug: "99food",
    name: "99Food",
    brand: "#FFDD00",
    onBrand: "#111111",
    pitch: "Chegando forte e pagando bônus pra quem entra agora.",
    about:
      "O delivery de comida da 99. Está em expansão e costuma oferecer bônus pra atrair entregadores nas cidades onde está crescendo.",
    goodFor: ["Bônus de entrada em várias cidades", "Menos concorrência por ser mais novo", "Combina bem com o iFood"],
    watchOut: ["Volume ainda menor que o dos maiores", "Campanhas de bônus duram pouco"],
    vehicles: ["moto", "bike"],
    approvalDays: [2, 5],
    demand: 2,
    kind: "comida",
    officialUrl: "https://99app.com/",
    requirements: [...baseDocs, "Moto: CNH categoria A e documento da moto (CRLV)"],
  },
  {
    slug: "keeta",
    name: "Keeta",
    brand: "#FFD100",
    onBrand: "#111111",
    pitch: "App novo em expansão. A aprovação pode demorar, então cadastre cedo.",
    about:
      "App de delivery de comida que chegou ao Brasil recentemente e está abrindo novas cidades. Em fase de crescimento, tende a investir em quem entra cedo.",
    goodFor: ["Campanhas fortes de entrada", "Concorrência menor entre entregadores", "Bom segundo ou terceiro app"],
    watchOut: ["Aprovação pode levar semanas", "Ainda não está em todas as regiões"],
    vehicles: ["moto", "bike"],
    approvalDays: [10, 30],
    demand: 2,
    kind: "comida",
    officialUrl: "https://www.keeta.com/",
    requirements: [...baseDocs, "Moto: CNH categoria A e documento da moto (CRLV)"],
  },
  {
    slug: "rappi",
    name: "Rappi",
    brand: "#FF441F",
    onBrand: "#FFFFFF",
    pitch: "Bom pra completar horário de almoço e jantar.",
    about:
      "App de delivery de comida, mercado e farmácia. Funciona bem como complemento pra preencher os horários em que os outros apps ficam parados.",
    goodFor: ["Pedidos de mercado e farmácia", "Aceita bike", "Completa horários vazios"],
    watchOut: ["Volume varia muito por bairro"],
    vehicles: ["moto", "bike"],
    approvalDays: [3, 10],
    demand: 1,
    kind: "comida",
    officialUrl: "https://www.rappi.com.br/",
    requirements: [...baseDocs, "Moto: CNH categoria A e documento da moto (CRLV)"],
  },
  {
    slug: "lalamove",
    name: "Lalamove",
    brand: "#F16622",
    onBrand: "#FFFFFF",
    pitch: "Entregas maiores e fretes. Combina com carro e moto.",
    about:
      "App de entregas de pacotes e fretes sob demanda. As corridas tendem a ser mais longas e com valores maiores que as de comida.",
    goodFor: ["Corridas maiores", "Bom pra quem tem carro", "Horários menos concentrados nas refeições"],
    watchOut: ["Menos pedidos por hora que delivery de comida", "Custo de combustível pesa mais"],
    vehicles: ["moto", "carro"],
    approvalDays: [2, 7],
    demand: 1,
    kind: "pacotes",
    officialUrl: "https://www.lalamove.com/pt-br/",
    requirements: [...baseDocs, "CNH válida (A ou B) e documento do veículo (CRLV)"],
  },
  {
    slug: "loggi",
    name: "Loggi",
    brand: "#0072EF",
    onBrand: "#FFFFFF",
    pitch: "Pacotes com rota definida. Bom pra quem gosta de previsibilidade.",
    about:
      "Empresa de logística que entrega pacotes de e-commerce. Em vez de pedidos soltos, você costuma pegar uma rota com várias entregas.",
    goodFor: ["Rotinas mais previsíveis", "Bom pra quem tem carro", "Pouca dependência de horário de refeição"],
    watchOut: ["Depende de pegar rota no centro de distribuição", "Menos flexível que delivery de comida"],
    vehicles: ["moto", "carro"],
    approvalDays: [3, 10],
    demand: 1,
    kind: "pacotes",
    officialUrl: "https://www.loggi.com/",
    requirements: [...baseDocs, "CNH válida (A ou B) e documento do veículo (CRLV)"],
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

export const vehicleLabel: Record<Vehicle, string> = { moto: "Moto", bike: "Bike", carro: "Carro" };
