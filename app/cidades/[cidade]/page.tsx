import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cities, getCity, getProgram, platforms } from "@/data/catalog.ts";
import { Arrow, Badge, BonusBoard, Closer, Footer, JsonLd, Photo, Ticker, Topbar } from "@/components/ui";

export function generateStaticParams() {
  return cities.map((c) => ({ cidade: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ cidade: string }> }): Promise<Metadata> {
  const c = getCity((await params).cidade);
  if (!c) return {};
  return {
    title: `Apps de entrega em ${c.name}: bônus e como começar`,
    description: `Quais apps de entrega estão pagando bônus em ${c.name} nesta semana, o que cada um pede e como se cadastrar.`,
  };
}

export default async function CityPage({ params }: { params: Promise<{ cidade: string }> }) {
  const c = getCity((await params).cidade);
  if (!c) notFound();

  return (
    <>
      <section className="phero phero--img">
        <div className="phero__img">
          <Photo name={c.image} alt={c.imageAlt} priority ratio={c.image === "sp-moto" ? "portrait" : "landscape"} />
        </div>
        <Topbar solid={false} />
        <div className="wrap phero__body">
          <nav className="crumbs" aria-label="Você está em">
            <Link href="/">Início</Link> / <Link href="/cidades">Cidades</Link> / <span>{c.name}</span>
          </nav>
          <span className="tag tag--go">{c.uf}</span>
          <h1 style={{ marginTop: 12 }}>Entregas em {c.name}</h1>
          <p>{c.intro}</p>
        </div>
      </section>
      <Ticker city={c.slug} />

      <section className="section">
        <div className="wrap split">
          <div>
            <div className="eyebrow"><b>01</b> Bônus agora</div>
            <h2 className="h2">Quem paga mais pra começar.</h2>
            <p className="lead">{c.tip}</p>
            <Link href="/teste" className="btn" style={{ marginTop: 24 }}>
              Montar meu combo <Arrow />
            </Link>
          </div>
          <BonusBoard city={c.slug} />
        </div>
      </section>

      <section className="section white" style={{ borderTop: "2px solid var(--ink)", borderBottom: "2px solid var(--ink)" }}>
        <div className="wrap">
          <div className="eyebrow"><b>02</b> Apps em {c.name}</div>
          <h2 className="h2">Guia de cada app.</h2>
          <div className="apps">
            {platforms.map((p) => {
              const prog = getProgram(p.slug, c.slug);
              return (
                <Link key={p.slug} href={`/cidades/${c.slug}/${p.slug}`} className="appcard">
                  <Badge platform={p} size="lg" />
                  <b>{p.name}</b>
                  <span>{prog && prog.courierBonus > 0 ? `Bônus de até R$ ${prog.courierBonus}` : "Sem bônus agora"}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <Closer title={`Bora rodar em ${c.name}?`} />
      <Footer />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: "/" },
            { "@type": "ListItem", position: 2, name: "Cidades", item: "/cidades" },
            { "@type": "ListItem", position: 3, name: c.name },
          ],
        }}
      />
    </>
  );
}
