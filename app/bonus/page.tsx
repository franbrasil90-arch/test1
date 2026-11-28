import type { Metadata } from "next";
import Link from "next/link";
import { DATA_UPDATED_AT, cities, getPlatform, programs } from "@/data/catalog.ts";
import { AppTile } from "@/components/AppTile";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SampleBadge } from "@/components/SampleBadge";

export const metadata: Metadata = {
  title: "Bônus da semana para entregadores",
  description:
    "Quanto cada app de entrega está pagando de bônus pra quem começa em São Paulo, Rio de Janeiro e Belo Horizonte. Atualizado toda semana.",
};

const brl = (n: number) => `R$ ${n.toLocaleString("pt-BR")}`;
const fmtDate = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString("pt-BR");

export default function BonusPage() {
  return (
    <>
      <section className="result-hero">
        <Header />
        <div className="wrap">
          <span className="chip">
            <span className="dot" aria-hidden="true" />
            Atualizado em {fmtDate(DATA_UPDATED_AT)}
          </span>
          <h1>Bônus da semana.</h1>
          <p>Quanto cada app paga pra quem começa a entregar agora, cidade por cidade.</p>
          <div className="tags">
            <SampleBadge />
          </div>
        </div>
      </section>
      <main className="wrap" style={{ paddingBottom: 64 }}>
        {cities.map((c) => {
          const rows = programs
            .filter((p) => p.city === c.slug)
            .sort((a, b) => b.courierBonus - a.courierBonus);
          return (
            <section className="city-block" key={c.slug} aria-labelledby={`c-${c.slug}`}>
              <h2 id={`c-${c.slug}`}>
                {c.name} <span style={{ color: "var(--on-paper-muted)", fontSize: "0.6em" }}>{c.uf}</span>
              </h2>
              <div className="rows">
                {rows.map((r) => {
                  const p = getPlatform(r.platform)!;
                  return (
                    <div className="brow" key={r.platform}>
                      <AppTile platform={p} />
                      <div>
                        <div className="brow__name">
                          {p.name}
                          {r.hot && <span className="hot">Em alta</span>}
                        </div>
                        <div className="brow__cond">{r.condition}</div>
                      </div>
                      <div className={r.courierBonus > 0 ? "brow__val" : "brow__val brow__val--none"}>
                        {r.courierBonus > 0 ? brl(r.courierBonus) : "—"}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
        <p style={{ marginTop: 28, fontSize: 14, color: "var(--on-paper-muted)" }}>
          Os valores são definidos pelos apps, mudam com frequência e podem ter regras extras. Confirme sempre no app
          antes de começar.
        </p>
        <div style={{ marginTop: 24 }}>
          <Link href="/quiz" className="btn btn--dark btn--block" style={{ maxWidth: 420 }}>
            Descobrir o melhor combo pra mim <span className="arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
