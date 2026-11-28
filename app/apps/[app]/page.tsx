import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cities, getPlatform, getProgram, platforms, vehicleLabel } from "@/data/catalog.ts";
import { Arrow, Badge, Closer, Footer, Sample, Topbar, brl } from "@/components/ui";

export function generateStaticParams() {
  return platforms.map((p) => ({ app: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ app: string }> }): Promise<Metadata> {
  const p = getPlatform((await params).app);
  if (!p) return {};
  return {
    title: `Como ser entregador ${p.name}: requisitos, bônus e aprovação`,
    description: `Tudo pra começar a entregar com o ${p.name}: documentos, veículos aceitos, tempo de aprovação e bônus por cidade.`,
  };
}

export default async function AppPage({ params }: { params: Promise<{ app: string }> }) {
  const p = getPlatform((await params).app);
  if (!p) notFound();

  return (
    <>
      <section className="phero" style={{ background: p.brand, color: p.onBrand, borderBottom: "2px solid var(--ink)" }}>
        <Topbar />
        <div className="wrap phero__body" style={{ paddingTop: 34, paddingBottom: 44 }}>
          <nav className="crumbs" aria-label="Você está em" style={{ color: p.onBrand, opacity: 0.85 }}>
            <Link href="/" style={{ color: p.onBrand }}>Início</Link> / <Link href="/apps" style={{ color: p.onBrand }}>Apps</Link> / <span>{p.name}</span>
          </nav>
          <h1>Entregador {p.name}</h1>
          <p style={{ color: p.onBrand, opacity: 0.9 }}>{p.about}</p>
        </div>
      </section>

      <main className="wrap" style={{ paddingTop: 28, paddingBottom: 64, display: "grid", gap: 18 }}>
        <div className="stats">
          <div className="stat" style={{ background: "var(--white)" }}>
            <small>Aprovação</small>
            <b>{p.approvalDays[0]}–{p.approvalDays[1]} dias</b>
            <span>estimativa</span>
          </div>
          <div className="stat" style={{ background: "var(--white)" }}>
            <small>Veículos</small>
            <b style={{ fontSize: 24 }}>{p.vehicles.map((v) => vehicleLabel[v]).join(" · ")}</b>
          </div>
        </div>

        <div className="panels">
          <div className="panel">
            <h3>Documentos</h3>
            <ul className="checks">
              {p.requirements.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
          <div className="panel">
            <h3>Pontos fortes</h3>
            <ul className="checks checks--go">
              {p.goodFor.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <h3 style={{ marginTop: 20 }}>Fique de olho</h3>
            <ul className="checks checks--warn">
              {p.watchOut.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="board">
          <div className="board__head">
            <span>Bônus do {p.name} por cidade</span>
            <Sample />
          </div>
          {cities.map((c) => {
            const prog = getProgram(p.slug, c.slug);
            return (
              <Link key={c.slug} className="brow" href={`/cidades/${c.slug}/${p.slug}`}>
                <Badge platform={p} />
                <div>
                  <div className="brow__name">{c.name}</div>
                  <div className="brow__cond">{prog?.condition}</div>
                </div>
                {prog && prog.courierBonus > 0 ? (
                  <div className="brow__val"><small>até</small>{brl(prog.courierBonus)}</div>
                ) : (
                  <div className="brow__val brow__val--none">Sem bônus agora</div>
                )}
              </Link>
            );
          })}
        </div>

        <Link href="/teste" className="btn btn--block" style={{ maxWidth: 440 }}>
          Ver se o {p.name} combina comigo <Arrow />
        </Link>
        <p style={{ fontSize: 14, color: "var(--muted)" }}>
          O Corre Certo não tem vínculo com o {p.name}. A marca pertence ao seu titular e é citada só pra identificação.
        </p>
      </main>
      <Closer />
      <Footer />
    </>
  );
}
