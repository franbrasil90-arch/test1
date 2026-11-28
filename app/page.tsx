import Link from "next/link";
import { cities, platforms } from "@/data/catalog.ts";
import { guides } from "@/data/guides.ts";
import { Arrow, Badge, BonusBoard, Check, Closer, Footer, JsonLd, Photo, Ticker, Topbar } from "@/components/ui";

const faqs = [
  {
    q: "É grátis mesmo?",
    a: "Sim. Você não paga nada pra fazer o teste nem pra usar o Corre Certo, nem agora nem depois.",
  },
  {
    q: "Como vocês ganham dinheiro, então?",
    a: "Alguns apps pagam uma comissão de indicação quando alguém se cadastra pelo nosso link e começa a entregar. Esse valor sai do app, nunca do seu ganho, e não muda nada no que você recebe.",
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
    a: "Não. O Corre Certo é independente e não tem vínculo com nenhum aplicativo.",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero__photo">
          <Photo name="sp-moto" alt="" priority ratio="portrait" sizes="100vw" />
        </div>
        <Topbar solid={false} />
        <div className="wrap hero__body">
          <span className="tag" style={{ color: "var(--white)" }}>
            <span className="pulse" aria-hidden="true" />
            SP · RJ · BH
          </span>
          <h1 style={{ marginTop: 16 }}>
            Os apps <span className="go">certos</span> pro seu corre.
          </h1>
          <p className="hero__lead">
            Responda 6 perguntas e descubra <b>quais apps de entrega estão valendo mais a pena na sua cidade</b>, com o
            bônus da semana e o passo a passo pra se cadastrar de primeira.
          </p>
          <div className="hero__cta">
            <Link href="/teste" className="btn btn--block btn--on-dark">
              Descobrir meus apps <Arrow />
            </Link>
            <div className="ticks">
              <span><Check size={14} /> Grátis</span>
              <span><Check size={14} /> 1 minuto</span>
              <span><Check size={14} /> Sem enviar documento</span>
            </div>
          </div>
        </div>
      </section>
      <Ticker />

      <section className="section">
        <div className="wrap">
          <div className="promise">
            <div className="promise__item">
              <span className="promise__n">01</span>
              <div>
                <b>Bônus de cada app</b>
                <span>Quanto cada um paga pra quem começa, na sua cidade, atualizado toda semana.</span>
              </div>
            </div>
            <div className="promise__item">
              <span className="promise__n">02</span>
              <div>
                <b>Cadastro sem travar</b>
                <span>Os documentos que cada app pede e os erros que fazem o cadastro voltar.</span>
              </div>
            </div>
            <div className="promise__item">
              <span className="promise__n">03</span>
              <div>
                <b>Combo de 2 ou 3 apps</b>
                <span>Escolhido pro seu veículo, sua CNH e os horários que você quer rodar.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <div className="photo" style={{ aspectRatio: "5 / 4" }}>
            <Photo name="checklist" alt="Mesa com celular, chave da moto, luvas e um caderno com checklist" sizes="(min-width: 980px) 50vw, 100vw" />
          </div>
          <div>
            <div className="eyebrow"><b>01</b> Como funciona</div>
            <h2 className="h2">Do zero ao primeiro corre.</h2>
            <ol className="steps">
              <li>
                <h3>Conte sobre você</h3>
                <p>Cidade, veículo, CNH e quantas horas por semana você quer rodar.</p>
              </li>
              <li>
                <h3>Receba seu combo</h3>
                <p>Os apps que mais combinam com você agora, com bônus e tempo de aprovação.</p>
              </li>
              <li>
                <h3>Cadastre do jeito certo</h3>
                <p>Checklist de documentos e link direto pro cadastro de cada app.</p>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap split split--rev">
          <div className="photo" style={{ aspectRatio: "4 / 5", boxShadow: "6px 6px 0 var(--go)" }}>
            <Photo name="noite" alt="Celular preso no guidão da moto mostrando uma rota, com a cidade à noite ao fundo" ratio="portrait" sizes="(min-width: 980px) 50vw, 100vw" />
          </div>
          <div>
            <div className="eyebrow"><b>02</b> Por que mais de um app</div>
            <h2 className="h2">App parado não paga boleto.</h2>
            <p className="lead">
              Pedido não cai o tempo todo no mesmo app. Quem roda em mais de um troca de app quando o movimento cai e
              passa menos tempo esperando.
            </p>
            <div className="tl" role="img" aria-label="Ilustração: com um app há longos intervalos de espera; com três apps os intervalos são preenchidos">
              <div className="tl__row">
                <label>Só 1 app <em>muita espera</em></label>
                <div className="tl__bar">
                  <span style={{ flex: 2, background: "#EA1D2C" }} />
                  <span className="w" style={{ flex: 3 }} />
                  <span style={{ flex: 1.5, background: "#EA1D2C" }} />
                  <span className="w" style={{ flex: 4 }} />
                  <span style={{ flex: 2.5, background: "#EA1D2C" }} />
                  <span className="w" style={{ flex: 2 }} />
                </div>
              </div>
              <div className="tl__row">
                <label>Combo de 3 <em>celular tocando</em></label>
                <div className="tl__bar">
                  <span style={{ flex: 2, background: "#EA1D2C" }} />
                  <span style={{ flex: 2.2, background: "#FFDD00" }} />
                  <span className="w" style={{ flex: 0.8 }} />
                  <span style={{ flex: 1.5, background: "#EA1D2C" }} />
                  <span style={{ flex: 2.5, background: "#F16622" }} />
                  <span style={{ flex: 1.5, background: "#FFDD00" }} />
                  <span style={{ flex: 2.5, background: "#EA1D2C" }} />
                  <span className="w" style={{ flex: 0.6 }} />
                  <span style={{ flex: 1.4, background: "#F16622" }} />
                </div>
                <div className="tl__axis"><span>11h</span><span>14h</span><span>18h</span><span>22h</span></div>
              </div>
              <div className="tl__legend">
                <span><i style={{ background: "#EA1D2C" }} />App 1</span>
                <span><i style={{ background: "#FFDD00" }} />App 2</span>
                <span><i style={{ background: "#F16622" }} />App 3</span>
                <span><i style={{ background: "#2e2e2e" }} />Esperando</span>
              </div>
            </div>
            <p style={{ marginTop: 10, fontSize: 12, color: "var(--muted-ink)" }}>Ilustração de um dia de entregas.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <div className="eyebrow"><b>03</b> Bônus da semana</div>
            <h2 className="h2">Quem tá pagando pra você começar.</h2>
            <p className="lead">
              Os apps disputam entregadores e pagam bônus pra quem entra. A gente acompanha toda semana, cidade por
              cidade.
            </p>
            <Link href="/bonus" className="btn btn--white" style={{ marginTop: 24 }}>
              Ver todas as cidades <Arrow />
            </Link>
          </div>
          <BonusBoard city="sao-paulo" limit={4} />
        </div>
      </section>

      <section className="section white" style={{ borderTop: "2px solid var(--ink)", borderBottom: "2px solid var(--ink)" }}>
        <div className="wrap">
          <div className="eyebrow"><b>04</b> Os apps</div>
          <h2 className="h2">6 apps. Um teste.</h2>
          <p className="lead">Comida, mercado, pacotes e fretes. Veja o que cada um pede, paga e pra quem combina.</p>
          <div className="apps">
            {platforms.map((p) => (
              <Link key={p.slug} href={`/apps/${p.slug}`} className="appcard">
                <Badge platform={p} size="lg" />
                <b>{p.name}</b>
                <span>{p.kind === "comida" ? "Delivery de comida" : "Pacotes e fretes"}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="eyebrow"><b>05</b> Cidades</div>
          <h2 className="h2">Onde a gente acompanha.</h2>
          <div className="cities">
            {cities.map((c) => (
              <Link key={c.slug} href={`/cidades/${c.slug}`} className="citycard">
                <Photo name={c.image} alt={c.imageAlt} ratio={c.image === "sp-moto" ? "portrait" : "landscape"} sizes="(min-width: 700px) 33vw, 100vw" />
                <div className="citycard__body">
                  <div>
                    <span className="citycard__uf">{c.uf}</span>
                    <h3>{c.name}</h3>
                  </div>
                  <span className="arrow-box"><Arrow /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap split">
          <div className="photo" style={{ aspectRatio: "5 / 4", boxShadow: "6px 6px 0 var(--go)" }}>
            <Photo name="comunidade" alt="Grupo de entregadores conversando na calçada ao lado das motos" sizes="(min-width: 980px) 50vw, 100vw" />
          </div>
          <div>
            <div className="eyebrow"><b>06</b> Nosso combinado</div>
            <p className="quote">
              Papo reto, <span className="go">do lado de quem entrega.</span>
            </p>
            <ul className="honest" style={{ color: "var(--ink)" }}>
              <li>
                <span className="ok"><Check /></span>
                <div><b>Grátis. Sempre.</b><span>Você não paga nada pra usar o Corre Certo.</span></div>
              </li>
              <li>
                <span className="ok"><Check /></span>
                <div><b>Nunca pedimos seus documentos.</b><span>Nada de foto de CNH, senha ou dinheiro. O cadastro é feito direto no app.</span></div>
              </li>
              <li>
                <span className="ok"><Check /></span>
                <div><b>Sem promessa de dinheiro fácil.</b><span>Mostramos o que cada app exige e paga. A decisão é sua.</span></div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="eyebrow"><b>07</b> Guias</div>
          <h2 className="h2">Antes de começar, leia isso.</h2>
          <div className="guides">
            {guides.map((g) => (
              <Link key={g.slug} href={`/guias/${g.slug}`} className="guidecard">
                <Photo name={g.image} alt="" ratio={g.image === "noite" ? "portrait" : "landscape"} sizes="112px" />
                <div className="guidecard__body">
                  <div className="guidecard__kicker">{g.readMinutes} min de leitura</div>
                  <h3>{g.title}</h3>
                  <p>{g.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ maxWidth: 820 }}>
          <div className="eyebrow"><b>08</b> Dúvidas</div>
          <h2 className="h2">Perguntas frequentes</h2>
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Closer />
      <Footer />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </>
  );
}
