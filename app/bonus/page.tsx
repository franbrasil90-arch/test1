import type { Metadata } from "next";
import Link from "next/link";
import { DATA_UPDATED_AT, cities } from "@/data/catalog.ts";
import { Arrow, BonusBoard, Closer, Footer, Sample, Topbar } from "@/components/ui";

export const metadata: Metadata = {
  title: "Bônus da semana pra entregadores",
  description:
    "Quanto cada app de entrega está pagando de bônus pra quem começa em São Paulo, Rio de Janeiro e Belo Horizonte. Atualizado toda semana.",
};

const fmt = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString("pt-BR");

export default function BonusPage() {
  return (
    <>
      <section className="phero">
        <Topbar />
        <div className="wrap phero__body">
          <nav className="crumbs" aria-label="Você está em">
            <Link href="/">Início</Link> / <span>Bônus da semana</span>
          </nav>
          <h1>Bônus da semana</h1>
          <p>Quanto cada app paga pra quem começa a entregar agora, cidade por cidade.</p>
          <div className="tags">
            <span className="tag tag--go">Atualizado em {fmt(DATA_UPDATED_AT)}</span>
            <Sample />
          </div>
        </div>
      </section>
      <main className="wrap" style={{ paddingTop: 24, paddingBottom: 64, display: "grid", gap: 36 }}>
        {cities.map((c) => (
          <section key={c.slug} aria-labelledby={`c-${c.slug}`}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 12 }}>
              <h2 id={`c-${c.slug}`} style={{ fontSize: 48 }}>
                {c.name}
              </h2>
              <Link href={`/cidades/${c.slug}`} style={{ fontWeight: 800, whiteSpace: "nowrap" }}>
                Ver cidade →
              </Link>
            </div>
            <BonusBoard city={c.slug} />
          </section>
        ))}
        <p style={{ fontSize: 14, color: "var(--muted)" }}>
          Os valores são definidos pelos apps, mudam com frequência e podem ter regras extras. Confirme sempre no app
          antes de começar.
        </p>
        <Link href="/teste" className="btn btn--block" style={{ maxWidth: 440 }}>
          Qual o melhor combo pra mim? <Arrow />
        </Link>
      </main>
      <Closer />
      <Footer />
    </>
  );
}
