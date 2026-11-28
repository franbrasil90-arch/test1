import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, Check, Closer, Footer, Photo, Topbar } from "@/components/ui";

export const metadata: Metadata = {
  title: "Como funciona e como ganhamos dinheiro",
  description: "Como o Corre Certo escolhe os apps pra você, de onde vêm os dados e como o serviço se mantém de graça.",
};

export default function ComoFunciona() {
  return (
    <>
      <section className="phero phero--img">
        <div className="phero__img">
          <Photo name="comunidade" alt="Grupo de entregadores conversando na calçada" priority />
        </div>
        <Topbar solid={false} />
        <div className="wrap phero__body">
          <nav className="crumbs" aria-label="Você está em">
            <Link href="/">Início</Link> / <span>Como funciona</span>
          </nav>
          <h1>Como funciona</h1>
          <p>Sem letra miúda: como a gente escolhe os apps, de onde vêm os dados e como o Corre Certo se paga.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap" style={{ maxWidth: 820 }}>
          <div className="eyebrow"><b>01</b> O teste</div>
          <h2 className="h2">Como escolhemos seu combo</h2>
          <ol className="steps">
            <li>
              <h3>Filtramos</h3>
              <p>Tiramos da lista os apps que não aceitam o seu veículo ou a sua CNH e os que você já usa.</p>
            </li>
            <li>
              <h3>Comparamos</h3>
              <p>Pesamos o bônus da semana na sua cidade, o volume de pedidos e o tempo de aprovação de cada app.</p>
            </li>
            <li>
              <h3>Ajustamos ao seu ritmo</h3>
              <p>Quem roda muitas horas recebe mais peso em volume. Quem quer começar logo, mais peso em aprovação rápida.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap" style={{ maxWidth: 820 }}>
          <div className="eyebrow"><b>02</b> De onde vêm os dados</div>
          <h2 className="h2">Atualizado toda semana</h2>
          <p className="lead">
            Acompanhamos as páginas oficiais dos apps, notícias e o que entregadores relatam nas comunidades. Cada
            informação é revisada por uma pessoa antes de ir pro site, e cada página mostra a data da última
            atualização.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap" style={{ maxWidth: 820 }}>
          <div className="eyebrow"><b>03</b> Transparência</div>
          <h2 className="h2">Como a gente ganha dinheiro</h2>
          <p className="lead">
            Alguns apps pagam uma comissão de indicação quando alguém se cadastra pelo nosso link e começa a fazer
            entregas. É assim que o Corre Certo se mantém de graça pra você.
          </p>
          <ul className="honest">
            <li>
              <span className="ok"><Check /></span>
              <div><b>Você não paga nada</b><span>A comissão sai do app, nunca do seu ganho.</span></div>
            </li>
            <li>
              <span className="ok"><Check /></span>
              <div><b>A recomendação vem do seu perfil</b><span>Mostramos apps sem bônus e sem comissão quando eles combinam mais com você.</span></div>
            </li>
            <li>
              <span className="ok"><Check /></span>
              <div><b>Seus dados não são vendidos</b><span>Leia a nossa <Link href="/privacidade">política de privacidade</Link>.</span></div>
            </li>
          </ul>
          <Link href="/teste" className="btn" style={{ marginTop: 28 }}>
            Fazer o teste <Arrow />
          </Link>
        </div>
      </section>
      <Closer />
      <Footer />
    </>
  );
}
