import Link from "next/link";
import { getPlatform, programs } from "@/data/catalog.ts";
import { AppTile } from "@/components/AppTile";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroVisual } from "@/components/HeroVisual";
import { SampleBadge } from "@/components/SampleBadge";
import { IconBonus, IconCheck, IconCheckList, IconCombo } from "@/components/icons";

const brl = (n: number) => `R$ ${n.toLocaleString("pt-BR")}`;

const faqs = [
  {
    q: "É grátis mesmo?",
    a: "Sim. Você não paga nada pra fazer o teste nem pra usar o Corre Certo, nem agora nem depois.",
  },
  {
    q: "Como vocês ganham dinheiro, então?",
    a: "Alguns apps pagam um bônus de indicação quando alguém se cadastra pelo nosso link e começa a fazer entregas. Esse valor sai do app, nunca do seu ganho.",
  },
  {
    q: "Preciso ter moto?",
    a: "Não. Tem app que aceita bike e tem app que aceita carro. O teste só mostra os apps que funcionam com o seu veículo e a sua CNH.",
  },
  {
    q: "Quanto tempo demora a aprovação?",
    a: "Depende do app e da cidade: pode ser de poucos dias a algumas semanas. Mostramos a estimativa de cada um pra você se cadastrar em mais de um ao mesmo tempo e começar no que aprovar primeiro.",
  },
  {
    q: "Posso rodar em mais de um app?",
    a: "Na maioria dos casos, sim, e é o que muita gente faz pra ficar menos tempo parada. Confira as regras de cada app na hora do cadastro.",
  },
  {
    q: "Vocês são do iFood ou de algum outro app?",
    a: "Não. O Corre Certo é independente e não tem vínculo com nenhum aplicativo. A gente está do lado de quem entrega.",
  },
];

export default function Home() {
  const hotBonuses = programs
    .filter((p) => p.city === "sao-paulo" && p.courierBonus > 0)
    .sort((a, b) => b.courierBonus - a.courierBonus)
    .slice(0, 3);

  return (
    <>
      <section className="hero">
        <Header />
        <div className="wrap hero__grid">
          <div>
            <span className="chip">
              <span className="dot" aria-hidden="true" />
              Bônus atualizados toda semana
            </span>
            <h1>
              Os apps certos pro seu <span className="hl">corre.</span>
            </h1>
            <p className="hero__lead">
              Responda 6 perguntas e descubra <strong>quais apps de entrega estão valendo mais a pena na sua cidade</strong>{" "}
              — com o bônus da semana e o passo a passo pra se cadastrar de primeira.
            </p>
            <div className="hero__cta">
              <Link href="/quiz" className="btn btn--block">
                Descobrir meus apps <span className="arrow" aria-hidden="true">→</span>
              </Link>
              <div className="hero__micro">
                <span>Grátis</span>
                <span>Leva 1 minuto</span>
                <span>Sem enviar documento</span>
              </div>
            </div>
          </div>
          <HeroVisual />
        </div>
      </section>
      <div className="road" aria-hidden="true" />

      <section className="wrap values" aria-label="O que você recebe">
        <div className="value">
          <span className="value__icon"><IconBonus /></span>
          <div>
            <strong>Bônus de cada app</strong>
            <span>Quanto cada um paga pra quem começa, na sua cidade.</span>
          </div>
        </div>
        <div className="value">
          <span className="value__icon"><IconCheckList /></span>
          <div>
            <strong>Cadastro sem travar</strong>
            <span>Os documentos que cada app pede, antes de você começar.</span>
          </div>
        </div>
        <div className="value">
          <span className="value__icon"><IconCombo /></span>
          <div>
            <strong>Combo de 2 ou 3 apps</strong>
            <span>Escolhido pro seu veículo e pros seus horários.</span>
          </div>
        </div>
      </section>

      <section className="section wrap" id="como-funciona">
        <span className="kicker">Como funciona</span>
        <h2>Do zero ao primeiro corre em 3 passos.</h2>
        <ol className="steps">
          <li className="step">
            <h3>Conte sobre você</h3>
            <p>Cidade, veículo, CNH e quantas horas por semana você quer rodar.</p>
          </li>
          <li className="step">
            <h3>Receba seu combo</h3>
            <p>Os apps que mais combinam com você agora, com bônus e tempo de aprovação de cada um.</p>
          </li>
          <li className="step">
            <h3>Cadastre do jeito certo</h3>
            <p>Checklist de documentos e link direto pro cadastro. Sem perder tempo com cadastro recusado.</p>
          </li>
        </ol>
        <div style={{ marginTop: 28 }}>
          <Link href="/quiz" className="btn btn--dark">
            Fazer o teste agora <span className="arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="section section--dark">
        <div className="wrap">
          <span className="kicker">Por que mais de um app</span>
          <h2>App parado não paga boleto.</h2>
          <p className="section__lead">
            Pedido não cai o tempo todo no mesmo app. Quem roda em mais de um troca de app quando o movimento cai e passa
            menos tempo esperando.
          </p>
          <div className="tl" role="img" aria-label="Ilustração: com um app há longos intervalos de espera; com três apps os intervalos são preenchidos">
            <div className="tl__row">
              <label>Só 1 app <em>muita espera</em></label>
              <div className="tl__bar">
                <span className="a" style={{ flex: 2 }} />
                <span className="w" style={{ flex: 3 }} />
                <span className="a" style={{ flex: 1.5 }} />
                <span className="w" style={{ flex: 4 }} />
                <span className="a" style={{ flex: 2.5 }} />
                <span className="w" style={{ flex: 2 }} />
              </div>
            </div>
            <div className="tl__row">
              <label>Combo de 3 apps <em>celular tocando</em></label>
              <div className="tl__bar">
                <span className="a" style={{ flex: 2 }} />
                <span className="b" style={{ flex: 2.2 }} />
                <span className="w" style={{ flex: 0.8 }} />
                <span className="a" style={{ flex: 1.5 }} />
                <span className="c" style={{ flex: 2.5 }} />
                <span className="b" style={{ flex: 1.5 }} />
                <span className="a" style={{ flex: 2.5 }} />
                <span className="w" style={{ flex: 0.6 }} />
                <span className="c" style={{ flex: 1.4 }} />
              </div>
              <div className="tl__axis"><span>11h</span><span>14h</span><span>18h</span><span>22h</span></div>
            </div>
            <div className="tl__legend">
              <span><i style={{ background: "var(--coral)" }} />App 1</span>
              <span><i style={{ background: "var(--lime)" }} />App 2</span>
              <span><i style={{ background: "var(--sky)" }} />App 3</span>
              <span><i style={{ background: "#2a2f37" }} />Esperando pedido</span>
            </div>
            <p className="tl__note">Ilustração de um dia de entregas.</p>
          </div>
        </div>
      </section>

      <section className="section section--dark" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="bonus-head">
            <span className="kicker" style={{ marginBottom: 0 }}>Bônus da semana · São Paulo</span>
            <SampleBadge />
          </div>
          <h2 style={{ marginTop: 14 }}>Quem tá pagando pra você começar.</h2>
          <div className="bonus-grid">
            {hotBonuses.map((b) => {
              const p = getPlatform(b.platform)!;
              return (
                <div className="bonus-card" key={b.platform}>
                  <AppTile platform={p} size="lg" />
                  <div>
                    <div className="bonus-card__name">
                      {p.name}
                      {b.hot && <span className="hot">Em alta</span>}
                    </div>
                    <div className="bonus-card__value">até {brl(b.courierBonus)}</div>
                    <div className="bonus-card__cond">{b.condition}</div>
                  </div>
                </div>
              );
            })}
          </div>
          <Link href="/bonus" className="link-arrow" style={{ color: "var(--lime)" }}>
            Ver bônus de todas as cidades <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="section wrap">
        <span className="kicker">Nosso combinado</span>
        <h2>Papo reto com você.</h2>
        <ul className="promises">
          <li>
            <span className="check"><IconCheck /></span>
            <div><b>É grátis. Sempre.</b><span>Você não paga nada pra usar o Corre Certo.</span></div>
          </li>
          <li>
            <span className="check"><IconCheck /></span>
            <div><b>A gente nunca pede seus documentos.</b><span>Nada de foto de CNH, senha ou dinheiro. O cadastro é feito direto no app.</span></div>
          </li>
          <li>
            <span className="check"><IconCheck /></span>
            <div><b>Sem promessa de dinheiro fácil.</b><span>Mostramos o que cada app exige e paga, e você decide.</span></div>
          </li>
          <li>
            <span className="check"><IconCheck /></span>
            <div><b>Independente.</b><span>Não somos nenhum dos apps. Estamos do lado de quem entrega.</span></div>
          </li>
        </ul>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }} id="duvidas">
        <span className="kicker">Dúvidas</span>
        <h2>Perguntas frequentes</h2>
        <div className="faq">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section section--lime">
        <div className="wrap final">
          <h2>Bora descobrir seus apps?</h2>
          <p>Leva 1 minuto. No final você recebe seu combo e o passo a passo de cada cadastro.</p>
          <Link href="/quiz" className="btn btn--dark btn--block" style={{ maxWidth: 420 }}>
            Começar o teste grátis <span className="arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </>
  );
}
