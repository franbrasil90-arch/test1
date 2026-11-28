import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DATA_UPDATED_AT, cities, getCity, getPlatform, getProgram, platforms, vehicleLabel } from "@/data/catalog.ts";
import { Arrow, Badge, Closer, Footer, JsonLd, Photo, Sample, Topbar, brl } from "@/components/ui";

export function generateStaticParams() {
  return cities.flatMap((c) => platforms.map((p) => ({ cidade: c.slug, app: p.slug })));
}

async function load(params: Promise<{ cidade: string; app: string }>) {
  const { cidade, app } = await params;
  const c = getCity(cidade);
  const p = getPlatform(app);
  if (!c || !p) return null;
  return { c, p, prog: getProgram(p.slug, c.slug) };
}

export async function generateMetadata({ params }: { params: Promise<{ cidade: string; app: string }> }): Promise<Metadata> {
  const d = await load(params);
  if (!d) return {};
  return {
    title: `${d.p.name} em ${d.c.name}: bônus, requisitos e como se cadastrar`,
    description: `Como ser entregador ${d.p.name} em ${d.c.name}: bônus pra começar, documentos, veículos aceitos e tempo de aprovação.`,
  };
}

const fmt = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString("pt-BR");

export default async function CityAppPage({ params }: { params: Promise<{ cidade: string; app: string }> }) {
  const d = await load(params);
  if (!d) notFound();
  const { c, p, prog } = d;
  const bonus = prog && prog.courierBonus > 0 ? prog : undefined;

  const faqs = [
    {
      q: `O ${p.name} está pagando bônus em ${c.name}?`,
      a: bonus
        ? `Sim. Nesta semana o ${p.name} oferece até ${brl(bonus.courierBonus)} pra novos entregadores em ${c.name}, ${bonus.condition}. Confirme as regras no app.`
        : `Nesta semana não encontramos campanha de bônus do ${p.name} em ${c.name}. Os bônus mudam com frequência.`,
    },
    {
      q: `Quanto tempo demora a aprovação no ${p.name}?`,
      a: `Em média de ${p.approvalDays[0]} a ${p.approvalDays[1]} dias, dependendo da demanda e da análise dos documentos.`,
    },
    {
      q: `Quais veículos o ${p.name} aceita?`,
      a: `${p.vehicles.map((v) => vehicleLabel[v]).join(", ")}.`,
    },
  ];

  return (
    <>
      <section className="phero phero--img">
        <div className="phero__img">
          <Photo name={c.image} alt="" priority ratio={c.image === "sp-moto" ? "portrait" : "landscape"} />
        </div>
        <Topbar solid={false} />
        <div className="wrap phero__body">
          <nav className="crumbs" aria-label="Você está em">
            <Link href="/">Início</Link> / <Link href={`/cidades/${c.slug}`}>{c.name}</Link> / <span>{p.name}</span>
          </nav>
          <div className="apphead">
            <Badge platform={p} size="xl" />
            <span className="tag" style={{ color: "var(--white)" }}>Atualizado em {fmt(DATA_UPDATED_AT)}</span>
          </div>
          <h1 style={{ marginTop: 18 }}>
            {p.name} em {c.name}
          </h1>
          <p>{p.about}</p>
        </div>
      </section>

      <main className="wrap" style={{ paddingTop: 28, paddingBottom: 64, display: "grid", gap: 18 }}>
        <div className="panel" style={{ borderTop: `8px solid ${p.brand}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
            <h3>Resumo da semana</h3>
            <Sample />
          </div>
          <div className="stats" style={{ marginTop: 14 }}>
            <div className="stat">
              <small>Bônus pra começar</small>
              <b>{bonus ? brl(bonus.courierBonus) : "—"}</b>
              <span>{bonus ? bonus.condition : "Sem campanha agora"}</span>
            </div>
            <div className="stat">
              <small>Aprovação</small>
              <b>{p.approvalDays[0]}–{p.approvalDays[1]} dias</b>
              <span>estimativa</span>
            </div>
            <div className="stat">
              <small>Veículos</small>
              <b style={{ fontSize: 24 }}>{p.vehicles.map((v) => vehicleLabel[v]).join(" · ")}</b>
            </div>
            <div className="stat">
              <small>Tipo</small>
              <b style={{ fontSize: 24 }}>{p.kind === "comida" ? "Comida" : "Pacotes"}</b>
            </div>
          </div>
          <a className="btn btn--block" href={`/r/${p.slug}-${c.slug}`} rel="nofollow" style={{ marginTop: 18 }}>
            Cadastrar no {p.name} <Arrow />
          </a>
        </div>

        <div className="panels">
          <div className="panel">
            <h3>O que você precisa</h3>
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

        <section style={{ marginTop: 18 }}>
          <h2 style={{ fontSize: 44 }}>Perguntas sobre o {p.name}</h2>
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <p style={{ fontSize: 14, color: "var(--muted)" }}>
          O Corre Certo não tem vínculo com o {p.name}. Informações de bônus, requisitos e prazos podem mudar: confirme
          sempre no app.
        </p>
      </main>
      <Closer title="Um app só é pouco." text={`Descubra quais apps combinam com o ${p.name} em ${c.name} pro seu horário e seu veículo.`} />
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
