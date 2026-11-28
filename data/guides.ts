export interface GuideSection {
  heading: string;
  body?: string[];
  list?: string[];
}

export interface Guide {
  slug: string;
  title: string;
  short: string;
  description: string;
  image: string;
  imageAlt: string;
  readMinutes: number;
  sections: GuideSection[];
}

export const guides: Guide[] = [
  {
    slug: "documentos-para-ser-entregador",
    title: "Documentos pra ser entregador: o checklist completo",
    short: "Documentos",
    description:
      "O que separar antes de se cadastrar nos apps de entrega, por tipo de veículo, e os erros que mais fazem o cadastro voltar.",
    image: "checklist",
    imageAlt: "Mesa com celular, chave da moto, luvas e um caderno com checklist",
    readMinutes: 4,
    sections: [
      {
        heading: "O básico que todo app pede",
        list: [
          "Ter 18 anos ou mais",
          "CPF regular na Receita Federal",
          "Celular com internet, GPS e câmera funcionando",
          "Conta bancária ou chave Pix no seu nome (não pode ser de outra pessoa)",
          "Foto de rosto (selfie) pra confirmar a identidade",
        ],
      },
      {
        heading: "Se for de moto",
        list: [
          "CNH categoria A válida",
          "Documento da moto (CRLV) em dia",
          "Alguns apps pedem a observação EAR (exerce atividade remunerada) na CNH: confira no cadastro",
        ],
      },
      {
        heading: "Se for de carro",
        list: ["CNH categoria B válida", "Documento do carro (CRLV) em dia"],
      },
      {
        heading: "Se for de bike",
        body: [
          "Na maioria dos apps que aceitam bicicleta, você não precisa de CNH. Basta o documento com foto, o CPF e a conta no seu nome.",
        ],
      },
      {
        heading: "Os erros que mais fazem o cadastro voltar",
        list: [
          "Foto escura, tremida ou com reflexo no documento",
          "Documento cortado na foto (as quatro pontas precisam aparecer)",
          "Selfie com boné, óculos escuros ou fundo muito iluminado",
          "Conta bancária em nome de outra pessoa",
          "CNH vencida ou com categoria diferente do veículo",
        ],
      },
      {
        heading: "Dica de quem já roda",
        body: [
          "Tire as fotos de todos os documentos de uma vez, de dia, perto de uma janela e em cima de uma mesa escura. Assim você usa as mesmas fotos em todos os apps e se cadastra em vários no mesmo dia.",
        ],
      },
    ],
  },
  {
    slug: "rodar-em-varios-apps",
    title: "Vale a pena rodar em mais de um app?",
    short: "Vários apps",
    description:
      "Por que tantos entregadores trabalham com dois ou três apps ao mesmo tempo, como organizar o dia e o que observar nas regras de cada um.",
    image: "noite",
    imageAlt: "Celular preso no guidão da moto mostrando uma rota, com luzes da cidade ao fundo",
    readMinutes: 3,
    sections: [
      {
        heading: "Por que mais de um",
        body: [
          "Cada app tem seus horários fortes e fracos. Quando um fica parado, outro pode estar tocando. Ter mais de uma opção ligada diminui o tempo esperando pedido.",
          "Outra vantagem: se um app bloquear sua conta pra revisão ou mudar as regras, você não fica sem renda de um dia pro outro.",
        ],
      },
      {
        heading: "Como montar o combo",
        list: [
          "Um app de alto volume como base",
          "Um app que esteja pagando bônus de entrada na sua cidade",
          "Se tiver carro ou moto, um app de pacotes pros horários fora das refeições",
        ],
      },
      {
        heading: "Cuidados",
        list: [
          "Leia as regras de cada app sobre aceitar e cancelar pedidos",
          "Não aceite dois pedidos que você não consiga cumprir no prazo",
          "Anote quanto ganhou em cada app por semana pra saber qual vale mais o seu tempo",
        ],
      },
    ],
  },
  {
    slug: "moto-bike-ou-carro",
    title: "Moto, bike ou carro: qual escolher pra entregar",
    short: "Veículo",
    description:
      "Os prós e contras de cada veículo pra quem está começando nas entregas, e quais apps aceitam cada um.",
    image: "carro",
    imageAlt: "Entregador colocando caixas no porta-malas de um carro",
    readMinutes: 4,
    sections: [
      {
        heading: "Moto",
        body: ["É o veículo mais aceito pelos apps e o que faz mais entregas por hora na maioria das cidades."],
        list: ["Precisa de CNH A", "Custo com combustível e manutenção", "Aceita na maioria dos apps de comida e de pacotes"],
      },
      {
        heading: "Bike",
        body: ["Custo baixo pra começar e sem CNH. Funciona melhor em regiões planas e com raio de entrega curto."],
        list: ["Não precisa de CNH na maioria dos apps", "Ganho depende muito da região", "Aceita em vários apps de comida"],
      },
      {
        heading: "Carro",
        body: ["Abre espaço pra entregas maiores e de pacotes, que costumam pagar mais por corrida."],
        list: ["Precisa de CNH B", "Combustível e estacionamento pesam", "Forte nos apps de pacotes e fretes"],
      },
    ],
  },
  {
    slug: "primeira-semana",
    title: "Sua primeira semana como entregador",
    short: "Primeira semana",
    description:
      "Do cadastro aprovado à primeira entrega: como se preparar, que horários rodar e como evitar os erros de quem está começando.",
    image: "comunidade",
    imageAlt: "Grupo de entregadores conversando na calçada ao lado das motos",
    readMinutes: 4,
    sections: [
      {
        heading: "Antes de ligar o app",
        list: [
          "Bag térmica limpa e bem fechada",
          "Suporte de celular firme e carregador",
          "Capa de chuva e protetor solar",
          "Água e um lanche: o primeiro dia costuma ser mais longo",
        ],
      },
      {
        heading: "Os primeiros dias",
        body: [
          "Comece pelos horários de almoço e jantar, quando tem mais pedido. Fique perto de regiões com muitos restaurantes e não se afaste demais de casa nos primeiros dias.",
          "Muitos bônus de entrada exigem um número mínimo de entregas num prazo. Confira a regra no app e planeje os dias pra bater a meta.",
        ],
      },
      {
        heading: "Converse com quem já roda",
        body: [
          "Os pontos de espera perto de shoppings e restaurantes são o melhor lugar pra aprender: quem está há mais tempo sabe quais regiões tocam mais e quais apps estão pagando melhor.",
        ],
      },
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
